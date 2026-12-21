"""BS-RoFormer 4-stem behind *Load Audio Model*: the separator of Separate Stems (Phase 11C D11).

Vendored MIT inference code (`plenio/third_party/msst`, pinned commit in its ``NOTICE.md``), the
checkpoint through ComfyUI's model management (R9), no new Python packages:

- the released checkpoint is the MSST *BS-RoFormer* (384 dim, 8 blocks, 4 stems, MUSDB18-HQ,
  average SDR 9.66); the architecture comes from the checkpoint's own ``hyper_parameters`` when it
  has them, else from the released ``audio_config.json`` next to the vendored code;
- the model works at 44.1 kHz on stereo; the adapter resamples the input there, runs chunk by chunk
  (the config's ``chunk_size`` with ``num_overlap`` crossfades, normalised so the windows sum to
  one), and returns every stem **at the input's rate and length** - the core requires the input's
  shape (``core.audio.stems.make_stems``);
- the sum of the stems is *not* the input: the core keeps the residual, so a neutral mixer returns
  the input exactly, whatever the separator missed;
- on an NVIDIA card the transformers run in float16 (``_Half``), everything around them in float32 as before;
- a caller that needs one stem asks for it alone (``alone``): one mask and one inverse transform instead of four;
- ``beartype`` and ``rotary_embedding_torch`` are used when installed, with vendored stand-ins when
  not (reported by the node).
"""

from __future__ import annotations

import json
from collections.abc import Callable, Mapping
from dataclasses import dataclass, field, replace
from pathlib import Path
from typing import Any

import numpy as np

from ..core.audio.resample import resample
from ..core.audio.stems import REST
from ..core.dependencies import require
from ..core.errors import PlenioDependencyError, PlenioModelError
from . import audio_models, host

NAME = "BS-RoFormer 4-stem"
STEMS: tuple[str, ...] = ("vocals", "drums", "bass", "other")
"""The documented stem order (MUSDB18-HQ) - and the fallback for a config that names no instruments.

The order of a checkpoint's output dimension is the **config's** ``training.instruments`` order, not
this constant: the released BS-RoFormer lists ``drums, bass, other, vocals``, so a hardcoded order
silently swaps the stems (found by the owner's listening check, 2026-09-28). ``instruments_of`` reads
the truth; ``separate`` returns the documented order where the names allow it.
"""
SAMPLE_RATE = 44100
FILE_NAMES = (
    "model_bs_roformer_ep_17_sdr_9.6568.ckpt",
    "bs_roformer_4stems.ckpt",
    "bs_roformer.ckpt",
)
CONFIG_NAME = "audio_config.json"
VENDOR = Path(__file__).resolve().parents[1] / "third_party" / "msst"


def matches(name: str) -> bool:
    """Does this adapter read the file? (by name: the catalogue entry names the checkpoint)."""
    lowered = Path(name).name.lower()
    return lowered in {f.lower() for f in FILE_NAMES} or (
        lowered.endswith((".ckpt", ".safetensors")) and "roformer" in lowered
    )


def _require_torch() -> Any:
    try:
        return require("torch")
    except PlenioDependencyError as error:
        raise PlenioModelError(
            f"{NAME} needs PyTorch, which this ComfyUI does not provide.",
            hint="Keep the Stems block bypassed until PyTorch is available (ComfyUI ships it).",
        ) from error


def _fade(length: int) -> np.ndarray:
    """Raised-cosine fade; a fade and its reverse sum to one (used for the overlap-add)."""
    if length <= 0:
        return np.ones(0)
    return 0.5 - 0.5 * np.cos(np.pi * (np.arange(length) + 0.5) / length)


