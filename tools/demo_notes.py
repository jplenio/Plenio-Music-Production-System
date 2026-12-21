"""What the demo page (``docs/index.html``) shows of each demo song: its cover, large, and its notes at their places in
the recording.

    <ComfyUI's python> tools/demo_notes.py --tracks <tracks.json> --cache <folder>     # notes of every song
    <ComfyUI's python> tools/demo_notes.py --tracks ... --cache ... --clips 6,58,120   # and short clips of some

``tracks.json`` lists the songs shown: ``k`` (the number on the page), ``audio`` (the released file, its release record
beside it) and ``cover``. Written:

- ``docs/demo-notes.js``: per song where its excerpt starts, the notes of that window - what the page shows before
  anything plays - and the colour of its cover the notes light up in;
- ``docs/assets/songs/<k>.avif``: the cover, for the whole screen (``docs/assets/demo-251`` has the small ones);
- ``docs/assets/songs/<k>.json``: all notes of the song, read when it plays;
- ``docs/assets/songs/<k>.m4a``: a clip, for the songs that start at once (the others stream from SoundCloud).

Nothing of a song's words is written: times, lengths and pitches only. Needs Pillow with AVIF, and ffmpeg for the clips.
"""

from __future__ import annotations

import argparse
import colorsys
import json
import subprocess
import sys
from bisect import bisect_right
from collections.abc import Sequence
from concurrent.futures import ProcessPoolExecutor
from pathlib import Path
from typing import Any

PROJECT = Path(__file__).resolve().parents[1]
sys.path.insert(0, str(PROJECT))

DOCS = PROJECT / "docs"
SONGS = DOCS / "assets" / "songs"
EXCERPTS = DOCS / "demo-notes.js"
WINDOW_S = 12.0
"""How much of a song its picture shows at most (the page zooms by its width)."""
CLIP_S = 26.0
COVER_PX = 960
COVER_QUALITY = 42
STRONG = ("chorus", "hook", "drop", "refrain", "solo", "climax")
"""The sections a listener should hear first."""


def place(second: float, anchors: Sequence[Sequence[float]], warp: Sequence[float]) -> float:
    """Where a moment of the score (seconds) lies in the recording: ``anchors`` are ``[recording, score]`` pairs."""
    if not anchors:
        return warp[0] * second + warp[1]
    at = [a[1] for a in anchors]
    i = bisect_right(at, second) - 1
    if i < 0:
        return anchors[0][0] - (at[0] - second) * warp[0]
    if i >= len(at) - 1:
        return anchors[-1][0] + (second - at[-1]) * warp[0]
    (t0, s0), (t1, s1) = anchors[i], anchors[i + 1]
    return t0 + (t1 - t0) * (second - s0) / max(1e-9, s1 - s0)


def notes_of(track: dict[str, Any], cache: Path) -> dict[str, Any]:
    """The song's two voices as ``[start, length, pitch]`` in the recording's seconds, and its sections."""
    kept = cache / f"{int(track['k']):03d}.json"
    if kept.is_file():
        return dict(json.loads(kept.read_text(encoding="utf-8")))
    from plenio.core.score import canonical
    from plenio.player.library import song_detail, summarize

    record_path = Path(track["audio"]).with_suffix(".plenio.json")
    record = json.loads(record_path.read_text(encoding="utf-8"))
    song = summarize(record, record_path, record_path.parent)
    notation = song_detail(song, cache / "cache")["notation"]
    document = (record.get("documents") or {}).get("score") or {}
    score = canonical.from_abc(document["text"] if isinstance(document, dict) else str(document))
    anchors, warp = notation.get("anchors") or [], notation.get("warp") or [1.0, 0.0]

    def at(units: int) -> float:
        return place(float(score.seconds(units)), anchors, warp)

    found = {
        "k": int(track["k"]),
        "seconds": song.summary.get("seconds"),
        "tracks": [
            [[round(at(n.onset), 3), round(at(n.end) - at(n.onset), 3), n.pitch] for n in score.track(voice)]
            for voice in ("Vocal", "Ins")
        ],
        "sections": [
            [round(place(s["start"], anchors, warp), 2), s["label"]] for s in notation.get("sections") or []
        ],
    }
    cache.mkdir(parents=True, exist_ok=True)
    kept.write_text(json.dumps(found), encoding="utf-8")
    return found


def highlight(song: dict[str, Any]) -> float:
    """Where the page starts a song: its first strong section, else a quarter in - and where notes are."""
    seconds = float(song["seconds"] or 0) or 180.0
    starts = [n[0] for track in song["tracks"] for n in track]
    strong = [t for t, label in song["sections"] if label.split("-")[0].split(" ")[0].lower() in STRONG]
    wanted = next((t for t in strong if 12 <= t <= seconds - CLIP_S - 4), seconds * 0.25)

    def notes_from(t: float) -> int:
        return sum(1 for s in starts if t <= s < t + WINDOW_S)

    best = max((notes_from(t) for t in range(0, max(1, int(seconds - WINDOW_S)))), default=0)
    while notes_from(wanted) < best * 0.3 and wanted < seconds - CLIP_S - 4:
        wanted += 2.0
    return round(max(0.0, wanted), 2)


