"""The only module that touches ComfyUI internals.

Nodes and routes call these wrappers instead of importing ``comfy``,
``folder_paths``, ``server`` or ``comfy_execution`` themselves, so that a
ComfyUI API change is fixed in one place.
"""

from __future__ import annotations

import importlib.metadata
import ipaddress
import logging
import os
import platform
import shutil
import sys
import time
from collections.abc import Callable, Mapping
from pathlib import Path
from typing import Any

from .. import __version__
from ..core.assets import Asset, asset_folder, missing_files
from ..core.config import CONFIG_FILE_NAME, PlenioConfig
from ..core.creativity import Sampling
from ..core.dependencies import probe
from ..core.engines import EngineInfo, ace_music_flash, minimax, yue2
from ..core.errors import PlenioError, PlenioModelError, PlenioUserError
from ..core.gpu_memory import wait_until_free
from ..core.models import (
    AUDIO_MODEL_FOLDERS,
    YUE2_LAYERS,
    ModelFile,
    misplaced_file,
    sibling_folders,
    size_text,
    take_inventory,
    yue2_checkpoint_problem,
)
from ..core.system import ENGINE_NODES, Device, SystemFacts

log = logging.getLogger("plenio")

ASSET_FOLDER = "plenio"
"""ComfyUI model folder name for Plenio-owned assets (``models/plenio/<kind>/<id>``)."""


def comfyui_version() -> str:
    try:
        import comfyui_version

        return str(comfyui_version.__version__)
    except (ImportError, AttributeError):
        return "unknown"


def frontend_version() -> str:
    try:
        return importlib.metadata.version("comfyui_frontend_package")
    except importlib.metadata.PackageNotFoundError:
        return "unknown"


def metadata_disabled() -> bool:
    """Whether ComfyUI runs with ``--disable-metadata`` (its own nodes then save no prompt or workflow in files)."""
    try:
        from comfy.cli_args import args
    except ImportError:
        return False
    return bool(getattr(args, "disable_metadata", False))


def user_directory() -> Path:
    import folder_paths

    return Path(folder_paths.get_user_directory())


def output_directory() -> Path:
    import folder_paths

    return Path(folder_paths.get_output_directory())


def input_file(name: str) -> Path:
    """The file a Load Audio value names, resolved as Load Audio does (``x.flac``, ``sub/x.flac`` or an
    annotated ``x.flac [output]``); refuses paths that leave ComfyUI's input, output and temp folders."""
    import folder_paths

    path = Path(folder_paths.get_annotated_filepath(name)).resolve()
    roots = [
        Path(folder).resolve()
        for folder in (
            folder_paths.get_input_directory(),
            folder_paths.get_output_directory(),
            folder_paths.get_temp_directory(),
        )
    ]
    if not any(root in path.parents for root in roots) or not path.is_file():
        raise PlenioUserError(f"The input file {name!r} was not found in the ComfyUI input folder.")
    return path


def linked_file(prompt: Any, node_id: Any, name: str) -> str | None:
    """The file of the native Load Audio node linked to input ``name`` of node ``node_id`` in the executed
    ``prompt`` (``None``: nothing linked there, or not a Load Audio node)."""
    if not isinstance(prompt, dict):
        return None
    node = prompt.get(str(node_id))
    link = node.get("inputs", {}).get(name) if isinstance(node, dict) else None
    if not isinstance(link, list) or len(link) != 2:
        return None
    upstream = prompt.get(str(link[0]))
    if not isinstance(upstream, dict) or upstream.get("class_type") != "LoadAudio":
        return None
    audio = upstream.get("inputs", {}).get("audio")
    return audio if isinstance(audio, str) and audio.strip() else None


def models_directory() -> Path:
    import folder_paths

    return Path(folder_paths.models_dir)


LLM_FOLDER = "LLM"
"""ComfyUI's folder for GGUF language models (``models/LLM``); some node packs register it as ``llm``."""


def llm_folders() -> list[Path]:
    """The folders of ComfyUI's ``LLM`` model folder (and of ``llm``, if another node pack registered it)."""
    import folder_paths

    folders: list[Path] = []
    seen: set[str] = set()
    for name in (LLM_FOLDER, LLM_FOLDER.lower()):
        try:
            paths = folder_paths.get_folder_paths(name)
        except KeyError:
            continue
        for path in paths:
            key = os.path.normcase(os.path.abspath(path))
            if key not in seen:
                seen.add(key)
                folders.append(Path(path))
    return folders


def text_encoder_folders() -> list[Path]:
    """The existing folders of ComfyUI's ``text_encoders`` (the old ``clip`` and ``extra_model_paths.yaml``
    lines included), each once."""
    import folder_paths

    try:
        paths = folder_paths.get_folder_paths("text_encoders")
    except KeyError:
        return []
    folders: list[Path] = []
    seen: set[str] = set()
    for path in paths:
        key = os.path.normcase(os.path.abspath(path))
        if key not in seen and os.path.isdir(path):
            seen.add(key)
            folders.append(Path(path))
    return folders


def register_model_folders() -> None:
    """Register ``models/plenio`` (assets), the audio model folders and ``models/LLM`` next to the other models."""
    import folder_paths

    # also when extra_model_paths.yaml created the key first: models/LLM itself stays in the list
    folder_paths.add_model_folder_path(LLM_FOLDER, str(models_directory() / LLM_FOLDER))

    for folder in (ASSET_FOLDER, *AUDIO_MODEL_FOLDERS.values()):
        if folder not in folder_paths.folder_names_and_paths:
            folder_paths.add_model_folder_path(folder, str(models_directory() / folder))
        if folder in AUDIO_MODEL_FOLDERS.values():
            # ComfyUI registers a new folder with *no* extensions, so it would list nothing; the
            # audio model folders take the same files as the built-in ones (.safetensors, .bin, ...).
            paths, extensions = folder_paths.folder_names_and_paths[folder]
            folder_paths.folder_names_and_paths[folder] = (
                paths,
                set(extensions) | set(folder_paths.supported_pt_extensions),
            )
    add_sibling_folders()


SIBLING_FOLDERS = (*AUDIO_MODEL_FOLDERS.values(), LLM_FOLDER)
"""Plenio's own model folders, searched beside every model folder ComfyUI knows (not the asset folder:
its downloads go to the first path only, ``asset_root``)."""


def _registered() -> dict[str, list[str]]:
    import folder_paths

    return {name: list(entry[0]) for name, entry in folder_paths.folder_names_and_paths.items()}


