"""The lyrics ASR engines against each other on songs with known lyrics (ADR-0004): word errors, word times, lines.

Every engine runs through the product's own worker function (``plenio.workers.asr.handle``), so what is measured is
what Transcribe Lyrics, Best Take and Export Release get: the same pieces, the same joining.

The list (JSON, not part of the repository): ``[{"id", "audio", "lyrics", "lang"}]``; ``lyrics`` is the text the
song was written from, section tags allowed. A music model sings a word wrong now and then: the error rates hold the
singer's mistakes too, the same for every engine, so compare engines, not numbers with another study's.

  PYTHONPATH=.devdeps <comfy python> tools/studies/asr_songs.py run <list.json> <out> --models <models>/plenio/asr \
      --engine cohere-transcribe-2 [--detect]
  ... tools/studies/asr_songs.py compare <list.json> <out>

``run`` writes one transcript per song into ``<out>/<engine>[-detect]`` (private text: keep it outside the
repository), ``compare`` prints aggregates only. Transcripts that are there are not made again.
"""

from __future__ import annotations

import argparse
import json
import re
import statistics
import sys
import time
import unicodedata
from pathlib import Path
from types import SimpleNamespace
from typing import Any

from _common import words as word_list

from plenio.core import subtitles
from plenio.core.alignment import LINE_GAP_S, AsrWord

FOLDERS = {
    "cohere-transcribe-2": ("cohere-transcribe-2.0", ""),
    "qwen3-asr-1.7b": ("qwen3-asr-1.7b-hf", "qwen3-forcedaligner-0.6b-hf"),
    "faster-whisper-large-v3": ("faster-whisper-large-v3", ""),
}
CHARACTERS = {"ja", "zh", "ko"}
"""Languages counted by character: where a word ends is a matter of taste there."""


def samples(path: Path) -> Any:
    """16 kHz mono, as the host hands them to the worker."""
    import av
    import numpy as np

    with av.open(str(path)) as container:
        resampler = av.AudioResampler(format="flt", layout="mono", rate=16000)
        parts = [
            frame.to_ndarray().reshape(-1)
            for packet in container.decode(audio=0)
            for frame in resampler.resample(packet)
        ]
        parts += [frame.to_ndarray().reshape(-1) for frame in resampler.resample(None)]
    return np.concatenate(parts).astype("float32")


def run(songs: list[dict[str, Any]], out: Path, models: Path, engine: str, detect: bool, device: str) -> None:
    import numpy as np

    from plenio.workers import asr as worker

    loaded: dict[tuple[str, str], Any] = {}
    load = worker._load

    def load_once(folder: Path, model_class: Any, where: str) -> Any:
        key = (str(folder), where)
        if key not in loaded:
            loaded[key] = load(folder, model_class, where)
        return loaded[key]

    worker._load = load_once
    target = out / (engine + ("-detect" if detect else ""))
    target.mkdir(parents=True, exist_ok=True)
    model, aligner = FOLDERS[engine]
    audio_file = out / "audio.npy"
    for song in songs:
        file = target / f"{song['id']}.json"
        if file.exists():
            continue
        audio = samples(Path(song["audio"]))
        np.save(audio_file, audio)
        request = {
            "engine": engine,
            "model_dir": str(models / model),
            "aligner_dir": str(models / aligner) if aligner else "",
            "audio": str(audio_file),
            "language": "" if detect else song["lang"],
            "device": device,
        }
        started = time.perf_counter()
        job = SimpleNamespace(request=request, progress=lambda *_a, **_k: None)
        result = worker.handle(job)  # type: ignore[arg-type]
        result["wall"] = round(time.perf_counter() - started, 2)
        result["audio_s"] = round(len(audio) / 16000, 1)
        file.write_text(json.dumps(result, ensure_ascii=False), encoding="utf-8")
        print(
            song["id"],
            result["language"] or "?",
            len(result["words"]),
            "words",
            result["wall"],
            "s",
            flush=True,
        )
    audio_file.unlink(missing_ok=True)


def units(text: str, language: str) -> list[str]:
    if language not in CHARACTERS:
        return word_list(text)
    plain = unicodedata.normalize("NFKC", re.sub(r"\[[^\]]*\]", " ", text)).lower()
    return list(re.sub(r"[\W_]+", "", plain))


def errors(reference: list[str], heard: list[str]) -> int:
    """The edit distance (substitutions, deletions and insertions)."""
    row = list(range(len(heard) + 1))
    for i, expected in enumerate(reference, 1):
        corner, row[0] = row[0], i
        for j, got in enumerate(heard, 1):
            corner, row[j] = row[j], min(row[j] + 1, row[j - 1] + 1, corner + (expected != got))
    return row[-1]


