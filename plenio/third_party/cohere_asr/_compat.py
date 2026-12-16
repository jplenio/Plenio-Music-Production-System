"""Helpers of transformers 5.27.1 that older 5.x releases lack, copied unchanged (Apache-2.0).

Written by ``tools/vendor_cohere_asr.py``; do not edit.
"""

from __future__ import annotations

from transformers.audio_utils import AudioInput, make_list_of_audio
from transformers.core_model_loading import WeightRenaming



def make_audio_chat_template_content(audio_item) -> dict:
    """
    Build a chat-template content dict for a single audio item.

    Args:
        audio_item (`str` or array-like):
            A single audio item. Strings are treated as local paths or URLs; other values (numpy/torch arrays) are
            forwarded directly.

    Returns:
        `dict`: A chat-template content dict, e.g. `{"type": "audio", "path": ...}` for strings or
        `{"type": "audio", "audio": ...}` otherwise.
    """
    if isinstance(audio_item, str):
        return {"type": "audio", "path": audio_item}
    return {"type": "audio", "audio": audio_item}


def make_list_of_audio_chat_template(
    audio: list[AudioInput] | AudioInput | str | list[str],
) -> AudioInput:
    """
    Ensure that the output is a list of audio. Unlike `make_list_of_audio`, this function also accepts a URL string or
    local path, as accepted by chat templates.

    Args:
        audio (`Union[list[AudioInput], AudioInput]`):
            The input audio. Can be a URL string, local path, numpy/torch array,  or a list of these.
    Returns:
        list: A list of audio.
    """

    # Handle string inputs
    if isinstance(audio, str):
        return [audio]
    if isinstance(audio, (list, tuple)) and audio and all(isinstance(a, str) for a in audio):
        return list(audio)

    # Handle numpy/torch array inputs
    return make_list_of_audio(audio)


def prepare_prompt_input(
    inputs: str | list[str] | None,
    batch_size: int,
    input_name: str = "inputs",
) -> list[str | None]:
    """
    Normalize a string, list of strings, or ``None`` into a list of length ``batch_size``.

    Args:
        inputs (`str`, `list[str]`, or `None`):
            The input to normalize. A single string is broadcast to all batch items; a list must
            match ``batch_size`` exactly; ``None`` produces a list of ``None`` values.
        batch_size (`int`):
            Expected length of the output list.
        input_name (`str`, *optional*, defaults to `"inputs"`):
            Name used in error messages to identify the argument.

    Returns:
        `list[str | None]`: A list of length ``batch_size``.
    """
    if inputs is None:
        return [None] * batch_size
    if isinstance(inputs, str):
        return [inputs] * batch_size
    if isinstance(inputs, (list, tuple)):
        if len(inputs) != batch_size:
            raise ValueError(
                f"Received {len(inputs)} {input_name} for {batch_size} audio sample(s); counts must match."
            )
        return list(inputs)
    raise TypeError(f"`{input_name}` must be a string, a sequence of strings, or `None`.")


WEIGHT_NAMES = [
    WeightRenaming(r"encoder\.pre_encode\.conv\.", r"encoder.subsampler.layers."),
    WeightRenaming(r"encoder\.pre_encode\.out\.", r"encoder.subsampler.linear."),
    WeightRenaming(r"encoder\.final_norm\.", r"encoder.out_norm."),
    WeightRenaming(r"encoder\.(.+)\.self_attn\.linear_q", r"encoder.\1.self_attn.q_proj"),
    WeightRenaming(r"encoder\.(.+)\.self_attn\.linear_k", r"encoder.\1.self_attn.k_proj"),
    WeightRenaming(r"encoder\.(.+)\.self_attn\.linear_v", r"encoder.\1.self_attn.v_proj"),
    WeightRenaming(r"encoder\.(.+)\.self_attn\.linear_out", r"encoder.\1.self_attn.o_proj"),
    WeightRenaming(r"\.conv\.batch_norm", r".conv.norm"),
    WeightRenaming(r"transf_decoder\._decoder\.embedding\.token_embedding", r"decoder.embed_tokens"),
    WeightRenaming(r"transf_decoder\._decoder\.encoder_bridge", r"multi_modal_projector.linear"),
    WeightRenaming(r"transf_decoder\._decoder\.final_norm", r"decoder.norm"),
    WeightRenaming(r"transf_decoder\._decoder\.layers", r"decoder.layers"),
    WeightRenaming(r"decoder\.layers\.(\d+)\.self_norm", r"decoder.layers.\1.input_layernorm"),
    WeightRenaming(r"decoder\.layers\.(\d+)\.self_attention", r"decoder.layers.\1.self_attn"),
    WeightRenaming(r"decoder\.layers\.(\d+)\.cross_norm", r"decoder.layers.\1.post_attention_layernorm"),
    WeightRenaming(r"decoder\.layers\.(\d+)\.cross_attention", r"decoder.layers.\1.encoder_attn"),
    WeightRenaming(r"decoder\.layers\.(\d+)\.ffn_norm", r"decoder.layers.\1.final_layernorm"),
    WeightRenaming(r"decoder\.layers\.(\d+)\.ffn\.", r"decoder.layers.\1.mlp."),
    WeightRenaming(r"aux_ctc\.heads\.(\d+)\.net\.1\.", r"alignment_head.word_timestamp_head.\1."),
    WeightRenaming(r"aux_ctc\.boundary_head\.enc_proj\.", r"alignment_head.projector.encoder_projection."),
    WeightRenaming(r"aux_ctc\.boundary_head\.sub", r"alignment_head.projector.subframe_embeddings"),
    WeightRenaming(r"aux_ctc\.boundary_head\.mel_proj\.", r"alignment_head.projector.mel_projection."),
    WeightRenaming(
        r"aux_ctc\.boundary_head\.blocks\.(\d+)\.norm\.", r"alignment_head.word_boundary_head.blocks.\1.norm."
    ),
    WeightRenaming(
        r"aux_ctc\.boundary_head\.blocks\.(\d+)\.conv\.", r"alignment_head.word_boundary_head.blocks.\1.conv."
    ),
    WeightRenaming(
        r"aux_ctc\.boundary_head\.blocks\.(\d+)\.pw\.",
        r"alignment_head.word_boundary_head.blocks.\1.pointwise_conv.",
    ),
    WeightRenaming(r"aux_ctc\.boundary_head\.out\.", r"alignment_head.word_boundary_head.classifier."),
]