def add_sibling_folders() -> None:
    """Search Plenio's own model folders also beside the model folders of ``extra_model_paths.yaml``.

    ComfyUI reads a folder of such a location only when the file names it, and no user's file names
    ``audio_separation``, ``audio_sr`` or ``LLM`` (a user's report 2026-10-10: the stem model in a new
    ``audio_separation`` folder beside the other models was found only after copying it into ComfyUI's own
    ``models`` folder). Existing folders only, after the default one (downloads still go there); run again
    when the lists are read, so a folder made while ComfyUI runs counts after a refresh (R).
    """
    import folder_paths

    registered = _registered()
    for folder in SIBLING_FOLDERS:
        for path in sibling_folders(folder, registered):
            folder_paths.add_model_folder_path(folder, str(path))  # the folder keeps its file extensions
            logging.info("Plenio: model folder %s also searched in %s", folder, path)


def misplaced_model(folder: str, file: str) -> Path | None:
    """A copy of a model file that ComfyUI does not find: in a folder named ``folder`` beside the known model
    folders, for ComfyUI's own folders such as ``audio_encoders`` (Plenio leaves those to ComfyUI's rules)."""
    return misplaced_file(folder, file, _registered())


def model_files(folder: str) -> list[str]:
    """The files ComfyUI lists in a model folder (empty when the folder is unknown)."""
    import folder_paths

    if folder in SIBLING_FOLDERS:
        add_sibling_folders()
    try:
        return list(folder_paths.get_filename_list(folder))
    except KeyError:
        return []


def model_file(folder: str, name: str) -> Path | None:
    """The full path of a file of a ComfyUI model folder (``None``: not there)."""
    import folder_paths

    found = folder_paths.get_full_path(folder, name)
    return Path(found) if found else None


def read_weights(path: Path) -> dict[str, Any]:
    """A weights file (safetensors, or a pickle-free torch file) as ComfyUI reads it."""
    import comfy.utils

    return dict(comfy.utils.load_torch_file(str(path), safe_load=True))


def lora_key_map(model: Any, clip: Any) -> dict[str, Any]:
    """ComfyUI's names of a LoRA's weights in a model and a CLIP, to the weights they patch."""
    import comfy.lora

    keys: dict[str, Any] = {}
    if model is not None:
        keys.update(comfy.lora.model_lora_keys_unet(model.model, {}))
    if clip is not None:
        keys.update(comfy.lora.model_lora_keys_clip(clip.cond_stage_model, {}))
    return keys


def lora_patches(state: dict[str, Any], key_map: dict[str, Any]) -> dict[Any, Any]:
    """A LoRA's patches, by the weight each one patches (the weights no key names are left out silently)."""
    import comfy.lora

    try:
        return dict(comfy.lora.load_lora(state, key_map, log_missing=False))
    except TypeError:  # a ComfyUI without log_missing
        return dict(comfy.lora.load_lora(state, key_map))


def asset_root(config: PlenioConfig) -> Path:
    if config.asset_dir is not None:
        return config.asset_dir
    import folder_paths

    paths = folder_paths.get_folder_paths(ASSET_FOLDER)
    return Path(paths[0]) if paths else models_directory() / ASSET_FOLDER


def load_config() -> PlenioConfig:
    return PlenioConfig.load(env=os.environ, config_file=user_directory() / "plenio" / CONFIG_FILE_NAME)


def prompt_server_routes() -> Any:
    from server import PromptServer

    return PromptServer.instance.routes


def prompt_server() -> Any:
    from server import PromptServer

    return PromptServer.instance


def comfy_loads_gemma4_12b() -> bool:
    """This ComfyUI has Gemma 4 12B's configuration (``comfy/text_encoders/gemma4.py``; 0.41.0 and later)."""
    try:
        import comfy.text_encoders.gemma4 as gemma4
    except Exception:  # noqa: BLE001 - an older ComfyUI, or outside one
        return False
    return hasattr(gemma4, "Gemma4_12B_Config")


def node_info(node_type: str) -> dict[str, Any] | None:
    """A node type's definition as ``/object_info`` gives it - its inputs in their order, its outputs, its name -
    read now (a list of files is the one on disk now); ``None`` for a type this ComfyUI does not have."""
    import nodes

    node_class = nodes.NODE_CLASS_MAPPINGS.get(node_type)
    if node_class is None:
        return None
    v3 = getattr(node_class, "GET_NODE_INFO_V1", None)
    if callable(v3):
        return dict(v3())
    inputs = node_class.INPUT_TYPES()
    returns = tuple(getattr(node_class, "RETURN_TYPES", ()))
    return {
        "input": inputs,
        "input_order": {section: list(entries) for section, entries in inputs.items()},
        "output": list(returns),
        "output_name": list(getattr(node_class, "RETURN_NAMES", returns)),
        "name": node_type,
        "display_name": nodes.NODE_DISPLAY_NAME_MAPPINGS.get(node_type, node_type),
        "output_node": bool(getattr(node_class, "OUTPUT_NODE", False)),
    }


def input_directory() -> Path:
    import folder_paths

    return Path(folder_paths.get_input_directory())


def interrupt() -> None:
    import comfy.model_management

    comfy.model_management.interrupt_current_processing()


def server_port() -> int:
    """The port ComfyUI listens on, from its arguments (``--port``): known while the custom nodes load, when the
    server itself has no port yet."""
    try:
        from comfy.cli_args import args
    except ImportError:
        return 8188
    return int(getattr(args, "port", 8188) or 8188)


def reached_from_the_network(listen: str | None = None) -> bool:
    """Other computers reach this ComfyUI: one of the addresses it listens on (``--listen``, several by commas) is no
    loopback address. A name other than ``localhost`` counts as one of the network's."""
    if listen is None:
        try:
            from comfy.cli_args import args
        except ImportError:
            return False
        listen = str(getattr(args, "listen", "") or "127.0.0.1")
    for address in filter(None, (part.strip().strip("[]") for part in listen.split(","))):
        try:
            if not ipaddress.ip_address(address).is_loopback:
                return True
        except ValueError:
            if address.lower() != "localhost":
                return True
    return False


def tls_enabled() -> bool:
    """ComfyUI serves HTTPS (``--tls-keyfile``)."""
    try:
        from comfy.cli_args import args
    except ImportError:
        return False
    return bool(getattr(args, "tls_keyfile", None))


def progress_state() -> Any:
    """ComfyUI's progress of the nodes of the run that runs (``None``: a ComfyUI without it)."""
    try:
        from comfy_execution.progress import get_progress_state

        return get_progress_state()
    except Exception:  # noqa: BLE001 - an older ComfyUI: no progress of nodes
        return None


def execution_blocker(message: str | None = None) -> Any:
    """A per-output blocker: ``None`` blocks silently, a message blocks with an error."""
    from comfy_execution.graph_utils import ExecutionBlocker

    return ExecutionBlocker(message)


