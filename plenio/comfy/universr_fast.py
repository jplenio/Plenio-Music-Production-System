"""UniverSR's inference without its repeated work: the same network, weights, noise and solver as the vendored code
(``plenio/third_party/universr``, left as upstream wrote it), in less than half the time.

Three things are done differently, none of them changes what is computed:

- **The condition once.** The vendored solver runs the conditioning encoder and the first layer's condition part in
  every network pass, although the condition is the same in all of them; here once per chunk.
- **GRN in one pass.** Under autocast the global response normalisation made four float32 copies of the network's
  largest tensor; here the norm is reduced in float32 without a copy and the rest is one fused multiply-add.
- **LayerNorm without the round trip** through float32 (autocast's rule for it), and PyTorch's own kernel for the
  channels-first one.

Measured on an RTX 5060 Ti (2026-12-21, 9 s of a stereo song, 16 kHz condition, 4 steps): 1.49 s per second of audio
before, 0.64 s now. Against the same network in float32 throughout, the output is as close as before (-46.7 dB, the
highs -25.1 dB; the vendored code in bfloat16: -45.5 dB and -23.7 dB). On float32 (a processor, a Mac) the two agree to
rounding (``tests/contract/test_universr_fast.py``).

Imported by ``universr.load`` only, after the vendored package's dependencies are in place.
"""

from __future__ import annotations

from types import MethodType
from typing import Any

import torch
import torch.nn.functional as functional

from ..third_party.universr.inference import UniverSR
from ..third_party.universr.models.unet import GRN, ConvNeXtUNetCond, LayerNorm


def _grn(self: Any, x: torch.Tensor) -> torch.Tensor:
    """``gamma * (x * Nx) + beta + x`` as ``beta + x * (1 + gamma * Nx)``."""
    norm = torch.linalg.vector_norm(x, dim=(1, 2), keepdim=True, dtype=torch.float32)
    share = norm / (norm.mean(dim=-1, keepdim=True) + 1e-6)
    return torch.addcmul(self.beta.to(x.dtype), x, (1 + self.gamma * share).to(x.dtype))


def _layer_norm(self: Any, x: torch.Tensor) -> torch.Tensor:
    weight, bias = self.weight.to(x.dtype), self.bias.to(x.dtype)
    with torch.autocast(x.device.type, enabled=False):
        if self.data_format == "channels_last":
            return functional.layer_norm(x, self.normalized_shape, weight, bias, self.eps)
        last = functional.layer_norm(x.permute(0, 2, 3, 1), self.normalized_shape, weight, bias, self.eps)
        return last.permute(0, 3, 1, 2).contiguous()


def lighten(network: torch.nn.Module) -> None:
    """The two layers above in place of the vendored ones - on this network's layers only, not on the classes."""
    for layer in network.modules():
        if isinstance(layer, GRN):
            layer.forward = MethodType(_grn, layer)  # type: ignore[method-assign]
        elif isinstance(layer, LayerNorm):
            layer.forward = MethodType(_layer_norm, layer)  # type: ignore[method-assign]


class FastUniverSR(UniverSR):
    """The vendored wrapper with an inference loop that computes the condition once per chunk."""

    model: ConvNeXtUNetCond

    def __init__(self, *args: Any, **kwargs: Any) -> None:
        super().__init__(*args, **kwargs)
        lighten(self.model)

    def _first_layer(self, condition: torch.Tensor) -> torch.Tensor:
        """What the condition ``[1, D, T]`` adds in the network's first convolution (a 1x1 one, so linear in its
        channels: the noisy spectrum's two and the condition's)."""
        net = self.model
        high = net.freq_pos_enc()[net.total_freq_bins - net.hr_freq_bins :]
        gamma, beta = torch.chunk(net.film_generator(high), 2, dim=-1)
        shaped = condition.unsqueeze(2) * gamma.T[None, :, :, None] + beta.T[None, :, :, None]
        first: Any = net.init_conv[0]
        return functional.conv2d(shaped, first.weight[:, net.final_conv.out_channels :], first.bias)

    def _field(
        self, x: torch.Tensor, embedding: torch.Tensor, condition: torch.Tensor, frames: int
    ) -> torch.Tensor:
        """The network's vector field, with its condition part (``_first_layer``) already computed."""
        net = self.model
        first: Any = net.init_conv[0]
        x = net.init_conv[1](functional.conv2d(x, first.weight[:, : x.shape[1]]) + condition)
        skips = [x]
        for encoder in net.encoders:
            x = encoder(x, embedding)
            skips.append(x)
        x = net.midcoder(x, embedding)
        for decoder in net.decoders:
            skip = skips.pop()
            if x.shape != skip.shape:
                x = functional.interpolate(x, size=skip.shape[2:])
            x = decoder(x + skip, embedding)
        return net.final_conv(x + skips.pop())[..., :frames]

    def _inference(
        self,
        lr_audio: torch.Tensor,
        sr_khz: int,
        ode_method: str,
        ode_steps: int,
        guidance_scale: float | None,
        seed: int | None = None,
    ) -> torch.Tensor:
        if ode_method != "midpoint" or not guidance_scale or guidance_scale <= 0:
            return super()._inference(lr_audio, sr_khz, ode_method, ode_steps, guidance_scale, seed)
        net = self.model
        low_bins = net.sr_to_lr_bins[sr_khz]
        first_high = net.total_freq_bins - net.hr_freq_bins
        spectrum = self._preprocess(lr_audio)
        low, high = spectrum[:, :, :low_bins, :], spectrum[:, :, first_high:, :]
        generator = None if seed is None else torch.Generator(device=self._device).manual_seed(seed)
        state = self.path.sample_source(high, generator=generator)
        frames = state.shape[-1]

        padded, pad = net._pad_frames(low)
        rate = net.sr_embedder(torch.tensor([net.sr_to_idx[sr_khz]], device=state.device))
        known = net.conditioning_encoder(padded, net.freq_pos_enc()[:low_bins], rate)
        guided = self._first_layer(known)
        free = self._first_layer(net.uncond_emb.reshape(1, -1, 1).expand(1, net.cond_dim, frames + pad))
        rate_embedding = net.sr_projector(rate)

        def field(time: float, x: torch.Tensor) -> torch.Tensor:
            x = net._pad_frames(x)[0]
            embedding = net.time_embedder(torch.full((1,), time, device=x.device)) + rate_embedding
            with_condition = self._field(x, embedding, guided, frames)
            without = self._field(x, embedding, free, frames)
            return (1 - guidance_scale) * without + guidance_scale * with_condition

        step = 1.0 / ode_steps
        for index in range(ode_steps):
            time = index * step
            middle = state + field(time, state) * (step / 2)
            state = state + step * field(time + step / 2, middle)
        generated = state[:, :, max(0, low_bins - first_high) :, :]
        return self._postprocess(torch.cat([low, generated], dim=2))


__all__ = ["FastUniverSR", "lighten"]
