"""The notation of a song follows the music (owner's reports 2026-10-16: it ran a bar behind; 2026-10-23: it
raced through an instrumental part and waited at the lyrics): the player finds where the score sits in the
recording from their pitch classes, and the score's path through it."""

from __future__ import annotations

import json
import math
import threading
import urllib.request
from collections.abc import Callable
from fractions import Fraction
from pathlib import Path

import pytest

from plenio.player import align, hearing
from plenio.player.align import estimate, score_to_audio
from plenio.player.library import Library, song_detail
from plenio.player.scoremap import cached_map, score_map
from plenio.player.server import State, serve

av = pytest.importorskip("av")
np = pytest.importorskip("numpy")

# sixteen bars of native two-voice ABC: a chord a bar (arpeggiated below) that does not come round again
# soon, a melody over it
ARPEGGIOS = ["C,4E,4G,4C4", "A,,4C,4E,4A,4", "F,,4A,,4C,4F,4", "G,,4B,,4D,4G,4"]
ARPEGGIOS += ["E,,4G,,4B,,4E,4", "D,4F,4A,4D4", "B,,,4D,4F,4B,4", "C,4E,4A,4C4"]
MELODY = ["c4e4g4e4", "a4c'4e'4c'4", "f4a4c'4a4", "g4b4d'4b4", "e4g4b4g4", "d4f4a4f4", "B4d4f4d4", "c4e4a4e4"]


def score_text() -> str:
    head = (
        "X:1\nT:\nM:4/4\nL:1/16\nQ:1/4=100\n"
        'V: Vocal clef=treble name="Vocal Melody" snm="Vocal"\n'
        'V: Ins clef=treble name="Ins Melody" snm="Inst."\nK:C\n'
    )
    blocks = []
    for k in range(4):
        bars = [(k * 4 + j) % 8 for j in range(4)]
        blocks.append("V: Vocal\n" + "|".join(MELODY[b] for b in bars) + "|\n")
        blocks.append("V: Ins\n" + "|".join(ARPEGGIOS[b] for b in bars) + "|\n")
    return head + "".join(blocks)


def render(
    path: Path,
    shift: float | Callable[[float], float],
    left_out: tuple[float, float] | None = None,
    text: str = "",
) -> None:
    """The score played by sine voices, ``shift`` seconds late (or at ``shift`` of a note's score time), into a FLAC
    - without the notes in the score seconds ``left_out`` (a take that leaves out part of its plan)."""
    from plenio.core.score import canonical

    score = canonical.from_abc(text or score_text())
    rate = 22050
    played = shift if callable(shift) else (lambda s: s + shift)
    length = played(score.seconds(score.total)) + 2
    out = np.zeros(int(rate * length), dtype=np.float32)
    for note in [*score.vocal, *score.ins]:
        start = played(score.seconds(note.onset))
        if left_out is not None:
            if left_out[0] <= score.seconds(note.onset) < left_out[1]:
                continue
            if score.seconds(note.onset) >= left_out[1]:
                start -= left_out[1] - left_out[0]
        seconds = score.seconds(note.duration)
        t = np.arange(int(rate * seconds)) / rate
        freq = 440 * 2 ** ((note.pitch - 69) / 12)
        tone = sum(np.sin(2 * np.pi * freq * k * t) / k for k in (1, 2, 3)) * np.exp(-t * 1.5) * 0.08
        a = int(start * rate)
        out[a : a + len(tone)] += tone[: len(out) - a].astype(np.float32)
    with av.open(str(path), "w") as container:
        stream = container.add_stream("flac", rate=rate)
        stream.layout = "mono"
        frame = av.AudioFrame.from_ndarray(out[None, :], format="flt", layout="mono")
        frame.sample_rate = rate
        frame.pts = 0
        frame.time_base = Fraction(1, rate)
        for packet in [*stream.encode(frame), *stream.encode(None)]:
            container.mux(packet)


def test_the_score_is_found_in_its_recording(tmp_path: Path) -> None:
    render(tmp_path / "late.flac", 1.4)
    found = estimate(tmp_path / "late.flac", score_text())
    assert found is not None
    assert found["warp"][1] == pytest.approx(1.4, abs=0.15)
    assert len(found["anchors"]) >= 2
    for audio, score in found["anchors"]:
        assert audio - score == pytest.approx(1.4, abs=0.2)
    render(tmp_path / "early.flac", 0.0)
    assert estimate(tmp_path / "early.flac", score_text())["warp"][1] == pytest.approx(0.0, abs=0.15)