def is_interrupted() -> bool:
    import comfy.model_management

    return bool(comfy.model_management.processing_interrupted())


def raise_if_interrupted() -> None:
    import comfy.model_management

    comfy.model_management.throw_exception_if_processing_interrupted()


def free_memory(required_bytes: int, device: str | None = None) -> None:
    """Ask ComfyUI to make room on ``device`` before an out-of-process worker starts (R9)."""
    import comfy.model_management
    import torch

    target = torch.device(device) if device else comfy.model_management.get_torch_device()
    comfy.model_management.free_memory(required_bytes, target)


def _cuda_free_bytes() -> int | None:
    """The bytes free on ComfyUI's graphics card as the driver tells them; None without a CUDA card."""
    try:
        import comfy.model_management
        import torch

        device = comfy.model_management.get_torch_device()
        return int(torch.cuda.mem_get_info(device)[0]) if getattr(device, "type", "") == "cuda" else None
    except Exception:  # noqa: BLE001 - no number: nothing to wait for
        return None


def make_room(required_bytes: int) -> Callable[[], None]:
    """Make room for a process that uses ComfyUI's graphics card; returns what to call after it ended: it waits
    until that memory is free again, so that the next model is loaded whole (``core.gpu_memory``)."""
    free_memory(required_bytes)
    before = _cuda_free_bytes()

    def memory_back() -> None:
        if before is not None:
            waited = wait_until_free(_cuda_free_bytes, before)
            log.debug("Plenio: waited %.2f s for the graphics memory of a process that ended", waited)

    return memory_back


def torch_device() -> str:
    """The device ComfyUI wants models on ("cpu" outside a ComfyUI host)."""
    try:
        import comfy.model_management
    except ImportError:
        return "cpu"
    return str(comfy.model_management.get_torch_device())


APPLE_GPU = "Apple silicon GPU (Metal)"
"""The name of a Mac's GPU (PyTorch's ``mps`` device): PyTorch tells no model name."""


def _apple_gpu_bytes() -> int | None:
    """The memory of a Mac's GPU as ComfyUI counts it: the computer's, which the GPU shares (``None``: unknown)."""
    try:
        import comfy.model_management
        import torch

        return int(comfy.model_management.get_total_memory(torch.device("mps")))
    except Exception:  # noqa: BLE001 - no memory facts
        return None


def active_vram_gib() -> float | None:
    """The VRAM of the GPU ComfyUI runs its models on, in GiB (``None``: no GPU, or outside ComfyUI) - what the
    model plan and the default writer's Gemma 4 12B file are chosen by. A Mac's GPU counts with the memory it
    shares with the computer (GitHub issue #49)."""
    try:
        import comfy.model_management
        import torch

        device = comfy.model_management.get_torch_device()
        kind = getattr(device, "type", "")
        if kind == "mps":
            total = _apple_gpu_bytes()
            return float(total) / 2**30 if total else None
        if kind != "cuda":
            return None
        return float(torch.cuda.get_device_properties(device).total_memory) / 2**30
    except Exception:  # noqa: BLE001 - no GPU facts: the smaller file is chosen
        return None


def soft_empty_cache() -> None:
    """Let ComfyUI decide what to free after a model ran (R9); silent outside a ComfyUI host."""
    try:
        import comfy.model_management
    except ImportError:
        return
    comfy.model_management.soft_empty_cache()


def broadcast(event: str, data: dict[str, Any]) -> None:
    """Send a custom message to every open ComfyUI page (a download's progress concerns all of them). Called
    from any thread."""
    from server import PromptServer

    PromptServer.instance.send_sync(event, data)


def writable(folder: Path) -> bool:
    """Whether this process may write into ``folder`` - or, when it is not made yet, create it in its nearest
    existing parent. A shared or system-wide model folder (extra_model_paths.yaml, a container's mount) often is
    readable only."""
    for place in (folder, *folder.parents):
        if place.exists():
            return place.is_dir() and os.access(place, os.W_OK | os.X_OK)
    return False


def model_folder(folder: str) -> Path | None:
    """The folder a download of a kind of model goes to: the first one ComfyUI registered for ``folder`` that this
    process may write into (``None``: this ComfyUI knows no such folder)."""
    paths = model_folders(folder)
    return paths[0] if paths else None


def model_folders(folder: str) -> list[Path]:
    """Every folder ComfyUI registered for a kind of model, the download target first: the first one this process
    may write into, then the others in ComfyUI's order (Setup lets the user choose among them - never another).
    When none is writable the first stays the target, and the download says why it cannot write there."""
    paths = [Path(path) for path in _registered().get(folder) or []]
    return sorted(paths, key=lambda path: not writable(path))


def drive_of(folder: Path) -> tuple[int | None, int | None]:
    """The device a folder is on and its free bytes - of its nearest existing parent when it is not made yet
    (``None`` each when none can be read)."""
    for place in (folder, *folder.parents):
        try:
            return os.stat(place).st_dev, shutil.disk_usage(place).free
        except OSError:
            continue
    return None, None


def send_event(event: str, data: dict[str, Any]) -> None:
    """Send a custom message to the browser that queued the prompt (``api.addEventListener`` in the frontend)."""
    from server import PromptServer

    server = PromptServer.instance
    server.send_sync(event, data, server.client_id)


class _YuE2Tokenizer:
    """Exact YuE2 token counts through the loaded text encoder's own tokenizer (AS-14)."""

    def __init__(self, tokenizer: Any):
        self._tokenizer = tokenizer

    def prefix_tokens(self, style: str, lyrics: str, mode: str) -> int:
        tokens = self._tokenizer.tokenize_with_weights(style, lyrics=lyrics, cot=mode)
        return len(tokens["prefix"])

    def abc_tokens(self, abc: str) -> int:
        tokens = self._tokenizer.tokenize_with_weights("", lyrics="", cot="full", abc=abc)
        return len(tokens["abc_ids"])


class _MiniMaxTokenizer:
    """Exact MiniMax Music 3 prompt counts: the native prompt built and tokenized as the encoder does."""

    def __init__(self, tokenizer: Any):
        self._tokenizer = tokenizer

    def prompt_tokens(self, caption: str, lyrics: str) -> int:
        tokens = self._tokenizer.tokenize_with_weights(caption, lyrics=lyrics)
        return len(tokens["minimax_music3"][0])


class _AceMusicFlashTokenizer:
    """Exact ACE Music v1 Flash counts: the music model's tokenizer (its 512/2048-token limits)."""

    def __init__(self, tokenizer: Any):
        self._tokenizer = tokenizer

    def prompt_tokens(self, text: str) -> int:
        return len(self._tokenizer.dit.encode(text, add_special_tokens=False).ids)


