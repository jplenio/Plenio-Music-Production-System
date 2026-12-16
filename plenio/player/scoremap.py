"""Where every bar of a song's score lies in its recording: the notation's cursor follows this map, and so do the
lyrics of a song without measured times.

Two ways find it, each with a weakness of its own. The pulse (``plenio.core.bars``) puts every beat on an onset of the
music, to a hundredth of a second - but it goes through the whole score and cannot leave out a part the take leaves
out, and where the rhythm repeats it may lie beats off. The path through the pitch classes (``align.path_through``)
follows a take that holds or jumps - to a tenth of a second or two. The notes decide between them: in a stretch of the
score that lies right, its notes begin where the recording's do, pitch class by pitch class (:class:`NoteOnsets`).

Measured on 143 songs of one library, the score's notes against the recording's onsets in the stretches where those
are clear (2026-12-16): within 50 ms of the music lie 82 % of a sung song's stretches and 89 % of an instrumental's,
where the path alone had 38 % and 41 %, and the measured syllables 38 %. 134 of the 143 are followed, 23 of them
for the first time: pieces that repeat themselves, so that no one shift stood out.

Kept in the player's cache, once per recording, score and measured warp.
"""

from __future__ import annotations

import hashlib
import json
from collections.abc import Sequence
from pathlib import Path
from typing import Any

from . import align, hearing

MAP_VERSION = 2
"""Part of the cache's key: a map of another version is worked out anew."""
SHORTEST_S = 20
"""Seconds of music and of score below which nothing is looked for."""

HOP = 256
WINDOW = 2048
FRAMES = align.SAMPLE_RATE / HOP
LOWEST_HZ, HIGHEST_HZ = 110, 3000
SHARED = 0.7
"""How much of what all pitch classes do together (a drum) is taken off: it says little about a note."""

AGREE_S = 0.15
"""How near the pitch classes' and the onsets' best shifts lie when they mean the same one."""
LEAST_MATCH = 0.15
CLEAR_ONSETS = 4.0
"""Both name the same shift: it counts from this match, and with onsets this far (in spreads) above the others'."""
SONGS_BEGIN = (-3.0, 1.0)
"""Where a YuE2 render's score lies against its music: at the start, or with a first bar left out. (The clear shifts
of the owner's songs lie at 0 or from -2.8 to -1.1 s, all but a few.)"""
NEARLY = 0.9
"""A piece that repeats itself matches as well some bars later: a shift where songs begin is taken from this share of
the best match on."""

STRETCH_S, STEP_S = 6.0, 2.0
"""The stretches of the score the two ways are compared in, and how far apart they lie."""
REACH = 9
"""Frames (a tenth of a second) around a note's place in which its onset counts."""
LEAST_NOTES = 6
FOR_THE_PULSE = 0.08
"""What the pulse's map has ahead: its beats are exact."""
CHANGE = 1.0
"""What changing from one to the other costs: a whole stretch's support - only for something clearly better."""
CLEARLY = 1.1
"""How much stronger one moment must be than the others around it for a bar of the path to move there."""