@dataclass
class BSRoformerSeparator:
    """The pure ``core.audio.stems.Separator`` contract around the loaded model."""

    model: Any
    device: str = "cpu"
    chunk_frames: int = 485100
    overlap_frames: int = 0
    name: str = NAME
    stems: tuple[str, ...] = STEMS
    substitutes: tuple[str, ...] = field(default_factory=tuple)
    """Optional packages that were replaced by the vendored stand-ins."""
    only: str = ""
    """The one stem to separate (:meth:`alone`); empty: every stem."""

    def alone(self, stem: str, *, overlap_frames: int | None = None) -> BSRoformerSeparator:
        """The same loaded model for ``stem`` only (a copy) - the same audio as ``separate`` gives for it.
        ``overlap_frames``: how far the chunks overlap, when not as the config says."""
        if stem not in self.stems:
            raise PlenioModelError(f"{self.name} separates no {stem!r}: it has {', '.join(self.stems)}.")
        return replace(self, only=stem, overlap_frames=overlap_frames or self.overlap_frames)

    @property
    def wanted(self) -> tuple[str, ...]:
        """The stems a separation returns."""
        return (self.only,) if self.only else self.stems

    def separate(self, samples: np.ndarray, rate: int) -> dict[str, np.ndarray]:
        """``{stem: [channels, frames]}`` at ``rate`` and the input's length, float32.

        Every stem is labeled by the checkpoint's own instrument order (:func:`instruments_of`), so the
        names match the audio; where the names are the documented ones the result is returned in the
        documented order (vocals, drums, bass, other).
        """
        torch = _require_torch()
        data = np.ascontiguousarray(samples, dtype=np.float64)
        frames = int(data.shape[1])
        rate = int(rate)
        mono = data.shape[0] == 1
        work = data if rate == SAMPLE_RATE else resample(data, rate, SAMPLE_RATE)
        if mono:
            work = np.repeat(work, 2, axis=0)  # the released model is trained on stereo
        chunk = max(1024, int(self.chunk_frames))
        overlap = int(self.overlap_frames or chunk // 4)
        overlap = max(0, min(overlap, chunk // 2))
        step = chunk - overlap
        total = work.shape[1]
        starts = list(range(0, max(total - overlap, 1), step)) or [0]
        stems = {name: np.zeros_like(work) for name in self.wanted}
        weight = np.zeros(total)
        for index, start in enumerate(starts):
            piece = work[:, start : start + chunk]
            if piece.shape[1] == 0:
                continue
            produced = self._forward(torch, piece)
            window = np.ones(piece.shape[1])
            edge = min(overlap, piece.shape[1] // 2)
            if index > 0 and edge:
                window[:edge] = _fade(edge)
            if index < len(starts) - 1 and edge:
                window[piece.shape[1] - edge :] = _fade(edge)[::-1]
            end = start + piece.shape[1]
            for name in self.wanted:
                stems[name][:, start:end] += produced[name] * window
            weight[start:end] += window
        safe = np.maximum(weight, 1e-12)
        result: dict[str, np.ndarray] = {}
        for name in self.wanted:
            mixed = stems[name] / safe
            if mono:
                mixed = mixed[:1]
            mixed = mixed[:, :frames]
            back = mixed if rate == SAMPLE_RATE else resample(mixed, SAMPLE_RATE, rate)
            if back.shape[1] < frames:
                back = np.pad(back, ((0, 0), (0, frames - back.shape[1])))
            result[name] = np.ascontiguousarray(back[:, :frames], dtype=np.float32)
        host.soft_empty_cache()
        if set(self.wanted) == set(STEMS):
            # the names are the documented ones: hand them back in the documented order (the mixer
            # widget, the report and the strips read it) - the audio is matched by name, not index
            result = {name: result[name] for name in STEMS}
        return result

    def _forward(self, torch: Any, piece: np.ndarray) -> dict[str, np.ndarray]:
        """One chunk through the model: ``{stem: [channels, frames]}`` (float64, same length)."""
        tensor = torch.from_numpy(np.ascontiguousarray(piece, dtype=np.float32)).unsqueeze(0).to(self.device)
        with torch.no_grad():
            # [batch, stems, channels, samples]
            out = (
                self.model(tensor, active_stem_ids=[self.stems.index(self.only)])
                if self.only
                else self.model(tensor)
            )
        if isinstance(out, dict):
            values = [out[name] for name in self.wanted]
        else:
            stacked = out
            if stacked.shape[1] != len(self.wanted) and stacked.shape[0] == len(self.wanted):
                stacked = stacked.permute(1, 0, 2, 3)
            values = [stacked[:, index] for index in range(len(self.wanted))]
        result: dict[str, np.ndarray] = {}
        for name, value in zip(self.wanted, values, strict=True):
            array = value[0].detach().to("cpu").to(torch.float64).numpy()
            if array.ndim != 2:
                array = array.reshape(piece.shape[0], -1)
            if array.shape[-1] != piece.shape[1]:
                array = array[:, : piece.shape[1]]
            result[name] = array
        return result


class _Half:
    """A transformer of the model in float16 autocast, its result in float32 again.

    Measured on an RTX 5060 Ti (2026-12-21, a minute of a song): 3.6 s instead of 6.4 s, every stem -57 dB or less
    from the float32 one (the vocals -76 dB); bfloat16 is as quick and further off (the bass -36 dB). Should a
    value leave float16's range, that transformer runs again in float32."""

    def __init__(self, torch: Any, full: Callable[..., Any]) -> None:
        self.torch, self.full = torch, full

    def __call__(self, x: Any) -> Any:
        with self.torch.autocast("cuda", dtype=self.torch.float16):
            out = self.full(x)
        out = out.float()
        return out if bool(self.torch.isfinite(out).all()) else self.full(x)


def _halve(torch: Any, model: Any) -> None:
    for block in model.layers:
        for transformer in block:
            transformer.forward = _Half(torch, transformer.forward)


def instruments_of(config: Mapping[str, Any], model_config: Mapping[str, Any]) -> tuple[str, ...]:
    """The stem order of the checkpoint's output dimension (the order it was trained in).

        MSST configs list it under ``training.instruments``; a checkpoint without a config falls back to
    the released ``audio_config.json``, and a config without the list to :data:`STEMS`. A list that does
    not match the model's ``num_stems`` is refused instead of guessed.
    """
    training = config.get("training") if isinstance(config.get("training"), dict) else {}
    listed = training.get("instruments") or config.get("instruments")
    if listed is None:
        names = STEMS
    else:
        if not isinstance(listed, (list, tuple)) or not all(
            isinstance(item, str) and item.strip() for item in listed
        ):
            raise PlenioModelError(f"{NAME}: 'instruments' must be a list of stem names.")
        names = tuple(item.strip() for item in listed)
    if len(set(names)) != len(names) or REST in names:
        raise PlenioModelError(
            f"{NAME}: the stem names must be unique and must not contain '{REST}'.",
            hint="'rest' is the residual Plenio adds itself; a config that names it is not usable.",
        )
    expected = model_config.get("num_stems")
    if expected is not None and int(expected) != len(names):
        raise PlenioModelError(
            f"{NAME}: the model has {int(expected)} stems, its config names {len(names)}.",
            hint="Use the released checkpoint with its config, or a config that matches the model.",
        )
    return names


def model_kwargs(config: dict[str, Any]) -> dict[str, Any]:
    """The model's constructor arguments from a config: JSON lists become the tuples the upstream
    signature declares (``freqs_per_bands``, ``multi_stft_resolutions_window_sizes``) - an installed
    ``beartype`` enforces that at runtime."""
    return {
        key: tuple(value) if isinstance(value, list) else value
        for key, value in dict(config["model"]).items()
    }


def load(path: Path) -> BSRoformerSeparator:
    """Build the separator for a checkpoint file (called by ``audio_models.load``)."""
    torch = _require_torch()
    from ..third_party import msst as vendor

    substitutes = vendor.ensure_dependencies()
    from ..third_party.msst.bs_roformer import BSRoformer

    config, state = _read_checkpoint(path, torch)
    model_config = model_kwargs(config)
    try:
        model = BSRoformer(**model_config)
        model.load_state_dict(_match_state_dict(model, state))
    except (KeyError, RuntimeError, TypeError) as error:
        raise PlenioModelError(
            f"{path.name} does not match the BS-RoFormer architecture: {error}",
            hint=f"Use the released checkpoint ({FILE_NAMES[0]}) or one with its own config.",
        ) from error
    device = host.torch_device()
    model = model.to(device).eval()
    if str(device).startswith("cuda"):
        _halve(torch, model)
    audio = dict(config.get("audio") or {})
    inference = dict(config.get("inference") or {})
    chunk = int(audio.get("chunk_size") or 485100)
    num_overlap = max(1, int(inference.get("num_overlap") or 2))
    host.soft_empty_cache()
    return BSRoformerSeparator(
        model=model,
        device=str(device),
        chunk_frames=chunk,
        overlap_frames=chunk // num_overlap,
        stems=instruments_of(config, model_config),
        substitutes=tuple(sorted(substitutes)),
    )


ROTARY_FREQS = ".rotary_embed.freqs"
"""The rotary embeddings' frequency schedule: a parameter of ``rotary_embedding_torch`` 0.6 (and of
Plenio's stand-in), which the released checkpoint carries - a version of the package that keeps it out
of the weights would refuse the file for 16 keys that hold nothing learned."""


def _match_state_dict(model: Any, state: dict[str, Any]) -> dict[str, Any]:
    """A Lightning checkpoint prefixes the weights (``model.``, ``ema_model.``); the plain model not.
    The rotary frequencies go where the model has them (:func:`_reconcile_rotary`)."""
    own = model.state_dict()
    expected = set(own)
    if set(state) == expected:
        return state
    for prefix in ("model.", "ema_model.", "_orig_mod."):
        if all(key.startswith(prefix) for key in state):
            stripped = {key[len(prefix) :]: value for key, value in state.items()}
            if set(stripped) == expected:
                return stripped
            if (reconciled := _reconcile_rotary(own, stripped)) is not None:
                return reconciled
    if (reconciled := _reconcile_rotary(own, state)) is not None:
        return reconciled
    return state  # load_state_dict reports exactly what is missing or unexpected


def _reconcile_rotary(own: Mapping[str, Any], state: dict[str, Any]) -> dict[str, Any] | None:
    """``state`` without the rotary frequencies the model does not keep, and with the model's own where
    the file has none - when that is the only difference and the file's are the standard schedule (the
    model computes the same); ``None`` otherwise."""
    extra = set(state) - set(own)
    missing = set(own) - set(state)
    if not (extra or missing) or not all(key.endswith(ROTARY_FREQS) for key in extra | missing):
        return None
    torch = _require_torch()
    for key in extra:
        freqs = state[key]
        dim = 2 * int(freqs.shape[-1])
        standard = 1.0 / (10000 ** (torch.arange(0, dim, 2).float() / dim))
        if freqs.shape != standard.shape or not torch.allclose(freqs.float().cpu(), standard):
            return None
    result = {key: value for key, value in state.items() if key not in extra}
    result.update({key: own[key] for key in missing})
    return result


def _read_checkpoint(path: Path, torch: Any) -> tuple[dict[str, Any], dict[str, Any]]:
    """``(config, state_dict)``: the checkpoint's own config or the released one.

    A pickled checkpoint is read with ``weights_only=True`` - tensors and plain containers only,
    because unpickling anything else can run code from the file. The released MSST checkpoint is a
    plain state dict; a checkpoint that pickles other objects is refused with that reason. A
    ``.safetensors`` file holds no pickle at all and uses the released config.
    """
    payload = audio_models.read_weights(path, torch, NAME)
    if not isinstance(payload, dict):
        raise PlenioModelError(f"{path.name} is not a checkpoint of {NAME}.")
    state = payload.get("state_dict") or payload
    state = {str(key): value for key, value in state.items()}
    config = payload.get("hyper_parameters") or payload.get("config") or {}
    if isinstance(config, dict) and "config" in config and "model" not in config:
        config = config["config"]
    if not isinstance(config, dict) or "model" not in config:
        config = json.loads((VENDOR / CONFIG_NAME).read_text(encoding="utf-8"))
    return dict(config), state


# --- registration (imported once by ``audio_models._ensure_registered``) ----------------------------


def _register() -> None:
    from .audio_models import Adapter, register

    register(Adapter(name=NAME, kind="separation", matches=matches, load=load))


_register()


__all__ = [
    "FILE_NAMES",
    "NAME",
    "SAMPLE_RATE",
    "STEMS",
    "BSRoformerSeparator",
    "instruments_of",
    "load",
    "matches",
]