def _ace_music_flash_model(clip: Any, tokenizer: Any) -> dict[str, Any]:
    import hashlib

    kind = type(tokenizer)
    data = getattr(tokenizer, "tokenizer_data", {}) or {}

    def digest(key: str) -> str | None:
        raw = data.get(key)
        if raw is None:
            return None
        raw = raw.cpu().numpy().tobytes() if hasattr(raw, "cpu") else bytes(raw)
        return hashlib.sha256(raw).hexdigest()

    return {
        "text_encoder": type(getattr(clip, "cond_stage_model", None)).__name__,
        "tokenizer": f"{kind.__module__}.{kind.__name__}",
        "lm_tokenizer_sha256": digest("ace_lm_tokenizer_json"),
        "dit_tokenizer_sha256": digest("ace_dit_tokenizer_json"),
    }


ACE_CHECKPOINT = "ace_music_v1_flash_int8_convrot.safetensors"
"""The ACE Music v1 Flash checkpoint the ABC composer reads its text encoder from (models.toml)."""


def release_model(patcher: Any) -> int:
    """Take one model off the graphics card through ComfyUI's model management (other models stay loaded);
    returns how many of ComfyUI's loaded models were taken off."""
    import comfy.model_management as mm

    released = 0
    for index in reversed(range(len(mm.current_loaded_models))):
        loaded = mm.current_loaded_models[index]
        if loaded.model is patcher and loaded.model_unload():
            mm.current_loaded_models.pop(index)
            released += 1
    mm.soft_empty_cache()
    return released


