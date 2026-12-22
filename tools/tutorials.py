"""Show new tutorials of the series on GitHub: in the README, on the demo page, in the guide and in the player's help.

    python tools/tutorials.py <list.json>                 write them into the repository; look at the diff
    python tools/tutorials.py <list.json> --commit        ... check it, and commit exactly these files
    python tools/tutorials.py <list.json> --commit --push ... and push the commit to GitHub

The list names the videos: ``{"videos": [{key, short, title?, order, seconds, summary, topic, where, replaces, youtube,
picture}]}`` - ``youtube`` the id YouTube gave, ``picture`` a thumbnail on this computer. Each becomes an entry of
``resources/media.toml`` (one that is there is brought up to date) and a picture of ``docs/assets/tutorials``; the rest
is written from the registry by ``tools/media_links.py``, and the player's page is built, because its help lists the
videos. A video that is not public is refused: nobody should meet a link that leads nowhere.

Needs Pillow for the pictures and Node for the build; ``--no-build`` leaves the page as it is.
"""

from __future__ import annotations

import argparse
import json
import re
import shutil
import subprocess
import sys
import urllib.error
import urllib.parse
import urllib.request
from collections.abc import Callable
from pathlib import Path
from typing import Any

import media_links
import tomllib

PROJECT = Path(__file__).resolve().parents[1]
PICTURES = PROJECT / "docs" / "assets" / "tutorials"
WHERE = ("player", "comfyui", "intro")
NEEDED = ("key", "short", "order", "seconds", "summary", "topic", "where", "replaces", "youtube", "picture")


def read(path: Path) -> list[dict[str, Any]]:
    """The videos of the list, each complete."""
    videos: list[dict[str, Any]] = json.loads(path.read_text(encoding="utf-8"))["videos"]
    for v in videos:
        missing = [k for k in NEEDED if k not in v]
        if missing:
            raise SystemExit(f"{v.get('key', '?')}: {', '.join(missing)} missing in {path.name}")
        if not re.fullmatch(r"[a-z0-9-]+", v["key"]) or not re.fullmatch(r"[\w-]{11}", v["youtube"]):
            raise SystemExit(f"{v['key']!r}: a key of a-z, 0-9 and -, an id of 11")
        if v["where"] not in WHERE:
            raise SystemExit(f"{v['key']}: where is one of {', '.join(WHERE)}")
    return videos


def entry(v: dict[str, Any]) -> str:
    """The video as an entry of the registry."""
    text = json.dumps  # a JSON string is a TOML string
    return "\n".join(
        [
            "[[video]]",
            f"key = {text(v['key'])}",
            f"title = {text(v['short'], ensure_ascii=False)}",
            f"youtube = {text(v['youtube'])}",
            'kind = "tutorial"',
            'series = "learn"',
            f"order = {int(v['order'])}",
            f"seconds = {round(v['seconds'])}",
            f"summary = {text(v['summary'], ensure_ascii=False)}",
            f"topic = {text(v['topic'])}",
            f"where = {text(v['where'])}",
            f"replaces = {text(v['replaces'])}",
            "",
        ]
    )


def registered(text: str, videos: list[dict[str, Any]]) -> str:
    """The registry's text with ``videos``: an entry of the same key is replaced where it stands."""
    for v in videos:
        found = re.search(rf'\[\[video\]\]\nkey = "{re.escape(v["key"])}"\n(?:[^\[\n].*\n)*', text)
        if found:
            text = text[: found.start()] + entry(v) + text[found.end() :]
        else:
            text = text.rstrip("\n") + "\n\n" + entry(v)
    data = tomllib.loads(text)
    known = {v["key"] for v in data["video"]}
    lost = {old for v in videos for old in v["replaces"]} - known
    if lost:
        raise SystemExit(f"replaces {', '.join(sorted(lost))}: no such key in resources/media.toml")
    return text


