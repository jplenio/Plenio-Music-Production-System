"""On a transformers whose configurations are no dataclasses yet, the vendored Cohere Transcribe 2 and Qwen3-ASR
cannot be defined (``@strict`` refuses them): the worker says which package is too old, as a dependency error, so
the host hands the song to the next engine (GitHub issue #48: "Class 'Qwen3ASREncoderConfig' must be a dataclass
before applying @strict" stopped Transcribe Lyrics instead)."""

from __future__ import annotations

from typing import Any

import pytest
import transformers.configuration_utils

from plenio.core.errors import PlenioDependencyError
from plenio.workers import asr


class _OldConfig:  # transformers' PreTrainedConfig before it was a dataclass
    pass


@pytest.mark.parametrize(
    ("engine", "name"), [(asr._cohere, "Cohere Transcribe 2"), (asr._qwen3, "Qwen3-ASR")]
)
def test_an_older_transformers_is_a_dependency_error(
    monkeypatch: pytest.MonkeyPatch, engine: Any, name: str
) -> None:
    monkeypatch.setattr(transformers.configuration_utils, "PreTrainedConfig", _OldConfig)
    with pytest.raises(PlenioDependencyError) as caught:
        engine(object())
    assert name in str(caught.value)
    assert "transformers" in str(caught.value)