def _free_mib() -> int | None:
    """The graphics card's free memory as ComfyUI sees it (MiB), for the console; None without one."""
    try:
        import comfy.model_management as mm

        return int(mm.get_free_memory(mm.get_torch_device()) // 2**20)
    except Exception:  # noqa: BLE001 - a number for the console only
        return None


def _ace_sampling(stage: str, sampling: Mapping[str, Sampling] | None) -> dict[str, float | int]:
    """The native ACE node's sampling fields of one stage (``abc_temperature`` ...); none: its own defaults."""
    values = (sampling or {}).get(stage)
    if values is None:
        return {}
    return {
        f"{stage}_temperature": values.temperature,
        f"{stage}_top_p": values.top_p,
        f"{stage}_top_k": values.top_k,
    }


def ace_unavailable() -> str:
    """Why ACE Music v1 Flash cannot write a score here ('' when it can): what to do, in a few words."""
    if "ace_music_flash" in missing_engines():
        return "update ComfyUI to a version newer than 0.48.2"
    if model_file("checkpoints", ACE_CHECKPOINT) is None:
        return "download it in Plenio Setup"
    return ""


def ace_compose(
    caption: str,
    lyrics: str,
    duration: float,
    seed: int,
    loop_depth: int = 2,
    sampling: Mapping[str, Sampling] | None = None,
) -> tuple[str, str, dict[str, Any]]:
    """ACE Music v1 Flash writes a score and its plan (the native Generate ABC, plan generated): only the
    checkpoint's text encoder is loaded - no diffusion model, no VAE - and it leaves the graphics card before
    this returns, also after an error or a cancel. ``loop_depth``: passes through the language model's shared
    layers per token (ComfyUI's node: 2). ``sampling``: temperature, top-p and top-k of the ``plan`` and of the
    score (``abc``); without it ACE's own. Returns the native ABC, the plan and the model's identity."""
    import gc

    try:
        import comfy.sd
        import folder_paths
        from comfy_extras.nodes_ace import AceMusicFlashGenerateABC
    except (ImportError, AttributeError) as missing:
        raise PlenioModelError(
            "This ComfyUI has no ACE Music v1 Flash, so ACE cannot write the score.",
            hint="ACE Music comes with a ComfyUI newer than 0.48.2: update ComfyUI, or set the ABC composer to YuE2.",
        ) from missing
    path = model_file("checkpoints", ACE_CHECKPOINT)
    if path is None:
        raise PlenioModelError(
            f"The ACE Music v1 Flash checkpoint ({ACE_CHECKPOINT}) is not in ComfyUI's checkpoints folder.",
            hint="Open Plenio Setup and download ACE Music v1 Flash, or set the ABC composer to YuE2.",
        )
    log.info(
        "Plenio: ACE Music v1 Flash writes the score (its text encoder only, loop %d; %s MiB free)",
        loop_depth,
        _free_mib(),
    )
    _model, clip, _vae, _vision = comfy.sd.load_checkpoint_guess_config(
        str(path),
        output_vae=False,
        output_clip=True,
        output_model=False,
        embedding_directory=folder_paths.get_folder_paths("embeddings"),
    )[:4]
    if clip is None or type(getattr(clip, "tokenizer", None)).__name__ != "AceMusicFlashTokenizer":
        raise PlenioModelError(
            f"{path.name} holds no ACE Music v1 Flash text encoder.",
            hint="Download the checkpoint again with Plenio Setup, or set the ABC composer to YuE2.",
        )
    try:
        tokenizer = getattr(clip, "tokenizer", None)
        findings, _budget = ace_music_flash.check_budget(caption, lyrics, _AceMusicFlashTokenizer(tokenizer))
        errors = [f for f in findings if f.severity == "error"]
        if errors:
            raise PlenioUserError(
                " ".join(f.message for f in errors),
                hint="Shorten the style or the lyrics in the Song Sheet, or set the ABC composer to YuE2.",
            )
        model = {**_ace_music_flash_model(clip, tokenizer), "checkpoint": path.name}
        try:
            out = AceMusicFlashGenerateABC.execute(
                clip=clip,
                caption=caption,
                lyrics=lyrics,
                duration=duration,
                seed=seed,
                plan_mode={"plan_mode": "generate", **_ace_sampling("plan", sampling)},
                loop_depth=loop_depth,
                **_ace_sampling("abc", sampling),
            )
        except Exception as error:
            if is_out_of_memory(error):
                raise PlenioModelError(
                    "The graphics card ran out of memory while ACE Music v1 Flash wrote the score.",
                    hint="Close other programs that use the graphics card and run again, or set the ABC composer "
                    "to YuE2. Your Song Sheet edits are kept.",
                ) from error
            raise
        result = getattr(out, "result", out)
        return str(result[0]), str(result[1]), model
    finally:
        released = release_model(clip.patcher)
        del clip
        gc.collect()
        log.info(
            "Plenio: ACE Music v1 Flash's text encoder left the graphics card (%d model(s) unloaded, %s MiB free)",
            released,
            _free_mib(),
        )


def detect_engine(clip: Any) -> EngineInfo:
    """Identify the music model behind a CLIP object and return its engine descriptor."""
    import hashlib

    tokenizer = getattr(clip, "tokenizer", None)
    kind = type(tokenizer)
    if kind.__name__ == "YuE2Tokenizer" and kind.__module__.endswith("text_encoders.yue2"):
        raw = getattr(tokenizer, "tokenizer_json", b"")
        model = {
            "text_encoder": type(getattr(clip, "cond_stage_model", None)).__name__,
            "tokenizer": f"{kind.__module__}.{kind.__name__}",
            "tokenizer_sha256": hashlib.sha256(bytes(raw)).hexdigest() if raw else None,
        }
        return EngineInfo(
            yue2.ENGINE_ID, yue2.RULES_VERSION, yue2.capabilities(), model, _YuE2Tokenizer(tokenizer)
        )
    if kind.__name__ == "MiniMaxMusic3Tokenizer" and kind.__module__.endswith("text_encoders.minimax_music"):
        raw = getattr(tokenizer, "tokenizer_json", b"")
        model = {
            "text_encoder": type(getattr(clip, "cond_stage_model", None)).__name__,
            "tokenizer": f"{kind.__module__}.{kind.__name__}",
            "tokenizer_sha256": hashlib.sha256(bytes(raw)).hexdigest() if raw else None,
        }
        return EngineInfo(
            minimax.ENGINE_ID,
            minimax.RULES_VERSION,
            minimax.capabilities(),
            model,
            _MiniMaxTokenizer(tokenizer),
        )
    if kind.__name__ == "AceMusicFlashTokenizer" and kind.__module__.endswith(
        "text_encoders.ace_music_flash"
    ):
        return EngineInfo(
            ace_music_flash.ENGINE_ID,
            ace_music_flash.RULES_VERSION,
            ace_music_flash.capabilities(),
            _ace_music_flash_model(clip, tokenizer),
            _AceMusicFlashTokenizer(tokenizer),
        )
    detected = f"{kind.__module__}.{kind.__name__}" if tokenizer is not None else "no tokenizer"
    raise PlenioModelError(
        f"The connected model is not a supported music model (text encoder tokenizer: {detected}).",
        hint="Connect the CLIP output of a Plenio Model block: YuE2 (checkpoint yue2_3b_int8_convrot.safetensors, or "
        "a YuE2 finetune in ComfyUI's format - one file with the music model, its text side and the audio decoder), "
        "MiniMax Music 3 (text encoder minimax_music3_text_encoder_pruned_int8_convrot.safetensors, type minimax) "
        "or ACE Music v1 Flash (checkpoint ace_music_v1_flash_int8_convrot.safetensors, a ComfyUI newer than 0.48.2). "
        "GGUF files and m-a-p's Transformers layout do not load as a ComfyUI checkpoint.",
    )


# --- audio ----------------------------------------------------------------------------------


def audio_sha256(audio: Any) -> str:
    """Hash of a ComfyUI AUDIO value (first batch item: samples and sample rate)."""
    import hashlib

    waveform = audio["waveform"][0].detach().to("cpu").float().contiguous()
    digest = hashlib.sha256()
    digest.update(str(int(audio["sample_rate"])).encode())
    digest.update(str(tuple(waveform.shape)).encode())
    digest.update(waveform.numpy().tobytes())
    return digest.hexdigest()


def audio_facts(audio: Any) -> tuple[Any, int, float]:
    """``(samples as numpy [channels, n], sample rate, seconds)`` of the first batch item."""
    waveform = audio["waveform"][0].detach().to("cpu").float()
    rate = int(audio["sample_rate"])
    return waveform.numpy(), rate, waveform.shape[-1] / rate


def audio_batch(audio: Any) -> int:
    return int(audio["waveform"].shape[0])


def image_array(image: Any) -> Any:
    """The first image of a ComfyUI ``IMAGE`` batch as numpy ``[height, width, channels]`` in 0..1."""
    return image[0].detach().to("cpu").float().numpy()


def audio_items(audio: Any) -> tuple[list[Any], int]:
    """Every batch item as float64 numpy ``[channels, frames]`` and the sample rate (for the DSP)."""
    waveform = audio["waveform"].detach().to("cpu").double()
    return [item.numpy() for item in waveform], int(audio["sample_rate"])


def make_audio(items: list[Any], rate: int) -> dict[str, Any]:
    """ComfyUI ``AUDIO`` from equally long numpy items (float32 on the CPU, like the native audio nodes)."""
    import numpy as np
    import torch

    stacked = np.stack([np.asarray(item, dtype=np.float32) for item in items])
    return {"waveform": torch.from_numpy(np.ascontiguousarray(stacked)), "sample_rate": int(rate)}


def mono_16k(audio: Any) -> Any:
    """The first batch item as 16 kHz mono float32 numpy (the input format of Whisper)."""
    import torchaudio

    waveform = audio["waveform"][0:1].float().mean(dim=1)
    resampled = torchaudio.functional.resample(waveform, int(audio["sample_rate"]), 16000)
    return resampled[0].detach().to("cpu").numpy()


def temp_directory() -> Path:
    import folder_paths

    return Path(folder_paths.get_temp_directory())


def save_reference_audio(audio: Any) -> dict[str, str]:
    """A temporary Opus copy of the first batch item for the editor's A/B player (``/view`` URL parts)."""
    from comfy_api.latest import io, ui

    first = {"waveform": audio["waveform"][:1], "sample_rate": audio["sample_rate"]}
    saved = ui.AudioSaveHelper.save_audio(
        first, filename_prefix="plenio_reference", folder_type=io.FolderType.temp, cls=None, format="opus"
    )
    item = saved[0]
    return {"filename": item["filename"], "subfolder": item["subfolder"], "type": item["type"]}


# --- SheetSage2 (native encoder, beat grid) ----------------------------------------------------

SHEETSAGE_WINDOW_S = 300.0
"""The native encoder pads every window to 300 s; longer audio needs a second native window."""


class _TranscriptionInternalsError(RuntimeError):
    pass


def _sheetsage_modules() -> tuple[Any, Any]:
    try:
        import comfy.model_management as mm
        from comfy.audio_encoders import sheetsage2_abc as ss
    except ImportError as error:  # pragma: no cover - depends on the ComfyUI version
        raise _TranscriptionInternalsError(str(error)) from error
    for name in ("events_to_abc", "infer_measures", "BeatEvent"):
        if not hasattr(ss, name):
            raise _TranscriptionInternalsError(f"comfy.audio_encoders.sheetsage2_abc.{name}")
    return mm, ss


def is_sheetsage_encoder(encoder: Any) -> bool:
    return hasattr(encoder, "generate_abc") and getattr(encoder, "model_sample_rate", None) == 24000


def sheetsage_events(encoder: Any, audio: Any) -> tuple[list[dict[str, Any]], float]:
    """Decoded SheetSage2 events of the first batch item (the path of ``generate_abc``)."""
    import torchaudio

    mm, _ss = _sheetsage_modules()
    model = getattr(encoder, "model", None)
    if model is None or not hasattr(model, "transcribe"):
        raise _TranscriptionInternalsError("SheetSage2AudioEncoder.model.transcribe")
    mono = torchaudio.functional.resample(
        audio["waveform"][0:1].float().mean(dim=1), int(audio["sample_rate"]), encoder.model_sample_rate
    )
    if getattr(encoder, "patcher", None) is not None:
        mm.load_model_gpu(encoder.patcher)
    waveform = mono[0]
    events = model.transcribe(waveform[None].to(encoder.load_device))
    return events, waveform.shape[-1] / encoder.model_sample_rate


def _beats(events: list[dict[str, Any]], duration: float, ss: Any) -> list[Any]:
    """The beat list exactly as ``events_to_abc`` builds and extends it."""
    from fractions import Fraction
    from statistics import median

    beats: list[Any] = []
    meter = None
    for event in events:
        rhythm = event["values"].get("rhythm", {})
        meter = rhythm.get("meter", meter)
        eighth = rhythm.get("eighth_position")
        if eighth is not None and meter is not None:
            position = Fraction(eighth * meter[1], 8)
            beats.append(ss.BeatEvent(event["time"], int(position) + 1, meter[0], meter[1]))
    if len(beats) < 2:
        return beats
    period = float(median([b.time - a.time for a, b in zip(beats[-9:], beats[-8:], strict=False)]))
    if not period > 0:  # repeated beat times: the extension below would never end (AUD-13)
        return beats
    while beats[-1].time < duration - 1e-6:
        previous = beats[-1]
        beats.append(
            ss.BeatEvent(
                previous.time + period,
                previous.beat_id % previous.declared_numerator + 1,
                previous.declared_numerator,
                previous.denominator,
            )
        )
    return beats


def sheetsage_transcribe(encoder: Any, audio: Any) -> dict[str, Any]:
    """Native SheetSage2 transcription (full mode) plus the beat grid the native node discards.

    Returns ``abc`` (identical to ``SheetSage2AudioToABC(mode="full")``), ``bar_starts``/``bar_ends``
    in source seconds, ``vocal_notes`` [(onset, end)], ``first_beat_s``, ``pickup_padded`` and
    ``engine_path`` (``events`` or ``public`` when the internals are missing - then without a grid).
    """
    try:
        mm, ss = _sheetsage_modules()
        events, duration = sheetsage_events(encoder, audio)
    except _TranscriptionInternalsError as missing:
        log.warning(
            "Plenio: SheetSage2 internals not available (%s); transcribing without a time grid", missing
        )
        abc = encoder.generate_abc(audio["waveform"][0:1], audio["sample_rate"], melody_only=False)[0]
        return {"abc": abc, "engine_path": "public", "missing": str(missing)}
    del mm
    abc = ss.events_to_abc(events, duration, melody_only=False)
    beats = _beats(events, duration, ss)
    measures, _diagnostics = ss.infer_measures(beats)
    starts = [beats[m.start_beat].time for m in measures]
    ends = [beats[m.end_beat].time if m.end_beat < len(beats) else duration for m in measures]
    first = measures[0]
    if first.pad_before and len(measures) > 1:
        count = first.end_beat - first.start_beat
        full = measures[1].end_beat - measures[1].start_beat
        local = (beats[first.end_beat].time - beats[first.start_beat].time) / max(count, 1)
        starts[0] = beats[first.start_beat].time - (full - count) * local
    vocal = []
    for event in events:
        for note in event["values"].get("melody", ()):
            end = min(duration, note["end_time"])
            if note["track"] == 0 and end > event["time"]:
                vocal.append((float(event["time"]), float(end)))
    return {
        "abc": abc,
        "engine_path": "events",
        "duration_s": duration,
        "bar_starts": starts,
        "bar_ends": ends,
        "first_beat_s": float(beats[0].time) if beats else 0.0,
        "pickup_padded": bool(first.pad_before),
        "vocal_notes": sorted(vocal),
    }


def is_out_of_memory(error: BaseException) -> bool:
    try:
        import torch

        return isinstance(error, torch.OutOfMemoryError)
    except (ImportError, AttributeError):
        return "out of memory" in str(error).lower()


def is_interruption(error: BaseException) -> bool:
    """ComfyUI's cancel exception (it must pass through unchanged)."""
    try:
        import comfy.model_management as mm

        return isinstance(error, mm.InterruptProcessingException)
    except (ImportError, AttributeError):
        return type(error).__name__ == "InterruptProcessingException"


# --- progress ----------------------------------------------------------------------------------


class Progress:
    """ComfyUI's node progress bar (0..100) for long Plenio steps."""

    def __init__(self, total: int = 100):
        import comfy.utils

        self._bar = comfy.utils.ProgressBar(total)
        self._total = total

    def update(self, fraction: float | None) -> None:
        if fraction is not None:
            self._bar.update_absolute(int(max(0.0, min(1.0, fraction)) * self._total), self._total)


# --- the run: when it began, on what ---------------------------------------------------------------

_RUNS: dict[str, float] = {}
"""When ComfyUI's worker took each of the last runs from its queue (prompt id -> wall clock)."""


def watch_runs() -> None:
    """Note when ComfyUI's worker takes a run from its queue (``run_started``): Export Release writes how long the
    song took. Its queue's ``get`` is wrapped once; a ComfyUI without one only leaves the time out."""
    queue = getattr(prompt_server(), "prompt_queue", None)
    original = getattr(queue, "get", None)
    if queue is None or original is None or getattr(original, "plenio_runs", False):
        return

    def get(*args: Any, **kwargs: Any) -> Any:
        taken = original(*args, **kwargs)
        try:
            if taken:
                _reset_peak_memory()
                _RUNS[str(taken[0][1])] = time.time()
                for old in list(_RUNS)[:-20]:
                    _RUNS.pop(old, None)
        except (TypeError, IndexError, KeyError):
            pass
        return taken

    get.plenio_runs = True  # type: ignore[attr-defined]
    queue.get = get
    _watch_nodes()


_STARTS: dict[str, list[tuple[str, float]]] = {}
"""The nodes ComfyUI started in each of the last runs, in order, each with its time (prompt id -> starts)."""
_LOADS: dict[str, dict[str, float]] = {}
"""The seconds ComfyUI spent loading models while each node ran (prompt id -> node id -> seconds)."""
_NOW: dict[str, str] = {}
"""The run and the node that execute now (``prompt``, ``node``), for the loading time."""


def _note_start(prompt_id: str, node_id: str) -> None:
    _STARTS.setdefault(prompt_id, []).append((node_id, time.time()))
    _NOW.update(prompt=prompt_id, node=node_id)
    for old in list(_STARTS)[:-20]:
        _STARTS.pop(old, None)
        _LOADS.pop(old, None)


def _watch_nodes() -> None:
    """Note when ComfyUI starts each node of a run and how long it loads models meanwhile, for the record's
    timings (``plenio.core.timings``). ComfyUI's progress registry and its model loader are wrapped once; a
    ComfyUI without them only leaves the timings out."""
    try:
        import comfy.model_management as management
        from comfy_execution.progress import ProgressRegistry
    except Exception:  # noqa: BLE001 - another ComfyUI: no timings
        return
    start = getattr(ProgressRegistry, "start_progress", None)
    if start is not None and not getattr(start, "plenio_timings", False):

        def start_progress(self: Any, node_id: str, *args: Any, **kwargs: Any) -> Any:
            try:
                _note_start(str(getattr(self, "prompt_id", "")), str(node_id))
            except Exception:  # noqa: BLE001, S110 - a note, never a reason for a run to fail
                pass
            return start(self, node_id, *args, **kwargs)

        start_progress.plenio_timings = True  # type: ignore[attr-defined]
        ProgressRegistry.start_progress = start_progress  # type: ignore[method-assign]
    load = getattr(management, "load_models_gpu", None)
    if load is not None and not getattr(load, "plenio_timings", False):

        def load_models_gpu(*args: Any, **kwargs: Any) -> Any:
            began = time.time()
            try:
                return load(*args, **kwargs)
            finally:
                prompt_id, node_id = _NOW.get("prompt"), _NOW.get("node")
                if prompt_id and node_id:
                    spent = _LOADS.setdefault(prompt_id, {})
                    spent[node_id] = spent.get(node_id, 0.0) + (time.time() - began)

        load_models_gpu.plenio_timings = True  # type: ignore[attr-defined]
        management.load_models_gpu = load_models_gpu


def _reset_peak_memory() -> None:
    try:
        import comfy.model_management
        import torch

        device = comfy.model_management.get_torch_device()
        if getattr(device, "type", "") == "cuda":
            torch.cuda.reset_peak_memory_stats(device)
    except Exception:  # noqa: BLE001, S110 - no GPU facts: the peak is left out
        pass


def _peak_memory_gib() -> float | None:
    try:
        import comfy.model_management
        import torch

        device = comfy.model_management.get_torch_device()
        if getattr(device, "type", "") != "cuda":
            return None
        return float(torch.cuda.max_memory_allocated(device)) / 2**30
    except Exception:  # noqa: BLE001 - no GPU facts
        return None


def run_timings(
    stage_of: Callable[[str], str], name_of: Callable[[str], str] | None = None
) -> dict[str, Any] | None:
    """Where the time of the run that executes now went, per stage (``plenio.core.timings``; ``None``: nothing was
    noted). ``stage_of`` names a node's stage, ``name_of`` its type. The peak is what ComfyUI's own process held on its graphics card -
    a GGUF writer in a process of its own is not in it."""
    from ..core.timings import stage_timings

    prompt_id = str(getattr(prompt_server(), "last_prompt_id", "") or "")
    return stage_timings(
        list(_STARTS.get(prompt_id, ())),
        time.time(),
        stage_of,
        began=_RUNS.get(prompt_id),
        loads=_LOADS.get(prompt_id),
        peak_vram_gib=_peak_memory_gib(),
        name_of=name_of,
    )


def current_prompt_id() -> str:
    """The id of the run that executes now (``""``: none, or outside ComfyUI)."""
    try:
        return str(getattr(prompt_server(), "last_prompt_id", "") or "")
    except Exception:  # noqa: BLE001 - outside a running ComfyUI
        return ""


def run_started() -> float | None:
    """When the run that executes now was taken from the queue (``None``: not known)."""
    prompt_id = getattr(prompt_server(), "last_prompt_id", None)
    return _RUNS.get(str(prompt_id)) if prompt_id else None


def _cpu_name() -> str:
    """The processor's name as people know it (Windows' registry, Linux's cpuinfo), else Python's word for it."""
    if sys.platform == "win32":
        try:
            import winreg

            with winreg.OpenKey(
                winreg.HKEY_LOCAL_MACHINE, r"HARDWARE\DESCRIPTION\System\CentralProcessor\0"
            ) as key:
                return str(winreg.QueryValueEx(key, "ProcessorNameString")[0]).strip()
        except OSError:
            pass
    else:
        try:
            for line in Path("/proc/cpuinfo").read_text(encoding="utf-8", errors="replace").splitlines():
                if line.lower().startswith("model name"):
                    return line.split(":", 1)[1].strip()
        except OSError:
            pass
    return platform.processor() or platform.machine() or "CPU"


def machine() -> dict[str, Any]:
    """What this run is made on: the graphics card ComfyUI uses (name, memory) or the processor alone, the
    processor's name and cores, the computer's RAM."""
    out: dict[str, Any] = {"cpu": _cpu_name(), "cores": os.cpu_count()}
    try:
        import psutil

        out["ram_gb"] = round(psutil.virtual_memory().total / 2**30, 1)
    except (ImportError, OSError):
        pass
    try:
        import comfy.model_management as management
        import torch

        device = management.get_torch_device()
        if getattr(device, "type", "") == "cuda":
            properties = torch.cuda.get_device_properties(device)
            out["device"] = "gpu"
            out["gpu"] = str(properties.name)
            out["vram_gb"] = round(properties.total_memory / 2**30, 1)
        elif getattr(device, "type", "") == "mps":
            out["device"] = "gpu"
            out["gpu"] = APPLE_GPU
            total = _apple_gpu_bytes()
            if total:
                out["vram_gb"] = round(total / 2**30, 1)
        else:
            out["device"] = str(getattr(device, "type", "cpu") or "cpu")
    except Exception:  # noqa: BLE001 - the facts of the record never stop an export
        out.setdefault("device", "unknown")
    return out


def package_root() -> Path:
    """The folder that contains the ``plenio`` package (for worker processes)."""
    return Path(__file__).resolve().parents[2]


def _devices() -> tuple[Device, ...]:
    try:
        import torch
    except ImportError:
        return ()
    devices: list[Device] = []
    if torch.cuda.is_available():
        for index in range(torch.cuda.device_count()):
            properties = torch.cuda.get_device_properties(index)
            free: int | None
            try:
                free, _total = torch.cuda.mem_get_info(index)
            except RuntimeError:
                free = None
            devices.append(Device(index, properties.name, "cuda", int(properties.total_memory), free))
    if not devices and _apple_gpu_available(torch):
        devices.append(Device(0, APPLE_GPU, "mps", _apple_gpu_bytes()))
    if not devices:
        devices.append(Device(0, platform.processor() or "CPU", "cpu"))
    return tuple(devices)


def _apple_gpu_available(torch: Any) -> bool:
    try:
        return bool(torch.backends.mps.is_available())
    except (AttributeError, RuntimeError):  # a PyTorch without the backend
        return False


def locate_model(folder: str, file: str) -> Path | None:
    """The installed path of a model file in one of ComfyUI's model folders (extra paths included)."""
    import folder_paths

    if folder in SIBLING_FOLDERS:
        add_sibling_folders()
    try:
        found = folder_paths.get_full_path(folder, file)
    except KeyError:  # a folder name this ComfyUI does not know
        return None
    return Path(found) if found else None


def _asset_states(assets: Mapping[str, Asset], config: PlenioConfig) -> dict[str, str]:
    states = {}
    for asset_id, asset in assets.items():
        configured = config.asset_paths.get(asset_id)
        if asset.kind == "llm" and configured is None:
            # the writer's GGUF: in ComfyUI's models/LLM (another Gemma 4 12B file may serve the writer instead)
            here = any(not missing_files(asset, folder) for folder in llm_folders())
            states[asset_id] = (
                "installed (models/LLM)"
                if here
                else f"not downloaded (Write Song fetches it when the writer needs it, {size_text(asset.total_size)})"
            )
            continue
        if configured is not None:
            complete = not missing_files(asset, configured)
            states[asset_id] = f"configured folder ({'complete' if complete else 'files missing'})"
        elif missing_files(asset, asset_folder(asset_root(config), asset)):
            states[asset_id] = f"not downloaded (fetched on first use, {size_text(asset.total_size)})"
        else:
            states[asset_id] = "installed"
    return states


_YUE2_DEPTH_PROBE = 38


def yue2_reads_depth() -> bool:
    """This ComfyUI builds a YuE2 checkpoint as deep as the file says: its own model detection, asked about the
    names of a YuE2 of 38 layers (no weights), answers that depth. One that answers no depth builds 28 layers
    whatever the file holds (ComfyUI 0.41-0.47: ``{"audio_model": "yue2"}``)."""
    try:
        import comfy.model_detection

        keys = [
            "vae2llm.weight",
            "llm2vae.weight",
            "latent_pos_embed.pe",
            "time_embedder.mlp.0.weight",
            *(f"model.layers.{i}.self_attn.qkv_proj.weight" for i in range(_YUE2_DEPTH_PROBE)),
        ]
        found = comfy.model_detection.detect_unet_config(dict.fromkeys(keys), "")
    except Exception as error:  # noqa: BLE001 - a ComfyUI that cannot say counts as one that builds 28
        log.debug("Plenio: ComfyUI's YuE2 detection could not be asked about the depth: %s", error)
        return False
    if not isinstance(found, Mapping) or found.get("audio_model") != "yue2":
        return False
    config = found.get("config") if isinstance(found.get("config"), Mapping) else found
    depth = config.get("num_hidden_layers")  # type: ignore[union-attr]
    return isinstance(depth, int) and depth == _YUE2_DEPTH_PROBE and depth != YUE2_LAYERS


def _yue2_checkpoints() -> dict[str, str]:
    """The YuE2 ``.safetensors`` files of ``models/checkpoints`` (a finetune too, by its name): file -> what keeps it
    from loading, ``""`` when nothing does."""
    found: dict[str, str] = {}
    for name in model_files("checkpoints"):
        if "yue" not in name.lower() or not name.lower().endswith(".safetensors"):
            continue
        path = model_file("checkpoints", name)
        if path is not None:
            found[name] = yue2_checkpoint_problem(path, yue2_reads_depth()) or ""
    return found


def system_facts(
    models: Mapping[str, ModelFile] | None = None, assets: Mapping[str, Asset] | None = None
) -> SystemFacts:
    import comfy.model_management

    found = dict(take_inventory(models, locate_model).found) if models else {}
    try:
        import psutil

        ram: int | None = int(psutil.virtual_memory().total)
    except ImportError:
        ram = None
    try:
        import torch

        torch_version = str(torch.__version__)
    except ImportError:
        torch_version = "not installed"
    try:
        config = load_config()
        config_error = ""
    except PlenioError as error:  # the System Check is where a broken configuration must show up
        config, config_error = PlenioConfig(), str(error)
    return SystemFacts(
        plenio_version=__version__,
        comfyui_version=comfyui_version(),
        frontend_version=frontend_version(),
        python_version=sys.version.split()[0],
        platform=f"{platform.system()} {platform.release()}",
        torch_version=torch_version,
        active_device=str(comfy.model_management.get_torch_device()),
        devices=_devices(),
        ram_total_bytes=ram,
        packages=probe(),
        config={**config.summary(), **({"error": config_error} if config_error else {})},
        models=found,
        misplaced={
            model.file: str(path)
            for model in (models or {}).values()
            if model.file not in found and (path := misplaced_model(model.folder, model.file)) is not None
        },
        assets=_asset_states(assets, config) if assets else {},
        checkpoints=_yue2_checkpoints(),
        models_root=str(models_directory()),
        asset_root=str(asset_root(config)),
        asset_folders={asset_id: str(path) for asset_id, path in config.asset_paths.items()},
        disk_free_bytes=_free_bytes(models_directory()),
        missing_engines=missing_engines(),
    )


def missing_engines() -> tuple[str, ...]:
    """The optional music engines whose nodes this ComfyUI does not have (``core.system.OPTIONAL_ENGINES``)."""
    import nodes

    return tuple(sorted(e for e, node in ENGINE_NODES.items() if node not in nodes.NODE_CLASS_MAPPINGS))


def _free_bytes(folder: Path) -> int | None:
    try:
        return shutil.disk_usage(folder).free
    except OSError:
        return None


def log_lines() -> list[str]:
    """The lines ComfyUI keeps of its console (``app.logger``), oldest first; none outside ComfyUI."""
    try:
        from app.logger import get_logs
    except ImportError:
        return []
    entries = list(get_logs() or [])
    text = "".join(str(entry.get("m", "")) for entry in entries if isinstance(entry, dict))
    return text.splitlines()


def load_input_audio(path: Path) -> dict[str, Any]:
    """An audio file of ComfyUI's input folder, read as ComfyUI's Load Audio reads it (``comfy_extras``)."""
    from comfy_extras.nodes_audio import load

    waveform, sample_rate = load(str(path))
    return {"waveform": waveform.unsqueeze(0), "sample_rate": sample_rate}