def is_public(video_id: str) -> bool:
    """YouTube names a public video to everybody, and refuses a private one."""
    query = urllib.parse.urlencode({"url": f"https://www.youtube.com/watch?v={video_id}", "format": "json"})
    try:
        with urllib.request.urlopen(f"https://www.youtube.com/oembed?{query}", timeout=30) as answer:  # noqa: S310
            return bool(answer.status == 200)
    except urllib.error.HTTPError:
        return False


def picture(source: Path, target: Path) -> None:
    """The thumbnail, small enough for a page of them."""
    from PIL import Image

    target.parent.mkdir(parents=True, exist_ok=True)
    Image.open(source).convert("RGB").resize((640, 360), Image.Resampling.LANCZOS).save(
        target, quality=84, optimize=True, progressive=True
    )


def run(*command: str, cwd: Path = PROJECT) -> None:
    program = shutil.which(command[0]) or command[0]
    done = subprocess.run([program, *command[1:]], cwd=cwd, check=False)
    if done.returncode:
        raise SystemExit(f"stopped: {' '.join(command)} says no (nothing was committed)")


def changed() -> list[str]:
    """What this tool may have written, as git sees it now."""
    out = subprocess.run(
        ["git", "status", "--porcelain", "-z", "--untracked-files=all", "--", *OURS],
        cwd=PROJECT,
        capture_output=True,
        text=True,
        encoding="utf-8",
        check=True,
    ).stdout
    return sorted({line[3:] for line in out.split("\0") if line})


OURS = (
    "resources/media.toml",
    "README.md",
    "docs",
    "frontend/src/player/media.generated.ts",
    "plenio/player/static",
)


def write(videos: list[dict[str, Any]], *, public: Callable[[str], bool] = is_public) -> None:
    """The registry, the pictures and everything made from the registry."""
    hidden = [v["key"] for v in videos if not public(v["youtube"])]
    if hidden:
        raise SystemExit(f"not public on YouTube yet: {', '.join(hidden)}")
    registry = PROJECT / "resources" / "media.toml"
    new = registered(registry.read_bytes().decode().replace("\r\n", "\n"), videos)
    for v in videos:
        picture(Path(v["picture"]), PICTURES / f"{v['key']}.jpg")
    registry.write_bytes(new.encode())
    if media_links.main(["--write"]) or media_links.main(["--check"]):
        raise SystemExit("tools/media_links.py is not content")


def main(argv: list[str] | None = None) -> int:
    parser = argparse.ArgumentParser(description=(__doc__ or "").split("\n\n")[0])
    parser.add_argument("list", type=Path)
    parser.add_argument("--commit", action="store_true")
    parser.add_argument("--push", action="store_true", help="with --commit: git push")
    parser.add_argument("--no-build", action="store_true", help="leave the player's built page as it is")
    args = parser.parse_args(argv)
    if args.push and not args.commit:
        parser.error("--push needs --commit")
    videos = read(args.list)
    if args.commit:
        mine = changed()
        if mine:
            raise SystemExit(f"commit or put away your own changes first: {', '.join(mine[:6])}")
        run("git", "fetch", "--quiet", "origin")
        behind = subprocess.run(
            ["git", "rev-list", "--count", "HEAD..@{upstream}"], cwd=PROJECT, capture_output=True, text=True
        ).stdout.strip()
        if behind not in ("", "0"):
            raise SystemExit(f"GitHub is {behind} commit(s) ahead: git pull first")
    write(videos)
    if not args.no_build:
        run("npm", "run", "typecheck", cwd=PROJECT / "frontend")
        run("npm", "run", "build:player", cwd=PROJECT / "frontend")
    run(sys.executable, "tools/doc_check.py")
    files = changed()
    print(f"{len(videos)} tutorials shown; {len(files)} file(s) changed")
    if not args.commit or not files:
        return 0
    run("git", "add", "--", *files)
    run(
        "git",
        "commit",
        "--quiet",
        "-m",
        f"The tutorials of the series: {len(videos)} videos in the README, the demo page, the guide and the player",
        "--",
        *files,
    )
    print("committed")
    if args.push:
        run("git", "push")
        print("pushed: the demo page follows in a few minutes")
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
