"""Cohere Transcribe 2 on the host's transformers (vendored from transformers 5.27, see NOTICE.md).

Plenio's glue, not upstream code. Import it only in the ASR worker process: ``register()`` adds the model to
transformers' auto classes of the process that calls it, and the modules import torch and transformers.
"""

from __future__ import annotations

import json
from pathlib import Path
from typing import Any

PROMPT = ("<|startofcontext|>", "<|startoftranscript|>", "<|pnc|>", "<|verbatim|>")
"""The decoder's prompt after the word-start marker (the checkpoint's chat template): with punctuation, word for
word. The language token follows; ``<|unklang|>`` lets the model find the language."""
_registered = False


def register() -> None:
    """Make transformers resolve the vendored configuration, models and weight names (once per process)."""
    global _registered
    if _registered:
        return
    from transformers import AutoConfig, AutoModel
    from transformers.conversion_mapping import register_checkpoint_conversion_mapping

    from ._compat import WEIGHT_NAMES
    from .configuration_cohere_asr_v2 import CohereAsrV2Config, CohereAsrV2EncoderConfig
    from .modeling_cohere_asr_v2 import CohereAsrV2Encoder

    AutoConfig.register("cohere_asr_v2_encoder", CohereAsrV2EncoderConfig, exist_ok=True)
    AutoConfig.register("cohere_asr_v2", CohereAsrV2Config, exist_ok=True)
    AutoModel.register(CohereAsrV2EncoderConfig, CohereAsrV2Encoder, exist_ok=True)
    register_checkpoint_conversion_mapping("cohere_asr_v2", WEIGHT_NAMES, overwrite=True)
    _registered = True


def model() -> Any:
    """The ASR model class, after ``register()``."""
    register()
    from .modeling_cohere_asr_v2 import CohereAsrV2ForConditionalGeneration

    return CohereAsrV2ForConditionalGeneration


def processor(folder: Path) -> Any:
    """The checkpoint's processor, built from its parts (the feature extractor, the tokenizer, and the tokenizer of
    the head that times the words)."""
    from transformers import PreTrainedTokenizerFast

    from .feature_extraction_cohere_asr import CohereAsrFeatureExtractor
    from .processing_cohere_asr_v2 import CohereAsrV2Processor

    def read(name: str) -> dict[str, Any]:
        return dict(json.loads((folder / name).read_text(encoding="utf-8")))

    settings, names = read("processor_config.json"), read("tokenizer_config.json")
    extractor = {k: v for k, v in settings["feature_extractor"].items() if k != "feature_extractor_type"}
    tokenizer = PreTrainedTokenizerFast(
        tokenizer_file=str(folder / "tokenizer.json"),
        extra_special_tokens=names.get("extra_special_tokens", []),
        **{k: names[k] for k in ("bos_token", "eos_token", "pad_token", "unk_token") if k in names},
    )
    labels = PreTrainedTokenizerFast(
        tokenizer_file=str(folder / "alignment_tokenizer" / "tokenizer.json"),
        unk_token="<unk>",
        split_special_tokens=True,
    )
    return CohereAsrV2Processor(
        CohereAsrFeatureExtractor(**extractor),
        tokenizer,
        labels,
        subsampling_factor=settings["subsampling_factor"],
        word_boundary_window_frames=settings["word_boundary_window_frames"],
        word_boundary_penalty=settings["word_boundary_penalty"],
        word_boundary_min_duration_frames=settings["word_boundary_min_duration_frames"],
    )


def request(processor: Any, audio: Any, language: str) -> dict[str, Any]:
    """The model's inputs for one piece of at most 35 seconds (16 kHz mono); ``language`` empty: it finds it."""
    import torch

    features = processor.feature_extractor(
        audio, sampling_rate=16000, return_tensors="pt", return_attention_mask=True
    )
    prompt = [processor.word_start_token, *PROMPT, f"<|{language or 'unklang'}|>"]
    return {
        "input_features": features["input_features"],
        "attention_mask": features["attention_mask"],
        "decoder_input_ids": torch.tensor([processor.tokenizer.convert_tokens_to_ids(prompt)]),
    }


__all__ = ["model", "processor", "register", "request"]
