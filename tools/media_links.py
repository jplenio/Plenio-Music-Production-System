"""Links that never break (phase D2, MP section 6): every video by a key of ``resources/media.toml``.

``--write`` makes, from the registry:

- a go page per video, ``docs/go/<key>/index.html``, a redirect GitHub Pages serves at ``<site>/go/<key>/`` - what
  README, docs, posts and other videos' descriptions link;
- the player's list, ``frontend/src/player/media.generated.ts`` (key -> YouTube id; the help plays by key);
- each link in the README and the docs from a YouTube address of a registered video to its go-link (done once; after
  that the rule below keeps them so);
- the **series** (the videos with ``series = "learn"``, in their ``order``): the README's and the demo page's list, the
  player's help, and in the guide every place marked ``<!--videos:<key>,<key>-->`` ... ``<!--/videos-->``. As long as
  the registry has no such video, those places keep the text they have. A video of the series ``replaces`` older keys:
  their go-links, and the player's list, lead to the new one from then on.

``--check`` exits 1 when a generated file is not as ``--write`` would make it, or when a file of the repository
links a video on YouTube directly outside the registry, the generated files and the demo page's data.

Standard library only.
"""

from __future__ import annotations

import argparse
import html
import json
import re
import sys
from pathlib import Path
from typing import Any

import tomllib

PROJECT = Path(__file__).resolve().parents[1]
REGISTRY = PROJECT / "resources" / "media.toml"
GO = PROJECT / "docs" / "go"
PLAYER = PROJECT / "frontend" / "src" / "player" / "media.generated.ts"

DIRECT = re.compile(r"https?://(?:youtu\.be/|(?:www\.)?youtube\.com/watch\?v=)([\w-]{11})")
ALLOWED = (
    "resources/media.toml",
    "docs/go/",
    "frontend/src/player/media.generated.ts",
    # the demo page's data, written by tools/demo_showcase.py from the songs' own records
    "docs/demo-showcase.js",
    "docs/demo-showcase.md",
    "docs/index.html",
    # designs quote addresses as examples; the records of what was published keep theirs
    "docs/design/",
    "docs/test-reports/",
    "CHANGELOG.md",
    "tools/media_links.py",
    "tests/unit/test_media_links.py",
    "tests/unit/test_demo_showcase.py",
)
SCANNED = (".md", ".ts", ".vue", ".py", ".html", ".json", ".mjs", ".toml")


def registry() -> dict[str, Any]:
    data: dict[str, Any] = tomllib.loads(REGISTRY.read_text(encoding="utf-8"))
    keys = [v["key"] for v in data["video"]]
    if len(keys) != len(set(keys)):
        raise SystemExit("resources/media.toml: a key is given twice")
    for video in data["video"]:
        if not re.fullmatch(r"[a-z0-9-]+", video["key"]) or not re.fullmatch(r"[\w-]{11}", video["youtube"]):
            raise SystemExit(f"resources/media.toml: {video['key']!r} - a key of a-z, 0-9 and -, an id of 11")
    return data


def go_link(data: dict[str, Any], key: str) -> str:
    return f"{data['site']}/go/{key}/"


def series(data: dict[str, Any]) -> list[dict[str, Any]]:
    """The tutorials that belong together, in their order."""
    return sorted((v for v in data["video"] if v.get("series") == "learn"), key=lambda v: v["order"])


def playing(data: dict[str, Any]) -> dict[str, dict[str, Any]]:
    """The video each key plays now: its own, or the one of the series that took its place."""
    now = {v["key"]: v for v in data["video"]}
    now.update({old: v for v in series(data) for old in v.get("replaces", [])})
    return now


def length(video: dict[str, Any]) -> str:
    return f"{video['seconds'] // 60}:{video['seconds'] % 60:02d}"


def _cells(data: dict[str, Any], pictures: str) -> str:
    """The series as a grid, three beside each other: the README's."""
    cells = [
        f'<td width="33%" valign="top"><a href="{go_link(data, v["key"])}"><img src="{pictures}/{v["key"]}.jpg" '
        f'alt="{html.escape(v["title"])}" width="100%" /></a><br /><b><a href="{go_link(data, v["key"])}">'
        f"{html.escape(v['title'])}</a></b> ({length(v)})<br />{html.escape(v['summary'])}</td>"
        for v in series(data)
    ]
    rows = [cells[i : i + 3] for i in range(0, len(cells), 3)]
    return "<table>\n" + "\n".join("<tr>\n" + "\n".join(r) + "\n</tr>" for r in rows) + "\n</table>"