class NoteOnsets:
    """How strongly the score's notes begin in the recording where a map puts them: per pitch class the rise of the
    spectrum, read at each note's place."""

    def __init__(self, samples: Any, score: Any) -> None:
        import numpy as np

        notes = sorted(
            {
                (score.seconds(note.onset), (note.pitch - 69) % 12)
                for v in (score.vocal, score.ins)
                for note in v
            }
        )
        self.times = np.array([t for t, _ in notes], dtype=float)
        self.classes = np.array([c for _, c in notes], dtype=int)
        self.rise = self._rise(samples)

    @staticmethod
    def _rise(samples: Any) -> Any:
        import numpy as np

        count = max(0, 1 + (len(samples) - WINDOW) // HOP)
        bins = np.fft.rfftfreq(WINDOW, 1 / align.SAMPLE_RATE)
        band = (bins > LOWEST_HZ) & (bins < HIGHEST_HZ)
        classes = np.round(12 * np.log2(bins[band] / 440)).astype(int) % 12
        window = np.hanning(WINDOW).astype(np.float32)
        level = np.zeros((count, 12), dtype=np.float32)
        # in blocks, so that a long song does not need a large array at once
        for start in range(0, count, 1024):
            stop = min(count, start + 1024)
            index = np.arange(WINDOW)[None, :] + HOP * np.arange(start, stop)[:, None]
            magnitude = np.log1p(20 * np.abs(np.fft.rfft(samples[index] * window, axis=1))[:, band])
            for c in range(12):
                level[start:stop, c] = magnitude[:, classes == c].mean(axis=1)
        rise = np.zeros_like(level)
        rise[2:] = np.maximum(0, level[2:] - level[:-2])
        rise = np.maximum(0, rise - SHARED * rise.mean(axis=1, keepdims=True))
        rise /= rise.std(axis=0, keepdims=True) + 1e-6
        # a little wider in time: a singer's note has no edge
        soft = np.array([0.1, 0.2, 0.4, 0.2, 0.1], dtype=np.float32)
        return np.stack([np.convolve(rise[:, c], soft, mode="same") for c in range(12)], axis=1)

    def at(self, places: Any, lags: Any) -> Any:
        """The rise at every note's place (``places``: seconds of the recording) and ``lags`` seconds beside it."""
        import numpy as np

        seconds = np.asarray(places)[:, None] + np.asarray(lags)[None, :]
        frames = np.round((seconds * align.SAMPLE_RATE - WINDOW / 2) / HOP).astype(int)
        inside = (frames >= 0) & (frames < len(self.rise))
        found = self.rise[np.clip(frames, 0, len(self.rise) - 1), self.classes[:, None]]
        return np.where(inside, found, 0)


def _line(scores: Sequence[float], audio: Sequence[float], a: float) -> Any:
    """Score seconds -> song seconds through the points, on along the tempo ``a`` beyond them."""
    import numpy as np

    s, t = np.asarray(scores, dtype=float), np.asarray(audio, dtype=float)

    def place(x: Any) -> Any:
        x = np.asarray(x, dtype=float)
        y = np.interp(x, s, t)
        y = np.where(x > s[-1], t[-1] + (x - s[-1]) * a, y)
        return np.where(x < s[0], t[0] - (s[0] - x) * a, y)

    return place


def _shift(samples: Any, score: Any, onsets: NoteOnsets) -> float | None:
    """The whole song's shift, for a song without a measured warp: where the pitch classes match clearly best; where
    they and the notes' onsets name the same one; or, in a piece that repeats itself, where songs begin."""
    import numpy as np

    recording = align.chroma_of(samples)
    notes = align._score_chroma(score, len(recording) + int(align.HIGHEST * align.RATE))
    shifts, match = align.matches(recording, notes, align.LOWEST, align.HIGHEST)
    best = int(match.argmax())
    peak = float(match[best])
    if peak < LEAST_MATCH:
        return None
    other = float(match[np.abs(shifts - shifts[best]) > 1].max())
    if peak >= align.MIN_PEAK and peak >= other * align.MIN_LEAD:
        return float(shifts[best])
    lags = np.arange(align.LOWEST, align.HIGHEST, 1 / FRAMES)
    rise = onsets.at(onsets.times, lags).mean(axis=0)
    middle = float(np.median(rise))
    rise = (rise - middle) / (1.4826 * float(np.median(np.abs(rise - middle))) + 1e-9)
    top = int(rise.argmax())
    if rise[top] >= CLEAR_ONSETS and abs(float(lags[top]) - float(shifts[best])) <= AGREE_S:
        return float(lags[top])
    first, last = SONGS_BEGIN
    begin = np.flatnonzero(
        (shifts >= first) & (shifts <= last) & (match >= max(NEARLY * peak, align.MIN_PEAK))
    )
    found: tuple[float, float] | None = None
    for k in begin:
        if not 0 < k < len(match) - 1 or match[k] < match[k - 1] or match[k] < match[k + 1]:
            continue
        near = np.abs(lags - shifts[k]) <= AGREE_S
        worth = float(match[k]) / peak + float(rise[near].max()) / max(float(rise[top]), 1e-6)
        if found is None or worth > found[0]:
            found = (worth, float(shifts[k]))
    return found[1] if found else None


def _choice(onsets: NoteOnsets, ways: Sequence[Any], leads: Sequence[float]) -> Any:
    """Per stretch of the score (every ``STEP_S``) the way whose places the notes support: the best sequence, where a
    change must pay for itself."""
    import numpy as np

    lags = np.arange(-REACH, REACH + 1) / FRAMES
    middles = np.arange(0, float(onsets.times[-1]) + STEP_S, STEP_S)
    support = np.zeros((len(middles), len(ways)))
    rows = [onsets.at(way(onsets.times), lags) for way in ways]
    for m, middle in enumerate(middles):
        here = np.abs(onsets.times - middle) <= STRETCH_S / 2
        if int(here.sum()) >= LEAST_NOTES:
            support[m] = [float(row[here].mean(axis=0).max()) for row in rows]
    share = support / np.maximum(support.max(axis=1, keepdims=True), 1e-6) + np.asarray(leads)
    best = share[0].copy()
    came: list[Any] = []
    for m in range(1, len(middles)):
        changed = float(best.max()) - CHANGE
        came.append(np.where(best >= changed, np.arange(len(ways)), int(best.argmax())))
        best = np.maximum(best, changed) + share[m]
    k = int(best.argmax())
    chosen = [k]
    for before in reversed(came):
        k = int(before[k])
        chosen.append(k)
    return np.array(chosen[::-1])


def _on_the_notes(onsets: NoteOnsets, bars: Any, places: Any, rough: Any, a: float) -> Any:
    """The bars placed by the path (``rough``) moved onto their notes' onsets, where those are clear."""
    import numpy as np

    lags = np.arange(-REACH, REACH + 1) / FRAMES
    rows = onsets.at(_line(bars, places, a)(onsets.times), lags)
    moved = places.copy()
    for k in np.flatnonzero(rough):
        here = np.abs(onsets.times - bars[k]) <= STRETCH_S / 2
        if int(here.sum()) < LEAST_NOTES:
            continue
        rise = rows[here].mean(axis=0)
        top = int(rise.argmax())
        away = np.abs(np.arange(len(rise)) - top) > 4
        if rise[top] > CLEARLY * float(rise[away].max()):
            moved[k] += lags[top]
    return moved


def score_map(
    audio: Path, score_text: str, warp: Sequence[float] | None = None, sung: Sequence[Sequence[float]] = ()
) -> dict[str, Any] | None:
    """``{"warp": [a, b], "anchors": [[t_audio, t_score], ...]}``: where every bar of the score begins in the recording
    (and where the score ends). ``warp``: the measured ``t_audio = a t_score + b``, else the song's shift is looked
    for; ``sung``: the measured syllables, ``[t_audio, t_score]``. ``None`` when score and music do not meet."""
    import numpy as np

    from ..core import bars as pulse
    from ..core.score import canonical

    try:
        score = canonical.from_abc(score_text)
        samples = align.samples_of(audio)
    except Exception:  # noqa: BLE001 - a song that cannot be read is followed 1:1
        return None
    seconds = score.seconds(score.total)
    if len(samples) < SHORTEST_S * align.SAMPLE_RATE or seconds < SHORTEST_S:
        return None
    onsets = NoteOnsets(samples, score)
    if not len(onsets.times):
        return None
    if warp is None:
        shift = _shift(samples, score, onsets)
        if shift is None:
            return None
        warp = [1.0, shift]
    a, b = float(warp[0]), float(warp[1])
    ways: list[Any] = []
    leads: list[float] = []
    found = pulse.measure_samples(samples, score, [a, b], sung, align)["bars"]
    if found:
        ways.append(_line(found["score"], found["audio"], a))
        leads.append(FOR_THE_PULSE)
    path = align.path_through(samples, score, [a, b])
    if path:
        ways.append(_line([s for _, s in path], [t for t, _ in path], a))
        leads.append(0.0)
    if not ways:
        return None
    bars = np.array([*(score.seconds(start) for start in score.starts), seconds])
    chosen = _choice(onsets, ways, leads)
    which = chosen[np.clip(np.round(bars / STEP_S).astype(int), 0, len(chosen) - 1)]
    places = np.array([float(ways[w](bar)) for w, bar in zip(which, bars, strict=True)])
    if path:
        places = _on_the_notes(onsets, bars, places, which == len(ways) - 1, a)
    anchors: list[list[float]] = []
    for place, bar in zip(places, bars, strict=True):
        if not anchors or (place > anchors[-1][0] + 0.05 and bar > anchors[-1][1]):
            anchors.append([round(float(place), 3), round(float(bar), 3)])
    return {"warp": [round(a, 4), round(b, 3)], "anchors": anchors}


def cached_map(
    audio: Path,
    score_text: str,
    cache: Path,
    warp: Sequence[float] | None = None,
    sung: Sequence[Sequence[float]] = (),
    *,
    compute: bool = True,
) -> tuple[bool, dict[str, Any] | None]:
    """:func:`score_map`, worked out once (``<cache>/align/<key>.json``): whether it is known now, and the map. With
    ``compute`` off it is only looked up."""
    stat = audio.stat()
    place = f"{audio.resolve()}|{stat.st_size}|{int(stat.st_mtime)}|{list(warp) if warp else None}"
    key = hashlib.sha1(f"map/{MAP_VERSION}|{place}|{score_text}".encode()).hexdigest()[:16]
    path = cache / "align" / f"{key}.json"
    try:
        known: dict[str, Any] | None = json.loads(path.read_text(encoding="utf-8"))["map"]
        return True, known
    except (OSError, ValueError, KeyError, TypeError):
        pass
    if not hearing.can_hear():
        return True, None  # not kept: a player that can read the audio finds it
    if not compute:
        return False, None
    result = score_map(audio, score_text, warp, sung)
    try:
        path.parent.mkdir(parents=True, exist_ok=True)
        temp = path.with_suffix(".tmp")
        temp.write_text(json.dumps({"map": result}), encoding="utf-8")
        temp.replace(path)
    except OSError:
        pass
    return True, result
