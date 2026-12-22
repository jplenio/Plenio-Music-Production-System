"""The style choice's covers fit the style templates (``tools/style_covers.py``)."""

from __future__ import annotations

import re
import subprocess
import sys
from pathlib import Path

PROJECT = Path(__file__).resolve().parents[2]


def test_every_style_has_its_cover_and_the_lists_are_up_to_date() -> None:
    done = subprocess.run(  # noqa: S603 - the project's own tool
        [sys.executable, "tools/style_covers.py", "--check"], cwd=PROJECT, capture_output=True, text=True
    )
    assert done.returncode == 0, done.stdout + done.stderr


def test_every_style_has_its_sample() -> None:
    """*Listen* plays ``docs/assets/samples/<id>.webm`` from the project's page."""
    done = subprocess.run(  # noqa: S603 - the project's own tool
        [sys.executable, "tools/style_samples.py", "--check"], cwd=PROJECT, capture_output=True, text=True
    )
    assert done.returncode == 0, done.stdout + done.stderr


def test_the_demo_page_opens_at_the_style_a_link_names() -> None:
    """*Whole song* links ``#style=<id>``: the ids are the demo page's own."""
    site = (PROJECT / "docs" / "assets" / "site" / "site.js").read_text(encoding="utf-8")
    pattern = re.search(r"/\^#style=(\(\[.*?\]\+\))\$/", site)
    assert pattern and "hashchange" in site
    ids = re.findall(r'"id":"([^"]+)"', (PROJECT / "docs" / "demo-251.js").read_text(encoding="utf-8"))
    assert len(ids) == 250 and all(re.fullmatch(pattern.group(1).replace("\\w/-", r"\w/\-"), i) for i in ids)