def _site(data: dict[str, Any]) -> str:
    """The series on the demo page: pictures that lead to the videos."""
    items = "\n".join(
        f'      <li><a href="go/{v["key"]}/"><img src="assets/tutorials/{v["key"]}.jpg" alt="" width="640" '
        f'height="360" loading="lazy"><b>{html.escape(v["title"])}</b><span>{length(v)}</span></a></li>'
        for v in series(data)
    )
    return (
        '  <section class="learn" id="learn" aria-labelledby="learn-title">\n    <div class="wrap">\n'
        f'      <h2 id="learn-title">Watch how it is done.</h2>\n      <ul>\n{items}\n      </ul>\n'
        "    </div>\n  </section>"
    )


MARKED = re.compile(r"(<!--videos:([\w,-]+)-->)(.*?)(<!--/videos-->)", re.S)


def with_series(text: str, data: dict[str, Any]) -> str:
    """``text`` with the series in its marked places; without a series it stays as it is."""
    if not series(data):
        return text
    known = {v["key"]: v for v in series(data)}

    def block(m: re.Match[str]) -> str:
        what = m.group(2)
        if what == "readme":
            playlist = next(p["youtube"] for p in data["playlist"] if p["key"] == "tutorials")
            inner = (
                f"\n{_cells(data, 'docs/assets/tutorials')}\n\n**▶ [All of them as a playlist]"
                f"(https://www.youtube.com/playlist?list={playlist})** - in English, with subtitles and chapters; "
                "the narrator's voice is synthetic.\n"
            )
        elif what == "site":
            inner = f"\n{_site(data)}\n"
        else:
            links = [
                f"[{known[k]['title']}]({go_link(data, k)}) ({length(known[k])})"
                for k in what.split(",")
                if k in known
            ]
            if not links:
                return m.group(0)
            inner = f"▶ **{'Video' if len(links) == 1 else 'Videos'}:** " + " · ".join(links)
        return m.group(1) + inner + m.group(4)

    return MARKED.sub(block, text)


def marked_files() -> list[Path]:
    """The pages with a marked place."""
    pages = [
        PROJECT / "README.md",
        PROJECT / "docs" / "index.html",
        *sorted((PROJECT / "docs").rglob("*.md")),
    ]
    return [p for p in pages if "<!--videos:" in p.read_text(encoding="utf-8")]


def go_page(video: dict[str, Any]) -> str:
    url = f"https://youtu.be/{video['youtube']}"
    title = html.escape(f"Plenio · {video['title']}")
    return (
        '<!doctype html><meta charset="utf-8"><meta name="robots" content="noindex">'
        f"<title>{title}</title>\n"
        f'<link rel="canonical" href="{url}">\n'
        f'<meta http-equiv="refresh" content="0; url={url}">\n'
        f"<script>location.replace({json.dumps(url)} + location.hash)</script>\n"
        f'<a href="{url}">{html.escape(video["title"])} on YouTube</a>\n'
    )


def player_module(data: dict[str, Any]) -> str:
    now = playing(data)
    rows = "\n".join(f"  {json.dumps(k)}: {json.dumps(v['youtube'])}," for k, v in now.items())
    learn = "".join(
        "  "
        + json.dumps(
            {k: v[k] for k in ("key", "title", "topic", "where")}
            | {"text": v["summary"], "length": length(v)},
            ensure_ascii=False,
        )
        + ",\n"
        for v in series(data)
    )
    playlists = "\n".join(
        f"  {json.dumps(p['key'])}: {json.dumps(p['youtube'])}," for p in data.get("playlist", [])
    )
    return (
        "// Generated by tools/media_links.py from resources/media.toml - do not edit.\n"
        "/** Every video by its key: the YouTube id it plays (a re-upload changes the registry, not the help). */\n"
        f"export const MEDIA: Record<string, string> = {{\n{rows}\n}}\n\n"
        f"export const PLAYLISTS: Record<string, string> = {{\n{playlists}\n}}\n\n"
        "export interface SeriesVideo {\n  key: string\n  title: string\n  text: string\n  length: string\n"
        "  topic: string\n  where: 'player' | 'comfyui' | 'intro'\n}\n\n"
        "/** The tutorials that belong together, in their order; empty until they are published. */\n"
        f"export const SERIES: SeriesVideo[] = [{chr(10) + learn if learn else ''}]\n"
    )


