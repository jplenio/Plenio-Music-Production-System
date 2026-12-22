"""The samples of the style templates: twenty seconds of each style's demo song, played by *Listen* in the style choice
(ComfyUI's page, the Plenio Player, the DAW plug-in) from the project's page on GitHub.

    python tools/style_samples.py --tracks <tracks.json>     # every sample that is missing
    python tools/style_samples.py --check                    # is there one for every style with a cover?

``tracks.json`` names the released files (``k``, ``audio``), as for ``tools/demo_notes.py``, which also found where each
song's excerpt starts (``docs/demo-notes.js``). Written: ``docs/assets/samples/<template id>.webm`` (Opus). They are on
the page only, not in the Registry package (``.comfyignore`` leaves ``docs/assets`` out). Needs ffmpeg.
"""

from __future__ import annotations

import argparse
import json
import os
import re
import subprocess
import sys
from collections.abc import Sequence
from concurrent.futures import ThreadPoolExecutor
from pathlib import Path

PROJECT = Path(__file__).resolve().parents[1]
DOCS = PROJECT / "docs"
SAMPLES = DOCS / "assets" / "samples"
COVERS = PROJECT / "frontend" / "src" / "shared" / "styleCovers.generated.ts"
SECONDS = 20.0
BITRATE = "56k"


def styles() -> list[str]:
    """The templates the style choice shows with a cover (each has a demo song)."""
    return re.findall(r"'([a-z0-9-]+/[a-z0-9-]+)'", COVERS.read_text(encoding="utf-8"))


def numbers() -> dict[str, int]:
    """Template id -> the song's number on the demo page."""
    text = (DOCS / "demo-251.js").read_text(encoding="utf-8")
    return {name: int(k) for k, name in re.findall(r'"k":(\d+).*?"id":"([^"]+)"', text)}


def starts() -> dict[int, float]:
    """The song's number -> the second its excerpt starts at."""
    text = (DOCS / "demo-notes.js").read_text(encoding="utf-8")
    found = re.search(r"window\.PLENIO_NOTES = (\{.*\});", text)
    if not found:
        raise SystemExit("docs/demo-notes.js has no PLENIO_NOTES")
    return {int(k): float(song[0]) for k, song in json.loads(found.group(1)).items()}


def make(audio: Path, start: float, target: Path) -> None:
    target.parent.mkdir(parents=True, exist_ok=True)
    fades = f"afade=t=in:d=0.15,afade=t=out:st={SECONDS - 1.8:.2f}:d=1.8"
    subprocess.run(  # noqa: S603 - a fixed command
        [  # noqa: S607 - ffmpeg from the PATH
            "ffmpeg", "-v", "error", "-y", "-ss", f"{start:.3f}", "-t", f"{SECONDS}", "-i", str(audio), "-af", fades,
            "-map", "0:a", "-map_metadata", "-1", "-fflags", "+bitexact", "-c:a", "libopus", "-b:a", BITRATE,
            "-ar", "48000", "-ac", "2", str(target),
        ],
        check=True,
    )  # fmt: skip


def check() -> list[str]:
    """What is missing or left over."""
    wanted = set(styles())
    have = {p.relative_to(SAMPLES).with_suffix("").as_posix() for p in SAMPLES.rglob("*.webm")}
    return [f"no sample: {name}" for name in sorted(wanted - have)] + [
        f"a sample without a style: {name}" for name in sorted(have - wanted)
    ]


def main(argv: Sequence[str] | None = None) -> int:
    parser = argparse.ArgumentParser(
        description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter
    )
    parser.add_argument("--tracks", type=Path)
    parser.add_argument("--check", action="store_true")
    args = parser.parse_args(argv)
    if args.tracks:
        tracks = json.loads(args.tracks.read_text(encoding="utf-8"))
        tracks = tracks["tracks"] if isinstance(tracks, dict) else tracks
        audio = {int(t["k"]): Path(t["audio"]) for t in tracks}
        number, start = numbers(), starts()
        missing = [(name, SAMPLES / f"{name}.webm") for name in styles()]
        missing = [(name, target) for name, target in missing if not target.is_file()]
        with ThreadPoolExecutor(max(1, (os.cpu_count() or 4) // 2)) as pool:
            jobs = [
                pool.submit(make, audio[number[name]], start[number[name]], target)
                for name, target in missing
            ]
            for job in jobs:
                job.result()
        size = sum(p.stat().st_size for p in SAMPLES.rglob("*.webm"))
        print(f"{len(missing)} samples made; {size / 1e6:.1f} MB in all")
    elif not args.check:
        parser.error("--tracks <tracks.json> or --check")
    problems = check()
    print("\n".join(problems) or "every style has its sample")
    return 1 if problems else 0


if __name__ == "__main__":
    sys.exit(main())