def packed(
    track: Sequence[Sequence[float]], start: float = float("-inf"), end: float = float("inf")
) -> list[int]:
    """Notes as one flat list of whole numbers: start (hundredths of a second since the note before), length, pitch."""
    out: list[int] = []
    before = 0
    for s, length, pitch in sorted(tuple(n) for n in track):
        if s + length < start or s >= end:
            continue
        at = max(0, round(s * 100))
        out += [at - before, max(2, round(length * 100)), int(pitch)]
        before = at
    return out


def cover(track: dict[str, Any]) -> str:
    """The cover for the whole screen, written; its liveliest colour, light enough to stand on black."""
    from PIL import Image

    picture = Image.open(track["cover"]).convert("RGB")
    target = SONGS / f"{int(track['k']):03d}.avif"
    if not target.is_file():
        picture.resize((COVER_PX, COVER_PX), Image.Resampling.LANCZOS).save(target, quality=COVER_QUALITY)
    small = picture.resize((96, 96)).quantize(12).convert("RGB")
    best, colour = -1.0, (1.0, 0.85, 0.4)
    for count, (r, g, b) in small.getcolors(96 * 96) or []:
        h, light, sat = colorsys.rgb_to_hls(r / 255, g / 255, b / 255)
        score = sat * (1 - abs(light - 0.6)) * (count / 9216) ** 0.22
        if score > best:
            best, colour = score, colorsys.hls_to_rgb(h, max(0.66, min(0.82, light)), max(sat, 0.55))
    return "#" + "".join(f"{round(c * 255):02x}" for c in colour)


def clip(track: dict[str, Any], start: float, target: Path) -> None:
    fades = f"afade=t=in:d=0.25,afade=t=out:st={CLIP_S - 2.2:.2f}:d=2.2"
    subprocess.run(  # noqa: S603 - a fixed command
        [  # noqa: S607 - ffmpeg from the PATH
            "ffmpeg", "-v", "error", "-y", "-ss", f"{start:.3f}", "-t", f"{CLIP_S}", "-i", track["audio"], "-af", fades,
            "-map", "0:a", "-map_metadata", "-1", "-c:a", "aac", "-b:a", "128k", "-ar", "44100", "-movflags",
            "+faststart", str(target),
        ],
        check=True,
    )  # fmt: skip


def main(argv: Sequence[str] | None = None) -> int:
    parser = argparse.ArgumentParser(
        description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter
    )
    parser.add_argument("--tracks", type=Path, required=True)
    parser.add_argument("--cache", type=Path, required=True, help="keeps what was read of each song")
    parser.add_argument("--clips", default="", help="the numbers (k) of the songs that get a clip, by commas")
    parser.add_argument("--workers", type=int, default=3)
    args = parser.parse_args(argv)
    tracks = json.loads(args.tracks.read_text(encoding="utf-8"))
    tracks = tracks["tracks"] if isinstance(tracks, dict) else tracks
    with ProcessPoolExecutor(args.workers) as pool:
        songs = list(pool.map(notes_of, tracks, [args.cache] * len(tracks)))
    SONGS.mkdir(parents=True, exist_ok=True)
    with ProcessPoolExecutor(args.workers) as pool:
        colours = list(pool.map(cover, tracks))
    clips = {int(k) for k in args.clips.split(",") if k.strip()}
    excerpts: dict[int, Any] = {}
    for track, song, colour in zip(tracks, songs, colours, strict=True):
        k, start = song["k"], highlight(song)
        window = (start - 4.0, start + WINDOW_S)
        excerpts[k] = [start, packed(song["tracks"][0], *window), packed(song["tracks"][1], *window), colour]
        full = {
            "voice": packed(song["tracks"][0]),
            "band": packed(song["tracks"][1]),
            "sections": song["sections"],
        }
        (SONGS / f"{k:03d}.json").write_bytes((json.dumps(full, separators=(",", ":")) + "\n").encode())
        if k in clips:
            clip(track, start, SONGS / f"{k:03d}.m4a")
    have = sorted(int(p.stem) for p in SONGS.glob("*.m4a"))
    text = (
        "// Generated by tools/demo_notes.py: per demo song the second its excerpt starts at and the notes around it\n"
        "// (sung, played): start since the note before, length - hundredths of a second - and MIDI pitch; its colour.\n"
        f"window.PLENIO_CLIPS = {json.dumps({'seconds': CLIP_S, 'songs': have})};\n"
        f"window.PLENIO_NOTES = {json.dumps(excerpts, separators=(',', ':'))};\n"
    )
    EXCERPTS.write_bytes(text.encode())
    print(f"{len(songs)} songs, {len(have)} clips; {EXCERPTS.name} {len(text) // 1024} KB")
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
