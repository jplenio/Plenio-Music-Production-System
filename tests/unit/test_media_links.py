"""Links that never break (phase D2, MP 6): every video by its key in resources/media.toml; nothing links YouTube
directly outside the registry and what is generated from it."""

from __future__ import annotations

import re
from pathlib import Path
from typing import Any

import media_links
import pytest
import tomllib
import tutorials

ROOT = Path(__file__).resolve().parents[2]


def test_the_generated_files_are_current_and_nothing_links_youtube_directly() -> None:
    assert media_links.main(["--check"]) == 0, "run python tools/media_links.py --write"


def test_one_id_changed_in_the_registry_changes_the_go_page_and_the_players_list_only() -> None:
    data = media_links.registry()
    video = next(v for v in data["video"] if v["key"] == "tutorial-1-yue2-song")
    before = media_links.wanted_files(data)
    video["youtube"] = "AAAAAAAAAAA"
    after = media_links.wanted_files(data)
    changed = {p.relative_to(ROOT).as_posix() for p in before if before[p] != after[p]}
    assert changed == {"docs/go/tutorial-1-yue2-song/index.html", "frontend/src/player/media.generated.ts"}
    assert "https://youtu.be/AAAAAAAAAAA" in after[media_links.GO / "tutorial-1-yue2-song" / "index.html"]
    # the docs link the go-link, which does not change
    assert media_links.relinked("https://youtu.be/AAAAAAAAAAA", data).endswith("/go/tutorial-1-yue2-song/")


def test_every_tutorial_of_the_players_help_is_registered_and_has_its_picture() -> None:
    data = media_links.registry()
    registered = {v["key"]: v for v in data["video"]}
    readme = (ROOT / "README.md").read_text(encoding="utf-8")
    learn = media_links.series(data)
    if learn:  # the series took the older tutorials' places
        for video in learn:
            assert (ROOT / "docs" / "assets" / "tutorials" / f"{video['key']}.jpg").is_file(), video["key"]
            assert f"/go/{video['key']}/" in readme
        return
    help_ts = (ROOT / "frontend" / "src" / "player" / "help.ts").read_text(encoding="utf-8")
    keys = re.findall(r"\{ key: '([\w-]+)'", help_ts)
    assert len(keys) == 14 and set(keys) <= set(registered)
    for key in keys:
        if registered[key]["kind"] == "tutorial":
            assert (ROOT / "assets" / "media" / f"{key}.jpg").is_file(), key
    # the README's tutorial table links every tutorial by its go-link
    assert all(f"/go/{k}/" in readme for k in keys if registered[k]["kind"] == "tutorial")


VIDEO = {
    "key": "learn-brief",
    "short": "Every knob, by ear",
    "order": 2,
    "seconds": 151.4,
    "summary": 'One idea, "sung" again & again.',
    "topic": "make",
    "where": "comfyui",
    "replaces": ["tutorial-1-yue2-song"],
    "youtube": "BBBBBBBBBBB",
    "picture": "knobs.png",
}


def _with(*videos: dict[str, Any]) -> dict[str, Any]:
    """The registry as it would be with ``videos`` and nothing else of the series."""
    text = media_links.REGISTRY.read_text(encoding="utf-8")
    parts = [p for p in re.split(r"(?=^\[\[)", text, flags=re.M) if 'series = "learn"' not in p]
    data: dict[str, Any] = tomllib.loads(tutorials.registered("".join(parts), list(videos)))
    return data


def test_a_new_tutorial_takes_the_place_of_the_older_ones() -> None:
    data = _with(
        VIDEO,
        {
            **VIDEO,
            "key": "learn-setup",
            "short": "Setup",
            "order": 1,
            "replaces": [],
            "youtube": "CCCCCCCCCCC",
        },
    )
    assert [v["key"] for v in media_links.series(data)] == ["learn-setup", "learn-brief"]
    files = {p.relative_to(ROOT).as_posix(): t for p, t in media_links.wanted_files(data).items()}
    # its own go-link and the older one lead to it; an address of the old video still finds its key
    assert all(
        "youtu.be/BBBBBBBBBBB" in files[f"docs/go/{k}/index.html"]
        for k in ("learn-brief", "tutorial-1-yue2-song")
    )
    assert '"tutorial-1-yue2-song": "BBBBBBBBBBB"' in files["frontend/src/player/media.generated.ts"]
    assert '"length": "2:31"' in files["frontend/src/player/media.generated.ts"]
    # the README and the demo page show both, the guide's page of the template the one that belongs to it
    assert files["README.md"].count("docs/assets/tutorials/learn-") == 2
    assert "One idea, &quot;sung&quot; again &amp; again." in files["README.md"]
    assert files["docs/index.html"].index("learn-setup.jpg") < files["docs/index.html"].index(
        "learn-brief.jpg"
    )
    assert "[Every knob, by ear](" in files["docs/user/paths/yue2-song.md"]
    assert "Tutorial 1 · YuE2 · Song" not in files["docs/user/paths/yue2-song.md"]
    # what is written once stays as it is written
    page = files["docs/user/paths/yue2-song.md"]
    assert media_links.with_series(page, data) == page


def test_without_the_series_every_marked_place_keeps_its_text() -> None:
    data = _with()
    assert all(
        media_links.with_series(p.read_text(encoding="utf-8"), data) == p.read_text(encoding="utf-8")
        for p in media_links.marked_files()
    )


def test_a_tutorial_shown_again_replaces_its_entry_and_an_unknown_older_key_is_refused() -> None:
    text = tutorials.registered(
        'site = "x"\n\n[[video]]\nkey = "tutorial-1-yue2-song"\ntitle = "Old"\nyoutube = "AAAAAAAAAAA"\nkind = "tutorial"\n',
        [VIDEO],
    )
    again = tutorials.registered(text, [{**VIDEO, "youtube": "DDDDDDDDDDD"}])
    assert again.count('key = "learn-brief"') == 1 and "DDDDDDDDDDD" in again and "BBBBBBBBBBB" not in again
    with pytest.raises(SystemExit, match="no such key"):
        tutorials.registered(text, [{**VIDEO, "replaces": ["tutorial-99"]}])


def test_a_private_video_is_not_shown() -> None:
    with pytest.raises(SystemExit, match="not public"):
        tutorials.write([VIDEO], public=lambda _id: False)