def test_no_estimate_where_score_and_recording_have_nothing_in_common(tmp_path: Path) -> None:
    rate = 22050
    noise = (np.random.default_rng(1).standard_normal(rate * 40) * 0.05).astype(np.float32)
    with av.open(str(tmp_path / "noise.flac"), "w") as container:
        stream = container.add_stream("flac", rate=rate)
        stream.layout = "mono"
        frame = av.AudioFrame.from_ndarray(noise[None, :], format="flt", layout="mono")
        frame.sample_rate = rate
        frame.pts = 0
        frame.time_base = Fraction(1, rate)
        for packet in [*stream.encode(frame), *stream.encode(None)]:
            container.mux(packet)
    assert estimate(tmp_path / "noise.flac", score_text()) is None
    assert estimate(tmp_path / "missing.flac", score_text()) is None
    assert score_map(tmp_path / "noise.flac", score_text()) is None
    assert score_map(tmp_path / "missing.flac", score_text()) is None


def test_a_song_without_measured_times_gets_its_notation_placed_and_kept(tmp_path: Path) -> None:
    folder = tmp_path / "output"
    folder.mkdir()
    render(folder / "Old.flac", 2.0)
    record = {
        "schema": "plenio.release/1",
        "title": "Old",
        "files": [{"name": "Old.flac", "format": "flac"}],
        "documents": {"score": {"text": score_text()}},
    }
    (folder / "Old.plenio.json").write_text(json.dumps(record), encoding="utf-8")
    library = Library([folder])
    library.scan(force=True)
    song = library.song(library.songs()[0]["id"])
    assert song is not None
    assert "estimated" not in song_detail(song)["notation"]  # without a cache: as before
    detail = song_detail(song, cache=tmp_path / "cache")
    assert detail["notation"]["estimated"] is True
    assert detail["notation"]["warp"][1] == pytest.approx(2.0, abs=0.15)
    assert list((tmp_path / "cache" / "align").glob("*.json"))
    # the notation follows the score's path through the music, kept in the cache
    assert detail["notation"]["followed"] is True
    known, found = cached_map(song.files["audio"], score_text(), tmp_path / "cache", compute=False)
    assert known and found is not None and detail["notation"]["anchors"] == found["anchors"]
    for audio, score in detail["notation"]["anchors"][1:]:
        assert audio - score == pytest.approx(2.0, abs=0.2)


def test_a_song_with_measured_times_follows_the_music_near_its_warp(tmp_path: Path) -> None:
    folder = tmp_path / "output"
    folder.mkdir()
    render(folder / "New.flac", 1.0, left_out=(9.6, 14.4))
    line = {"text": "la", "start": 2.0, "end": 3.0, "units": [[2.0, 2, 1.0]]}
    record = {
        "schema": "plenio.release/1",
        "title": "New",
        "files": [{"name": "New.flac", "format": "flac"}],
        "documents": {"score": {"text": score_text()}},
        "timing": [{"take": "", "timing": "measured", "warp": [1.0, 1.0], "lines": [line]}],
    }
    (folder / "New.plenio.json").write_text(json.dumps(record), encoding="utf-8")
    library = Library([folder])
    library.scan(force=True)
    song = library.song(library.songs()[0]["id"])
    assert song is not None
    notation = song_detail(song, cache=tmp_path / "cache")["notation"]
    assert notation["followed"] is True and "estimated" not in notation
    assert notation["warp"] == [1.0, 1.0]  # the measured one
    assert score_to_audio(25.0, notation) == pytest.approx(25.0 + 1.0 - 4.8, abs=0.3)


# --- the score map: every bar's place (2.5.1) ---------------------------------------------------------------

BAR = 2.4
"""Seconds of a bar of the score (4/4 at 100)."""


def off(found: dict[str, object], truth: Callable[[float], float], bars: range) -> float:
    """The farthest a bar of ``bars`` lies from where it is played."""
    return max(abs(score_to_audio(k * BAR, found) - truth(k * BAR)) for k in bars)


