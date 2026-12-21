"""UniverSR without its repeated work (``plenio.comfy.universr_fast``) against the vendored inference.

A tiny network with random weights: what matters is that both paths compute the same numbers.
"""

from __future__ import annotations

from typing import Any

import pytest

torch = pytest.importorskip("torch", reason="the adapter needs PyTorch (ComfyUI provides it)")
pytest.importorskip("torchaudio", reason="the vendored inference resamples with it")


def _engines() -> tuple[Any, Any]:
    from plenio.third_party import universr as vendor

    vendor.ensure_dependencies()
    from plenio.comfy.universr_fast import FastUniverSR
    from plenio.third_party.universr.flow.path import OriginalCFMPath
    from plenio.third_party.universr.inference import UniverSR
    from plenio.third_party.universr.models.unet import GRN, ConvNeXtUNetCond
    from plenio.third_party.universr.utils.spectral_ops import AmplitudeCompressedComplexSTFT

    def build(kind: Any) -> Any:
        torch.manual_seed(5)
        network = ConvNeXtUNetCond(
            dims=[8, 16], depths=[1, 2], time_dim=16, cond_dim=16, feature_enc_layers=1
        ).eval()
        for layer in network.modules():
            if isinstance(layer, GRN):  # zeros in a new network: the layer would do nothing
                torch.nn.init.normal_(layer.gamma, std=0.5)
                torch.nn.init.normal_(layer.beta, std=0.1)
        transform = AmplitudeCompressedComplexSTFT(
            window_fn="hann",
            n_fft=1024,
            sampling_rate=48000,
            hop_length=512,
            alpha=0.2,
            beta=1,
            comp_eps=1e-4,
        )
        return kind(model=network, transform=transform, path=OriginalCFMPath(), device="cpu")

    return build(UniverSR), build(FastUniverSR)


@pytest.mark.parametrize("rate", [8000, 16000, 24000])
@pytest.mark.parametrize("steps", [1, 3])
def test_the_fast_inference_computes_what_the_vendored_one_does(rate: int, steps: int) -> None:
    vendored, fast = _engines()
    audio = torch.sin(torch.arange(rate) * 0.05) * 0.3  # a second: the frames need padding in both
    ours = fast.enhance(audio, input_sr=rate, ode_steps=steps, guidance_scale=1.5, seed=7)
    theirs = vendored.enhance(audio, input_sr=rate, ode_steps=steps, guidance_scale=1.5, seed=7)
    assert ours.shape == theirs.shape
    assert float(theirs.abs().max()) > 1e-3
    assert torch.allclose(ours, theirs, atol=2e-4 * float(theirs.abs().max()))


def test_another_solver_or_no_guidance_is_the_vendored_loop() -> None:
    vendored, fast = _engines()
    audio = torch.sin(torch.arange(16000) * 0.05) * 0.3
    for kwargs in ({"ode_method": "euler", "guidance_scale": 1.5}, {"guidance_scale": None}):
        ours = fast.enhance(audio, input_sr=16000, ode_steps=2, seed=7, **kwargs)
        theirs = vendored.enhance(audio, input_sr=16000, ode_steps=2, seed=7, **kwargs)
        assert torch.allclose(ours, theirs, atol=2e-4 * float(theirs.abs().max()))


def test_the_vendored_classes_stay_as_they_are() -> None:
    from plenio.third_party import universr as vendor

    vendor.ensure_dependencies()
    from plenio.third_party.universr.models.unet import GRN, LayerNorm

    before = (GRN.forward, LayerNorm.forward)
    _engines()
    assert (GRN.forward, LayerNorm.forward) == before
