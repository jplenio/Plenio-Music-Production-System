"""A Mac's GPU (Apple silicon, PyTorch's ``mps`` device) counts as a graphics card (GitHub issue #49): the System
Check lists it, the model plan sizes the files by its memory (shared with the computer's, as ComfyUI counts it) and
a song's record names it - before, only an NVIDIA card did, and a Mac got the files and the warnings for a computer
without one. PyTorch is a stand-in: the unit tests run without it."""

from __future__ import annotations

import sys
import types
from typing import Any

import pytest

from plenio.comfy import host
from plenio.core.system import largest_gpu

GIB = 1024**3


def _torch(monkeypatch: pytest.MonkeyPatch, *, mps: bool) -> Any:
    """A PyTorch without CUDA, with or without a Mac's GPU."""
    torch: Any = types.ModuleType("torch")
    torch.device = lambda kind: types.SimpleNamespace(type=kind)
    torch.cuda = types.SimpleNamespace(is_available=lambda: False)
    torch.backends = types.SimpleNamespace(mps=types.SimpleNamespace(is_available=lambda: mps))
    monkeypatch.setitem(sys.modules, "torch", torch)
    return torch


@pytest.fixture
def mac(monkeypatch: pytest.MonkeyPatch) -> None:
    """ComfyUI on a Mac with 96 GB: its device is ``mps``, no CUDA."""
    torch = _torch(monkeypatch, mps=True)
    management: Any = types.ModuleType("comfy.model_management")
    management.get_torch_device = lambda: torch.device("mps")
    management.get_total_memory = lambda device=None, torch_total_too=False: 96 * GIB
    comfy: Any = types.ModuleType("comfy")
    comfy.model_management = management
    monkeypatch.setitem(sys.modules, "comfy", comfy)
    monkeypatch.setitem(sys.modules, "comfy.model_management", management)


@pytest.mark.usefixtures("mac")
def test_the_apple_gpu_is_a_device_with_the_memory_comfyui_counts() -> None:
    devices = host._devices()
    assert [(d.kind, d.total_bytes) for d in devices] == [("mps", 96 * GIB)]
    assert largest_gpu(devices) is devices[0]


@pytest.mark.usefixtures("mac")
def test_the_model_plan_sizes_files_by_the_apple_gpu() -> None:
    assert host.active_vram_gib() == pytest.approx(96.0)


@pytest.mark.usefixtures("mac")
def test_a_record_names_the_apple_gpu() -> None:
    on = host.machine()
    assert on["device"] == "gpu"
    assert "Apple" in on["gpu"]
    assert on["vram_gb"] == 96.0


def test_without_comfyui_a_computer_without_cuda_is_the_processor(monkeypatch: pytest.MonkeyPatch) -> None:
    _torch(monkeypatch, mps=False)
    devices = host._devices()
    assert [d.kind for d in devices] == ["cpu"]
    assert largest_gpu(devices) is None
