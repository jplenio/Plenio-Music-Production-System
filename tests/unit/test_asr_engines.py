"""The lyrics ASR engines (owner's decision 2026-12-16): Cohere Transcribe 2 by default, Qwen3-ASR with
Qwen3-ForcedAligner and then faster-whisper as its fallbacks; the worker's pieces, lines and word confidences; the
subtitle timing per engine; the vendored inference code as recorded."""

from __future__ import annotations

import hashlib
import re
from pathlib import Path
from types import SimpleNamespace
from typing import Any

import numpy as np
import pytest

from plenio.core import subtitles
from plenio.core.alignment import AsrWord
from plenio.core.asr import (
    ALIGNER_LANGUAGES,
    COHERE,
    COHERE_LANGUAGES,
    DEFAULT_ENGINE,
    ENGINES,
    QWEN3,
    QWEN3_LANGUAGES,
    WHISPER,
    AsrResult,
    AsrSettings,
    engine_for,
    fallback_note,
    takes,
)
from plenio.core.errors import PlenioAssetError
from plenio.workers import asr as worker

ROOT = Path(__file__).resolve().parents[2]


def test_cohere_is_the_default_then_qwen3_then_whisper() -> None:
    assert list(ENGINES) == [COHERE, QWEN3, WHISPER] and DEFAULT_ENGINE == COHERE
    cohere, qwen3, whisper = (engine_for(label) for label in ENGINES)
    assert (cohere.fallback, qwen3.fallback, whisper.fallback) == (QWEN3, WHISPER, "")
    assert not cohere.aligner_asset_id and qwen3.aligner_asset_id == "qwen3-forcedaligner-0.6b-hf"
    for language in ("en", "de", "es", "ja", "nl", ""):
        assert takes(cohere, language)
    for language in ("zh", "ru", "sv", "hi"):  # Chinese: Qwen3 hears it better sung
        assert not takes(cohere, language)
    assert takes(qwen3, "zh") and takes(qwen3, "ru") and not takes(qwen3, "sv")
    assert takes(whisper, "sv")
    assert ALIGNER_LANGUAGES <= set(QWEN3_LANGUAGES.values())


def test_the_assets_are_pinned_with_the_weights_hashes() -> None:
    from plenio.core.assets import load_catalogue

    assets = load_catalogue(ROOT / "resources" / "assets.toml")
    for asset_id in (
        "cohere-transcribe-2.0",
        "qwen3-asr-1.7b-hf",
        "qwen3-forcedaligner-0.6b-hf",
        "faster-whisper-large-v3",
    ):
        asset = assets[asset_id]
        weights = [f for f in asset.files if f.path.endswith((".safetensors", ".bin"))]
        assert weights and all(f.sha256 for f in weights), asset_id
        assert asset.role, asset_id  # the System Check says what it is for
    for engine in ENGINES.values():
        assert engine.asset_id in assets and (
            not engine.aligner_asset_id or engine.aligner_asset_id in assets
        )


# --- the host's fallback -------------------------------------------------------------------------------


def result(engine: str, language: str, timed: bool | None = True) -> AsrResult:
    settings: dict[str, Any] = {} if timed is None else {"timed": timed}
    return AsrResult(engine, "model", language, 0.0, (), (), settings=settings)


@pytest.fixture
def sung() -> dict[str, str]:
    """The language the fake song is sung in, as the engines detect it (``""``: none is clear to Cohere)."""
    return {"cohere": "en", "qwen3": "en"}


@pytest.fixture
def calls(monkeypatch: pytest.MonkeyPatch, sung: dict[str, str]) -> list[AsrSettings]:
    from plenio.comfy import lyrics_asr

    seen: list[AsrSettings] = []

    def cohere(s: AsrSettings) -> AsrResult:
        language = s.language or sung["cohere"]
        return result("cohere-transcribe-2", language, timed=language in COHERE_LANGUAGES)

    def qwen3(s: AsrSettings) -> AsrResult:
        language = s.language or sung["qwen3"]
        return result("qwen3-asr-1.7b", language, timed=language in ALIGNER_LANGUAGES)

    answers = {
        COHERE: cohere,
        QWEN3: qwen3,
        WHISPER: lambda s: result("faster-whisper-large-v3", s.language, timed=None),
    }

    def fake(audio: Any, settings: AsrSettings, source: str, progress: Any) -> AsrResult:
        seen.append(settings)
        return answers[settings.engine](settings)

    monkeypatch.setattr(lyrics_asr, "_run", fake)
    return seen


