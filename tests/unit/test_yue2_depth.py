"""A YuE2 checkpoint of another depth than YuE2-3B's 28 layers: a ComfyUI that does not read the depth from the file
builds 28 layers and leaves the rest out without an error, so the song comes from another network. Plenio reads the
depth from the header, asks ComfyUI's own detection whether it builds it, and stops the run where it would not."""

from __future__ import annotations

import json
import struct
import sys
import types
from pathlib import Path
from typing import Any

import pytest

from plenio.core.models import (
    YUE2_LAYERS,
    yue2_checkpoint_problem,
    yue2_depth,
    yue2_depth_problem,
    yue2_file_depth_problem,
)

TENSOR = {"dtype": "BF16", "shape": [1], "data_offsets": [0, 2]}


def checkpoint(music: int, text: int) -> dict[str, Any]:
    """The names of a YuE2 checkpoint in ComfyUI's layout with ``music`` and ``text`` layers (one tensor each)."""
    names = [
        "model.diffusion_model.vae2llm.weight",
        "vae.decoder.layers.0.weight",
        "text_encoders.yue2_tokenizer_json",
    ]
    names += [f"model.diffusion_model.model.layers.{i}.self_attn.qkv_proj.weight" for i in range(music)]
    names += [f"text_encoders.model.layers.{i}.self_attn.q_proj.weight" for i in range(text)]
    return dict.fromkeys(names, TENSOR)


def write(path: Path, header: dict[str, Any]) -> Path:
    data = json.dumps(header).encode()
    path.write_bytes(struct.pack("<Q", len(data)) + data + b"\0\0")
    return path


def test_the_depth_is_read_from_the_names_of_both_halves() -> None:
    assert yue2_depth(checkpoint(28, 28)) == (28, 28)
    assert yue2_depth(checkpoint(38, 38)) == (38, 38)
    assert yue2_depth({"other.weight": TENSOR}) == (0, 0)


def test_yue2_3b_s_depth_loads_in_every_comfyui() -> None:
    assert yue2_depth_problem(checkpoint(YUE2_LAYERS, YUE2_LAYERS), reads_depth=False) is None


def test_a_deeper_yue2_is_refused_where_comfyui_builds_28_and_taken_where_it_reads_the_depth() -> None:
    problem = yue2_depth_problem(checkpoint(38, 38), reads_depth=False)
    assert problem is not None and "38 layers deep" in problem and "the other 10" in problem
    assert yue2_depth_problem(checkpoint(38, 38), reads_depth=True) is None
    shallower = yue2_depth_problem(checkpoint(20, 20), reads_depth=False)
    assert shallower is not None and "makes up the missing" in shallower


def test_two_halves_of_different_depths_are_two_models_in_every_comfyui() -> None:
    problem = yue2_depth_problem(checkpoint(38, 28), reads_depth=True)
    assert problem is not None and "38 layers with a text side of 28" in problem


def test_the_file_checks_say_the_depth(tmp_path: Path) -> None:
    deep = write(tmp_path / "yue2_deep.safetensors", checkpoint(38, 38))
    assert "38 layers deep" in (yue2_checkpoint_problem(deep) or "")
    assert yue2_checkpoint_problem(deep, reads_depth=True) is None
    assert "38 layers deep" in (yue2_file_depth_problem(deep, reads_depth=False) or "")
    plain = write(tmp_path / "yue2_3b.safetensors", checkpoint(28, 28))
    assert yue2_checkpoint_problem(plain) is None and yue2_file_depth_problem(plain, False) is None


@pytest.mark.parametrize(
    ("answer", "reads"),
    [
        ({"audio_model": "yue2"}, False),  # ComfyUI 0.41-0.47: 28 layers whatever the file holds
        ({"audio_model": "yue2", "config": {"num_hidden_layers": 38}}, True),  # the depth from the file
        ({"audio_model": "yue2", "num_hidden_layers": 38}, True),
        ({"audio_model": "yue2", "config": {"num_hidden_layers": 28}}, False),  # a fixed 28 is no reading
        (None, False),
    ],
)
def test_comfyui_s_own_detection_says_whether_it_reads_the_depth(
    monkeypatch: pytest.MonkeyPatch, answer: Any, reads: bool
) -> None:
    from plenio.comfy import host

    asked: list[list[str]] = []

    def detect_unet_config(state_dict: dict[str, Any], key_prefix: str, metadata: Any = None) -> Any:
        asked.append(list(state_dict))
        return answer

    comfy = types.ModuleType("comfy")
    detection = types.ModuleType("comfy.model_detection")
    detection.detect_unet_config = detect_unet_config  # type: ignore[attr-defined]
    comfy.model_detection = detection  # type: ignore[attr-defined]
    monkeypatch.setitem(sys.modules, "comfy", comfy)
    monkeypatch.setitem(sys.modules, "comfy.model_detection", detection)
    assert host.yue2_reads_depth() is reads
    assert "model.layers.37.self_attn.qkv_proj.weight" in asked[0]  # names only: no weight is loaded


def test_a_comfyui_that_cannot_be_asked_counts_as_one_that_builds_28(monkeypatch: pytest.MonkeyPatch) -> None:
    from plenio.comfy import host

    detection = types.ModuleType("comfy.model_detection")

    def broken(*_: Any, **__: Any) -> Any:
        raise KeyError("x_embedder.proj.weight")

    detection.detect_unet_config = broken  # type: ignore[attr-defined]
    comfy = types.ModuleType("comfy")
    comfy.model_detection = detection  # type: ignore[attr-defined]
    monkeypatch.setitem(sys.modules, "comfy", comfy)
    monkeypatch.setitem(sys.modules, "comfy.model_detection", detection)
    assert host.yue2_reads_depth() is False


def test_model_choice_stops_on_a_depth_this_comfyui_does_not_build(
    tmp_path: Path, monkeypatch: pytest.MonkeyPatch
) -> None:
    from plenio.comfy import host, setup

    component = setup.components()["yue2"]
    assert component.accepts == setup.YUE2_CHECKPOINT
    deep = write(tmp_path / "yue2_grown_4.6b.safetensors", checkpoint(38, 38))
    monkeypatch.setattr(host, "locate_model", lambda folder, name: deep if name == deep.name else None)
    monkeypatch.setattr(host, "yue2_reads_depth", lambda: False)
    assert "38 layers deep" in (setup.depth_problem(component, deep.name) or "")
    monkeypatch.setattr(host, "yue2_reads_depth", lambda: True)
    assert setup.depth_problem(component, deep.name) is None
    # the catalogue's own files are YuE2-3B's: never asked
    assert setup.depth_problem(component, component.variants[0].file) is None
