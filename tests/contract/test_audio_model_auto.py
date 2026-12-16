"""Load Audio Model and Sung Pitch on *auto*: the catalogue's file of that kind. No file name stands in the field then,
so ComfyUI does not report a missing model for a part that is off; where the file is needed and not there, the run says
so and opens Plenio Setup at it."""

from __future__ import annotations

from pathlib import Path
from types import SimpleNamespace
from typing import Any

import pytest

pytestmark = pytest.mark.comfy

UNIVERSR = "pytorch_model.bin"
ROFORMER = "model_bs_roformer_ep_17_sdr_9.6568.ckpt"


@pytest.fixture
def world(comfy_path: Path, monkeypatch: pytest.MonkeyPatch) -> dict[str, Any]:
    """Plenio's own catalogue on a computer with none of the files; ``here`` names those that are."""
    from plenio.comfy import audio_models, host, setup
    from plenio.core.config import PlenioConfig

    state: dict[str, Any] = {"here": set(), "events": [], "loaded": []}
    sizes = {v.file: v.bytes for c in setup.components().values() for v in c.variants}
    monkeypatch.setattr(setup, "_installed", lambda: {f: sizes[f] for f in state["here"]})
    monkeypatch.setattr(host, "active_vram_gib", lambda: 16.0)
    monkeypatch.setattr(host, "load_config", PlenioConfig)
    monkeypatch.setattr(
        host, "locate_model", lambda folder, file: Path(folder) / file if file in state["here"] else None
    )
    monkeypatch.setattr(host, "model_files", lambda folder: ["my_own.ckpt"])
    monkeypatch.setattr(host, "send_event", lambda event, data: state["events"].append((event, data)))

    def load(kind: str, file: str, path: Path) -> Any:
        state["loaded"].append((kind, file, path.as_posix()))
        return SimpleNamespace(kind=kind, file=file)

    monkeypatch.setattr(audio_models, "load", load)
    return state


def loader() -> Any:
    from plenio.comfy.nodes.audio_model import PlenioAudioModelLoader

    return PlenioAudioModelLoader


def test_the_lists_offer_auto_first(world: dict[str, Any]) -> None:
    from plenio.comfy.nodes.sung_pitch import WHOLE_MIX, PlenioSungPitch

    (kind,) = loader().define_schema().inputs
    for option in kind.options:
        assert option.inputs[0].options == ["auto", "my_own.ckpt"], option.key
        assert option.inputs[0].default == "auto" and "auto" in option.inputs[0].tooltip
    separation = PlenioSungPitch.define_schema().inputs[1]
    assert separation.options == ["auto", "my_own.ckpt", WHOLE_MIX] and separation.default == "auto"


@pytest.mark.parametrize(
    ("kind", "folder", "file"),
    [("super-resolution", "audio_sr", UNIVERSR), ("separation", "audio_separation", ROFORMER)],
)
def test_auto_loads_the_catalogues_file_of_the_kind(
    world: dict[str, Any], kind: str, folder: str, file: str
) -> None:
    world["here"] = {file}
    model = loader().execute({"kind": kind, "model": "auto"}).args[0]
    assert model.file == file and world["loaded"] == [(kind, file, f"{folder}/{file}")]
    assert world["events"] == []


@pytest.mark.parametrize(
    ("kind", "component", "file", "switch"),
    [
        ("super-resolution", "audio-sr", UNIVERSR, "HQ Mastering"),
        ("separation", "stems", ROFORMER, "stems"),
    ],
)
def test_auto_without_the_file_stops_the_run_and_opens_setup_at_it(
    world: dict[str, Any], kind: str, component: str, file: str, switch: str
) -> None:
    from plenio.core.errors import PlenioModelError

    with pytest.raises(PlenioModelError) as error:
        loader().execute({"kind": kind, "model": "auto"})
    assert file in str(error.value)
    assert "Plenio Setup" in error.value.hint and f"switch {switch} off" in error.value.hint
    ((event, data),) = world["events"]
    assert event == "plenio.models_missing" and data["component"] == component and data["variant"]
    assert world["loaded"] == []


def test_auto_takes_a_file_of_the_name_whatever_its_size(
    world: dict[str, Any], monkeypatch: pytest.MonkeyPatch
) -> None:
    """Another build of the file, as when its name stood in the field: whether it can be read is the engine's word."""
    from plenio.comfy import setup

    world["here"] = {UNIVERSR}
    monkeypatch.setattr(setup, "_installed", lambda: {UNIVERSR: 5})
    assert loader().execute({"kind": "super-resolution", "model": "auto"}).args[0].file == UNIVERSR
    assert world["events"] == []


def test_a_named_file_that_is_not_there_is_named_with_its_folder(world: dict[str, Any]) -> None:
    from plenio.core.errors import PlenioModelError

    with pytest.raises(PlenioModelError) as error:
        loader().execute({"kind": "separation", "model": "my_own.ckpt"})
    assert "my_own.ckpt" in str(error.value) and "models/audio_separation" in str(error.value)
    assert "Plenio Setup" in error.value.hint


def test_sung_pitch_on_auto_takes_the_catalogues_separation_model_and_never_stops_a_cover(
    world: dict[str, Any], monkeypatch: pytest.MonkeyPatch
) -> None:
    from plenio.comfy.nodes import sung_pitch

    monkeypatch.setattr(sung_pitch.host, "audio_items", lambda audio: ([object()], 48000))
    pitch, vocals = sung_pitch.PlenioSungPitch._pitch({}, "auto")
    assert vocals is None and ROFORMER in pitch.problem and "Plenio Setup" in pitch.problem
    world["here"] = {ROFORMER}

    def load(kind: str, file: str, path: Path) -> Any:
        world["loaded"].append((kind, file))
        raise RuntimeError("stop here")

    monkeypatch.setattr(sung_pitch.audio_models, "load", load)
    sung_pitch.PlenioSungPitch._pitch({}, "auto")
    assert world["loaded"] == [("separation", ROFORMER)]
