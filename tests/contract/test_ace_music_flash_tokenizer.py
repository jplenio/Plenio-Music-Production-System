"""ACE Music v1 Flash: Plenio's mirrors of the host's prompt blocks, limits and sampling equal the host's own.

Needs a ComfyUI with ACE Music (newer than 0.48.2, ``PLENIO_COMFYUI_ROOT``); skipped on older hosts. The token
counts also need ``PLENIO_MODELS_DIR`` with ``checkpoints/ace_music_v1_flash_int8_convrot.safetensors`` (only
the two tokenizer tensors are read; the model is not loaded).
"""

from __future__ import annotations

import inspect
import os
from pathlib import Path
from types import SimpleNamespace

import pytest

pytestmark = pytest.mark.comfy
MODELS = os.environ.get("PLENIO_MODELS_DIR", "").strip()
CHECKPOINT = "ace_music_v1_flash_int8_convrot.safetensors"
CAPTION = "  Warm indie pop with acoustic guitar and a clear female vocal, 96 BPM  "
LYRICS = "[Verse]\n  Lanterns on the water  \nÜber Brücken, über Zeit\n\n[Chorus]\nhold the evening\n"


@pytest.fixture(scope="module")
def native(comfy_path: Path) -> object:
    try:
        import comfy.text_encoders.ace_music_flash as module
    except ImportError:
        pytest.skip("this ComfyUI has no ACE Music v1 Flash (newer than 0.48.2)")
    return module


@pytest.fixture(scope="module")
def native_tokenizer(native: object) -> object:
    path = Path(MODELS) / "checkpoints" / CHECKPOINT
    if not MODELS or not path.exists():
        pytest.skip(f"set PLENIO_MODELS_DIR to a models folder containing checkpoints/{CHECKPOINT}")
    from safetensors import safe_open

    data = {}
    with safe_open(str(path), framework="pt") as handle:
        for key in handle.keys():
            for name in ("ace_lm_tokenizer_json", "ace_dit_tokenizer_json"):
                if key.endswith(name):
                    data[name] = handle.get_tensor(key)
    assert len(data) == 2, "the checkpoint carries no ACE tokenizers"
    return native.AceMusicFlashTokenizer(tokenizer_data=data)  # type: ignore[attr-defined]


def test_the_limits_and_the_sampling_are_the_hosts(native: object) -> None:
    from plenio.core.engines import ace_music_flash as ace

    source = inspect.getsource(native)  # type: ignore[arg-type]
    assert f"[:{ace.USER_BLOCK_CHARS}]" in source
    assert f"prompt, {ace.PROMPT_TOKENS})" in source and f"lyric, {ace.LYRIC_TOKENS})" in source
    for stage, values in ace.SAMPLING_DEFAULTS.items():
        host = native.SAMPLING_DEFAULTS[stage]  # type: ignore[attr-defined]
        assert {field: getattr(host, field) for field in host._fields} == values, stage
    assert ace.FRAMES_PER_SECOND == native.FRAMES_PER_SECOND  # type: ignore[attr-defined]


def test_the_nodes_ranges_are_the_hosts(comfy_path: Path) -> None:
    import comfy_extras.nodes_ace as nodes

    from plenio.core.engines import ace_music_flash as ace

    schema = nodes.TextEncodeAceMusicFlash.define_schema()
    duration = next(i for i in schema.inputs if i.id == "duration")
    assert (duration.min, duration.max, duration.step) == (
        ace.MIN_SECONDS,
        ace.MAX_SECONDS,
        ace.DURATION_STEP,
    )


def test_the_user_block_is_the_hosts(native_tokenizer: object) -> None:
    from plenio.core.engines import ace_music_flash as ace

    tokens = native_tokenizer.tokenize_with_weights(CAPTION, lyrics=LYRICS)  # type: ignore[attr-defined]
    assert ace.user_block(CAPTION, LYRICS) in tokens["chat"]
    instrumental = native_tokenizer.tokenize_with_weights(CAPTION, lyrics="[Intro]\n[Solo]")  # type: ignore[attr-defined]
    assert ace.user_block(CAPTION, "[Intro]\n[Solo]") in instrumental["chat"]


def test_exact_counts_and_detection(native_tokenizer: object) -> None:
    from plenio.comfy.host import detect_engine
    from plenio.core.engines import ace_music_flash as ace

    engine = detect_engine(SimpleNamespace(tokenizer=native_tokenizer, cond_stage_model=None))
    assert engine.engine_id == "ace_music_flash" and engine.tokenizer is not None
    assert engine.model["lm_tokenizer_sha256"] and engine.model["dit_tokenizer_sha256"]
    block = ace.lyric_block(LYRICS)
    native_ids = native_tokenizer.dit.encode(block, add_special_tokens=False).ids  # type: ignore[attr-defined]
    assert engine.tokenizer.prompt_tokens(block) == len(native_ids)
    # the estimate used without the tokenizer stays at or above the real count for this text
    assert ace.budget(None, CAPTION, LYRICS).lyric_tokens >= len(native_ids)