def loop_text(bars: int = 24) -> str:
    """A piece that plays the same two bars over and over."""
    head = score_text().split("V: Vocal\n")[0]
    blocks = []
    for _ in range(bars // 4):
        for voice, music in (("Vocal", MELODY), ("Ins", ARPEGGIOS)):
            blocks.append(f"V: {voice}\n" + "|".join(music[k % 2] for k in range(4)) + "|\n")
    return head + "".join(blocks)


def test_every_bar_lies_where_it_is_played_when_the_tempo_wanders(tmp_path: Path) -> None:
    def played(s: float) -> float:
        return 1.3 + s + 0.35 * math.sin(s / 6)

    render(tmp_path / "song.flac", played)
    found = score_map(tmp_path / "song.flac", score_text())
    assert found is not None
    assert off(found, played, range(16)) < 0.06
    assert len(found["anchors"]) <= 17  # one a bar, and the end


def test_a_piece_that_repeats_itself_is_placed_where_songs_begin(tmp_path: Path) -> None:
    render(tmp_path / "loop.flac", lambda s: s + 0.3, text=loop_text())
    assert align.estimate(tmp_path / "loop.flac", loop_text()) is None  # two bars later it matches as well
    found = score_map(tmp_path / "loop.flac", loop_text())
    assert found is not None
    assert off(found, lambda s: s + 0.3, range(24)) < 0.06


def test_a_take_that_leaves_out_a_part_is_followed_past_it(tmp_path: Path) -> None:
    # bars 5 and 6 (9.6 to 14.4 s of score) are not played
    render(tmp_path / "cut.flac", lambda s: s + 1.0, left_out=(9.6, 14.4))
    found = score_map(tmp_path / "cut.flac", score_text(), [1.0, 1.0])
    assert found is not None and found["warp"] == [1.0, 1.0]
    assert off(found, lambda s: s + 1.0, range(3)) < 0.1
    assert off(found, lambda s: s + 1.0 - 4.8, range(8, 16)) < 0.1


def test_music_that_has_nothing_of_the_score_is_not_followed(tmp_path: Path) -> None:
    other = loop_text().replace("c4e4g4e4", "^c4^f4^g4^f4").replace("a4c'4e'4c'4", "^g4^d4^c4^d4")
    render(tmp_path / "other.flac", lambda s: s * 1.37 + 2, text=other)
    assert score_map(tmp_path / "other.flac", score_text()) is None
    assert score_map(tmp_path / "missing.flac", score_text()) is None
    assert score_map(tmp_path / "other.flac", "no score") is None


def test_a_map_is_worked_out_once_and_only_when_asked(
    tmp_path: Path, monkeypatch: pytest.MonkeyPatch
) -> None:
    render(tmp_path / "song.flac", lambda s: s + 1.0)
    place = (tmp_path / "song.flac", score_text(), tmp_path / "cache", [1.0, 1.0])
    assert cached_map(*place, compute=False) == (False, None)
    known, found = cached_map(*place)
    assert known and found is not None
    monkeypatch.setattr("plenio.player.scoremap.score_map", lambda *_: pytest.fail("worked out again"))
    assert cached_map(*place) == (True, found)
    assert cached_map(*place, compute=False) == (True, found)


def test_a_song_page_that_does_not_wait_gets_the_rest_later(tmp_path: Path) -> None:
    folder = tmp_path / "output"
    folder.mkdir()
    render(folder / "Old.flac", 2.0)
    record = {
        "schema": "plenio.release/1",
        "title": "Old",
        "files": [{"name": "Old.flac", "format": "flac"}],
        "documents": {"score": {"text": score_text()}},
    }
    (folder / "Old.plenio.json").write_text(json.dumps(record), encoding="utf-8")
    library = Library([folder])
    library.scan(force=True)
    server = serve(library, State(tmp_path / "state.json"), "127.0.0.1", 0)
    threading.Thread(target=server.serve_forever, daemon=True).start()
    try:
        page = f"http://127.0.0.1:{server.server_address[1]}/api/song/{library.songs()[0]['id']}"

        def get(query: str = "") -> dict[str, object]:
            return json.load(urllib.request.urlopen(page + query))  # type: ignore[no-any-return]

        first = get("?now=1")
        assert first["pending"] is True and "anchors" not in first["notation"]  # type: ignore[operator]
        assert first["notation"]["abc"]  # type: ignore[index]
        whole = get()
        assert whole["pending"] is False and whole["notation"]["anchors"]  # type: ignore[index]
        assert get("?now=1") == whole
    finally:
        server.shutdown()
        server.server_close()


def test_what_could_not_be_heard_is_not_remembered(tmp_path: Path, monkeypatch: pytest.MonkeyPatch) -> None:
    render(tmp_path / "song.flac", lambda s: s + 1.0)
    place = (tmp_path / "song.flac", score_text(), tmp_path / "cache")
    monkeypatch.setattr(hearing, "can_hear", lambda: False)
    assert cached_map(*place) == (True, None)  # nothing to wait for either
    assert cached_map(*place, compute=False) == (True, None)
    monkeypatch.setattr(hearing, "can_hear", lambda: True)
    known, found = cached_map(*place)
    assert known and found is not None
    # known from before, it is there for a player that cannot hear as well
    monkeypatch.setattr(hearing, "can_hear", lambda: False)
    assert cached_map(*place) == (True, found)