def text_of(result: dict[str, Any], language: str) -> str:
    if result["words"]:
        return ("" if language in ("ja", "zh") else " ").join(w["word"] for w in result["words"])
    return " ".join(s["text"] for s in result["segments"])


def line_breaks(song: dict[str, Any], result: dict[str, Any]) -> tuple[int, int, int]:
    """(right, too many, missed) line ends of the heard words, between words the lyrics pair next to each other."""
    words = [AsrWord(w["start"], w["end"], w["word"], w["p"], w["segment"]) for w in result["words"]]
    words = [w for w in words if subtitles.normalize(w.word)]
    lines = subtitles.sung_lines(song["lyrics"])
    flat = [(n, k) for n, line in enumerate(lines) for k in range(len(line.tokens))]
    written = [lines[n].words[k] for n, k in flat]
    pairs = subtitles.pair_words(written, [subtitles.normalize(w.word) for w in words], romanized=False)
    right = extra = missed = 0
    for i, j in pairs.items():
        if pairs.get(i + 1) != j + 1:
            continue
        a, b = words[j], words[j + 1]
        heard, wanted = a.segment != b.segment or b.start - a.end > LINE_GAP_S, flat[i][0] != flat[i + 1][0]
        right, extra, missed = right + (heard and wanted), extra + (heard > wanted), missed + (wanted > heard)
    return right, extra, missed


def compare(songs: list[dict[str, Any]], out: Path) -> None:
    runs = sorted(p.name for p in out.iterdir() if p.is_dir())
    for language in sorted({s["lang"] for s in songs}, key=lambda code: (code != "en", code)):
        print(f"\n{language} ({'characters' if language in CHARACTERS else 'words'})")
        per_song: dict[str, dict[str, float]] = {}
        for name in runs:
            wrong = total = 0
            wall = length = 0.0
            lines = [0, 0, 0]
            per_song[name] = {}
            for song in (s for s in songs if s["lang"] == language):
                file = out / name / f"{song['id']}.json"
                if not file.exists():
                    continue
                result = json.loads(file.read_text(encoding="utf-8"))
                reference = units(song["lyrics"], language)
                count = errors(reference, units(text_of(result, language), language))
                wrong, total = wrong + count, total + len(reference)
                wall, length = wall + result["wall"], length + result["audio_s"]
                per_song[name][song["id"]] = 100 * count / len(reference)
                if result["words"] and language not in CHARACTERS:
                    lines = [a + b for a, b in zip(lines, line_breaks(song, result), strict=True)]
            if not total:
                continue
            right, extra, missed = lines
            f1 = f", lines F1 {2 * right / (2 * right + extra + missed):.2f}" if right else ""
            print(
                f"  {name:<32} {len(per_song[name]):>3} songs  {100 * wrong / total:5.1f} % wrong"
                f" (median song {statistics.median(per_song[name].values()):.1f}), x{length / wall:.0f} real time{f1}"
            )
        first = runs[0]
        for name in runs[1:]:
            both = per_song[first].keys() & per_song[name].keys()
            if both:
                gaps = [per_song[first][k] - per_song[name][k] for k in both]
                better, worse = sum(g < -0.5 for g in gaps), sum(g > 0.5 for g in gaps)
                print(f"  {first} against {name}: better in {better}, worse in {worse}, of {len(both)}")


def main() -> None:
    parser = argparse.ArgumentParser(
        description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter
    )
    parser.add_argument("command", choices=("run", "compare"))
    parser.add_argument("songs", type=Path)
    parser.add_argument("out", type=Path)
    parser.add_argument("--models", type=Path)
    parser.add_argument("--engine", choices=tuple(FOLDERS), default="cohere-transcribe-2")
    parser.add_argument("--detect", action="store_true", help="do not tell the engine the language")
    parser.add_argument("--device", choices=("auto", "cuda", "cpu"), default="auto")
    args = parser.parse_args()
    songs = json.loads(args.songs.read_text(encoding="utf-8"))
    if args.command == "compare":
        compare(songs, args.out)
    elif args.models is None:
        parser.error("run needs --models (the folder that holds the ASR models)")
    else:
        run(songs, args.out, args.models, args.engine, args.detect, args.device)


if __name__ == "__main__":
    sys.stdout.reconfigure(encoding="utf-8")  # type: ignore[union-attr]
    main()