def wanted_files(data: dict[str, Any]) -> dict[Path, str]:
    files = {GO / key / "index.html": go_page(v) for key, v in playing(data).items()}
    files[PLAYER] = player_module(data)
    if series(data):
        files |= {p: with_series(p.read_bytes().decode(), data) for p in marked_files()}
    return files


def relinked(text: str, data: dict[str, Any]) -> str:
    """``text`` with every direct link of a registered video turned into its go-link."""
    by_id = {v["youtube"]: v["key"] for v in data["video"]}
    return DIRECT.sub(lambda m: go_link(data, by_id[m.group(1)]) if m.group(1) in by_id else m.group(0), text)


def tracked() -> list[Path]:
    """The repository's files as git knows them (tracked or new, not ignored)."""
    import subprocess

    out = subprocess.run(
        ["git", "ls-files", "-z", "--cached", "--others", "--exclude-standard"],
        cwd=PROJECT,
        capture_output=True,
        text=True,
        encoding="utf-8",
        check=True,
        timeout=60,
    ).stdout
    return [PROJECT / name for name in sorted(set(out.split("\0"))) if name and (PROJECT / name).is_file()]


def direct_links() -> list[str]:
    """Files that link a video on YouTube directly, outside the allowed ones."""
    found = []
    for path in tracked():
        rel = path.relative_to(PROJECT).as_posix()
        if path.suffix not in SCANNED or rel.startswith(ALLOWED):
            continue
        if rel.startswith(
            ("web/js/", "plenio/player/static/", "plenio/player/guest_static/", "plenio/third_party/")
        ):
            continue  # builds and vendored code
        text = path.read_text(encoding="utf-8", errors="replace")
        if DIRECT.search(text):
            found.append(rel)
    return found


def main(argv: list[str] | None = None) -> int:
    parser = argparse.ArgumentParser(description=__doc__.split("\n\n")[0])
    mode = parser.add_mutually_exclusive_group(required=True)
    mode.add_argument("--write", action="store_true")
    mode.add_argument("--check", action="store_true")
    args = parser.parse_args(argv)
    data = registry()
    wanted = wanted_files(data)
    known = {GO / v["key"] / "index.html" for v in data["video"]}
    gone = [p for p in GO.glob("*/index.html") if p not in known] if GO.is_dir() else []
    stale = [p for p, text in wanted.items() if not p.exists() or p.read_bytes().decode() != text]
    if args.write:
        for path in stale:
            path.parent.mkdir(parents=True, exist_ok=True)
            path.write_bytes(wanted[path].encode())
        for path in gone:
            path.unlink()
            path.parent.rmdir()
        relinked_files = 0
        for name in ("README.md", "docs", "frontend/src", "plenio", "SECURITY.md"):
            root = PROJECT / name
            for path in [root] if root.is_file() else sorted(root.rglob("*")):
                rel = path.relative_to(PROJECT).as_posix()
                if not path.is_file() or path.suffix not in SCANNED or rel.startswith(ALLOWED):
                    continue
                text = path.read_bytes().decode()
                new = relinked(text, data)
                if new != text:
                    path.write_bytes(new.encode())
                    relinked_files += 1
        print(
            f"media: {len(stale)} generated file(s) written, {len(gone)} removed, {relinked_files} relinked"
        )
        return 0
    problems = [f"{p.relative_to(PROJECT).as_posix()}: not as resources/media.toml says" for p in stale]
    problems += [f"{p.relative_to(PROJECT).as_posix()}: no video of that key any more" for p in gone]
    problems += [
        f"{rel}: links YouTube directly - link the video's go-link (resources/media.toml)"
        for rel in direct_links()
    ]
    for problem in problems:
        print(problem, file=sys.stderr)
    if problems:
        print("run python tools/media_links.py --write", file=sys.stderr)
    return 1 if problems else 0


if __name__ == "__main__":
    raise SystemExit(main())