def hear(language: str = "", engine: str = DEFAULT_ENGINE) -> AsrResult:
    from plenio.comfy.lyrics_asr import run_asr

    return run_asr(None, AsrSettings(engine=engine, language=language), "sha", SimpleNamespace())


def test_a_language_cohere_knows_is_heard_by_cohere_only(calls: list[AsrSettings]) -> None:
    for language in ("de", ""):  # given, and detected (English)
        calls.clear()
        heard = hear(language)
        assert [s.engine for s in calls] == [COHERE] and heard.engine == "cohere-transcribe-2"
        assert "engine_note" not in heard.settings


def test_chinese_goes_to_qwen3(calls: list[AsrSettings], sung: dict[str, str]) -> None:
    heard = hear("zh")  # given: at once
    assert [s.engine for s in calls] == [QWEN3] and heard.engine == "qwen3-asr-1.7b"
    assert "hears Chinese singing less well" in heard.settings["engine_note"]
    calls.clear()
    sung["cohere"] = "zh"  # detected: after Cohere heard it
    heard = hear()
    assert [(s.engine, s.language) for s in calls] == [(COHERE, ""), (QWEN3, "zh")]
    assert heard.engine == "qwen3-asr-1.7b"


def test_a_given_language_only_whisper_times_goes_there_at_once(calls: list[AsrSettings]) -> None:
    heard = hear("sv")
    assert [s.engine for s in calls] == [WHISPER] and heard.engine == "faster-whisper-large-v3"
    note = heard.settings["engine_note"]
    assert "Cohere Transcribe 2 does not know 'sv'" in note
    assert "Qwen3-ASR 1.7B cannot time 'sv'" in note and note.index("Cohere") < note.index("cannot time")


def test_a_song_whose_language_cohere_cannot_tell_is_detected_by_qwen3(
    calls: list[AsrSettings], sung: dict[str, str]
) -> None:
    sung.update(cohere="", qwen3="hi")
    heard = hear()
    assert [(s.engine, s.language) for s in calls] == [(COHERE, ""), (QWEN3, ""), (WHISPER, "hi")]
    assert "could not tell the language" in heard.settings["engine_note"]
    assert "cannot time 'hi'" in heard.settings["engine_note"]


def test_a_workflow_saved_with_qwen3_or_whisper_keeps_it(calls: list[AsrSettings]) -> None:
    assert hear("de", QWEN3).engine == "qwen3-asr-1.7b" and hear("de", WHISPER).engine.startswith("faster")
    assert [s.engine for s in calls] == [QWEN3, WHISPER]
    calls.clear()
    assert "cannot time 'nl'" in hear("nl", QWEN3).settings["engine_note"]
    assert [s.engine for s in calls] == [WHISPER]


def test_without_coheres_model_the_fallback_on_the_computer_hears_the_song(
    monkeypatch: pytest.MonkeyPatch,
) -> None:
    """Offline after an update from 2.5.0: Qwen3's files are here, Cohere's are not."""
    from plenio.comfy import lyrics_asr

    asked: list[str] = []
    here: set[str] = {QWEN3}

    def fake(audio: Any, settings: AsrSettings, source: str, progress: Any) -> AsrResult:
        asked.append(settings.engine)
        if settings.engine not in here:
            raise PlenioAssetError("The model is not on this computer.", hint="Place the files.")
        return result("qwen3-asr-1.7b", "en")

    monkeypatch.setattr(lyrics_asr, "_run", fake)
    monkeypatch.setattr(lyrics_asr, "installed", lambda engine: engine.label in here)
    heard = hear("en")
    assert asked == [COHERE, QWEN3] and heard.engine == "qwen3-asr-1.7b"
    assert "not on this computer" in heard.settings["engine_note"] and QWEN3 in heard.settings["engine_note"]
    here.clear()
    with pytest.raises(PlenioAssetError, match="not on this computer"):  # nothing here: what to place
        hear("en")


def test_the_notes_name_the_languages_an_engine_knows() -> None:
    assert "it knows ar, de, el, en" in fallback_note(engine_for(COHERE), "ru")
    assert "its aligner knows de, en" in fallback_note(engine_for(QWEN3), "nl")


def test_the_cache_key_names_both_qwen3_models(monkeypatch: pytest.MonkeyPatch) -> None:
    from plenio.comfy import lyrics_asr

    pinned = lyrics_asr.revision(engine_for(QWEN3))
    assert re.fullmatch(r"[0-9a-f]{40}\+[0-9a-f]{40}", pinned)
    for label in (COHERE, WHISPER):
        assert re.fullmatch(r"[0-9a-f]{40}", lyrics_asr.revision(engine_for(label)))


# --- the worker's helpers ------------------------------------------------------------------------------


def test_long_spans_are_cut_at_their_quietest_moment() -> None:
    rate = worker.RATE
    audio = np.random.default_rng(1).standard_normal(rate * 600).astype("float32") * 0.1
    quiet = int((worker.PIECE_S - 4.0) * rate)
    audio[quiet : quiet + rate // 10] = 0.0  # 100 ms of silence four seconds before the four-minute mark
    pieces = worker.pieces(audio, [])
    assert all(end - start <= worker.PIECE_S + 1e-6 for start, end in pieces)
    assert pieces[0] == (0.0, pytest.approx(worker.PIECE_S - 4.0, abs=0.11))
    assert pieces[-1][1] == pytest.approx(600.0)
    # regions are kept, a region shorter than half a second is dropped
    assert worker.pieces(audio, [(10.0, 20.0), (30.0, 30.2)]) == [(10.0, 20.0)]


def test_a_song_is_heard_in_short_pieces_with_a_little_of_their_neighbours() -> None:
    """Owner's report 2026-10-23: over a whole song the aligner loses its place - 20-second pieces, each heard
    with OVERLAP_S of its neighbours inside its span."""
    rate = worker.RATE
    audio = np.random.default_rng(2).standard_normal(rate * 70).astype("float32") * 0.1
    heard = worker.heard_pieces(audio, [])
    assert [round(end - start) <= worker.PIECE_S for start, end, _lo, _hi in heard] == [True] * len(heard)
    assert heard[0][2] == 0.0 and heard[0][3] == pytest.approx(heard[0][1] + worker.OVERLAP_S)
    assert heard[1][2] == pytest.approx(heard[1][0] - worker.OVERLAP_S) and heard[-1][3] == pytest.approx(
        70.0
    )
    # a region is heard inside its own bounds
    assert worker.heard_pieces(audio, [(10.0, 15.0)]) == [(10.0, 15.0, 10.0, 15.0)]


def test_cohere_hears_longer_pieces_within_what_it_takes_at_once() -> None:
    rate = worker.RATE
    audio = np.random.default_rng(3).standard_normal(rate * 100).astype("float32") * 0.1
    heard = worker.heard_pieces(audio, [], worker.COHERE_PIECE_S)
    assert len(heard) < len(worker.heard_pieces(audio, []))
    assert max(hi - lo for _start, _end, lo, hi in heard) <= worker.COHERE_PIECE_S + 2 * worker.OVERLAP_S
    assert worker.COHERE_PIECE_S + 2 * worker.OVERLAP_S < 35.0  # the model's longest clip


def test_a_word_heard_by_both_pieces_at_a_cut_is_kept_once() -> None:
    owns = [(0.0, 20.0), (20.0, 40.0)]
    # both heard "dancing" near the cut, and time it on opposite sides: kept once, by the mean of the two
    # (each alone: the left piece's middle 20.0 is the right one's, the right piece's 19.6 the left one's)
    left = [(18.0, 18.5, "you"), (18.6, 19.0, "can"), (19.6, 20.4, "dancing")]
    right = [(18.6, 19.0, "can"), (19.4, 19.8, "Dancing"), (20.7, 21.5, "queen")]
    keep = worker.owned_words(owns, [left, right])
    assert keep == [[True, True, True], [False, False, True]]
    kept = [
        w
        for words, flags in zip([left, right], keep, strict=True)
        for w, k in zip(words, flags, strict=True)
        if k
    ]
    assert [w[2] for w in kept] == ["you", "can", "dancing", "queen"]
    # a word only one piece heard keeps the side its middle is on; a piece of another span shares nothing
    assert worker.owned_words([(0.0, 20.0), (30.0, 40.0)], [[(19.9, 20.4, "late")], [(29.0, 30.5, "x")]]) == [
        [False],
        [False],
    ]
    assert worker.owned_words([(0.0, 20.0)], [[(19.5, 20.5, "end")]]) == [[True]]


def test_a_sentence_cut_by_a_piece_keeps_the_words_it_kept() -> None:
    assert (
        worker._kept_text("Friday night and the lights are low.", ["and", "the", "lights"])
        == "and the lights"
    )
    assert worker._kept_text("窗台那盆绿萝", ["那", "盆"]) == "那盆"


def test_sentences_follow_the_transcripts_punctuation() -> None:
    transcript = "I held the receiver up to my ear. Static on the hollow, empty chair! And then?"
    words = ["I", "held", "the", "receiver", "up", "to", "my", "ear", "Static", "on", "the", "hollow", "empty", "chair",
             "And", "then"]  # fmt: skip
    assert worker._sentences(transcript, words) == [0] * 8 + [1] * 6 + [2] * 2
    assert worker._sentence_texts(transcript) == [
        "I held the receiver up to my ear.",
        "Static on the hollow, empty chair!",
        "And then?",
    ]


def test_a_comma_ends_a_line_once_it_has_enough_words() -> None:
    """Cohere writes several sung lines as one sentence."""
    transcript = "Oh, the lantern swings above the door, and the 1,000 moths don't mind, no."
    assert worker._sentence_texts(transcript) == [transcript]
    assert worker._sentence_texts(transcript, 5) == [
        "Oh, the lantern swings above the door,",
        "and the 1,000 moths don't mind,",
        "no.",
    ]
    words = "Oh the lantern swings above the door and the 1,000 moths don't mind no".split()
    assert worker._sentences(transcript, words, 5) == [0] * 7 + [1] * 6 + [2]
    assert worker._sentence_texts("灯りが揺れる、扉の上で。", 5) == ["灯りが揺れる、", "扉の上で。"]


def test_timed_words_keep_their_punctuation_and_their_tokens_confidence() -> None:
    text = "Hold on, hold tight."
    heard = {
        "start": 10.0,
        "text": text,
        "raw": text,
        "spans": [(0, 0, 4), (1, 4, 7), (2, 7, 8), (3, 8, 13), (4, 13, 19), (5, 19, 20)],
        "probs": [0.9, 0.8, 0.1, 0.7, 0.6, 0.1],
    }
    items = [(0.5, 0.9, "Hold"), (0.9, 1.4, "on,"), (2.0, 2.4, "hold"), (2.4, 3.0, "tight.")]
    words = worker._timed_words(heard, items)
    assert [w["word"] for w in words] == ["Hold", "on,", "hold", "tight."]
    assert [w["start"] for w in words] == [10.5, 10.9, 12.0, 12.4]
    assert [w["p"] for w in words] == pytest.approx([0.9, 0.8, 0.7, 0.6])  # a mark's token says nothing


def piece(start: float, own: tuple[float, float], text: str) -> dict[str, Any]:
    return {"start": start, "own": own, "text": text}


def timed_words(*rows: tuple[float, str, int]) -> list[dict[str, Any]]:
    return [{"start": a, "end": a + 0.3, "word": w, "p": 0.9, "sentence": s} for a, w, s in rows]


def test_a_line_both_pieces_heard_going_on_over_their_cut_stays_one() -> None:
    heard = [
        piece(0.0, (0.0, 30.0), "Slow river. Carry me home to"),
        piece(28.5, (30.0, 60.0), "me home to the sea. Goodnight."),
    ]
    timed = [
        timed_words((1.0, "Slow", 0), (1.5, "river.", 0), (28.2, "Carry", 1), (29.0, "me", 1), (29.6, "home", 1),
                    (30.6, "to", 1)),
        timed_words((29.0, "me", 0), (29.6, "home", 0), (30.6, "to", 0), (31.0, "the", 0), (31.4, "sea.", 0),
                    (34.0, "Goodnight.", 1)),
    ]  # fmt: skip
    segments, joined = worker._joined(heard, timed)
    assert " ".join(w["word"] for w in joined) == "Slow river. Carry me home to the sea. Goodnight."
    assert [w["segment"] for w in joined] == [0, 0, 1, 1, 1, 1, 1, 1, 2]
    assert [s["text"] for s in segments] == ["Slow river.", "Carry me home to the sea.", "Goodnight."]
    assert segments[1]["start"] == 28.2 and segments[1]["end"] == pytest.approx(31.7)


def test_a_line_that_ends_or_begins_at_the_cut_is_its_own() -> None:
    heard = [piece(0.0, (0.0, 30.0), "Slow river. Carry me"), piece(28.5, (30.0, 60.0), "Carry me. Oh home.")]
    timed = [
        timed_words((1.0, "Slow", 0), (1.5, "river.", 0), (28.9, "Carry", 1), (29.4, "me", 1)),
        timed_words((28.9, "Carry", 0), (29.4, "me.", 0), (30.1, "Oh", 1), (30.6, "home.", 1)),
    ]
    segments, joined = worker._joined(heard, timed)
    assert [w["segment"] for w in joined] == [0, 0, 1, 1, 2, 2]
    assert [s["text"] for s in segments] == ["Slow river.", "Carry me", "Oh home."]
    assert worker._one_line(["窓を", "開けて。"]) == "窓を開けて。"


def test_a_words_confidence_is_the_geometric_mean_of_its_tokens() -> None:
    raw = "language English<asr_text>so far away"
    transcript = "so far away"
    offset = raw.index(transcript)
    spans = [(0, 0, offset), (1, offset, offset + 3), (2, offset + 3, offset + 7), (3, offset + 7, offset + 9),
             (4, offset + 9, offset + 12)]  # fmt: skip
    probs = [0.99, 0.9, 0.8, 0.5, 0.2]
    p = worker._word_probabilities(transcript, raw, spans, probs, ["so", "far", "away"])
    assert p[0] == pytest.approx(0.9) and p[1] == pytest.approx(0.8)
    assert p[2] == pytest.approx(np.sqrt(0.5 * 0.2))


# --- subtitles ---------------------------------------------------------------------------------------


def test_aligned_times_are_used_as_they_are_and_whispers_are_corrected() -> None:
    assert subtitles.timing_for("faster-whisper-large-v3") is subtitles.WHISPER
    assert subtitles.timing_for("qwen3-asr-1.7b") is subtitles.ALIGNED
    assert subtitles.timing_for("cohere-transcribe-2") is subtitles.ALIGNED
    heard = [
        AsrWord(1.0 + 0.4 * k, 1.3 + 0.4 * k, w, 0.9, 0) for k, w in enumerate("hold on to the light".split())
    ]
    aligned = subtitles.time_heard(heard, duration=10.0, timing=subtitles.ALIGNED)
    whisper = subtitles.time_heard(heard, duration=10.0, timing=subtitles.WHISPER)
    assert aligned.lines[0].start == pytest.approx(1.0)
    assert whisper.lines[0].start == pytest.approx(1.0 + subtitles.LEAD_S)


# --- the vendored inference code ------------------------------------------------------------------------


@pytest.mark.parametrize(
    ("model", "files"),
    [
        (
            "qwen3_asr",
            {
                "configuration_qwen3_asr.py",
                "feature_extraction_qwen3_asr.py",
                "modeling_qwen3_asr.py",
                "processing_qwen3_asr.py",
            },
        ),
        (
            "cohere_asr",
            {
                "configuration_cohere_asr_v2.py",
                "feature_extraction_cohere_asr.py",
                "modeling_cohere_asr_v2.py",
                "processing_cohere_asr_v2.py",
            },
        ),
    ],
)
def test_the_vendored_files_are_the_recorded_ones(model: str, files: set[str]) -> None:
    folder = ROOT / "plenio" / "third_party" / model
    notice = (folder / "NOTICE.md").read_text(encoding="utf-8")
    rows = re.findall(r"^\| `([^`]+)` \| .* \| `([0-9a-f]{64})` \|$", notice, flags=re.M)
    assert {name for name, _ in rows} >= {*files, "_compat.py", "LICENSE"}
    for name, digest in rows:
        assert hashlib.sha256((folder / name).read_bytes()).hexdigest() == digest, (
            f"{name} differs from NOTICE.md - re-run tools/vendor_{model}.py instead of editing it"
        )
