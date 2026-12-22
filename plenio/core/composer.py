"""The ABC composer of the YuE2 workflows (2.5): who writes the score that YuE2 then performs.

ACE Music v1 Flash writes it (the templates' choice: its scores are the better ones), or YuE2 plans it itself, as
before 2.5 - only the score crosses into the YuE2 path, which renders every take. ACE's plan stays in the
provenance; its music tokens, conditioning, sampler and decoder are never used here. Where ACE cannot run - a
ComfyUI without its nodes, no checkpoint - YuE2 writes the score and the run says so.
"""

from __future__ import annotations

import re
from collections.abc import Mapping, Sequence
from dataclasses import asdict
from typing import Any

from . import ace_plan
from .creativity import Sampling
from .engines import ace_music_flash as ace

YUE2 = "YuE2"
ACE = "ACE Music v1 Flash"
CHOICES: tuple[str, ...] = (YUE2, ACE)
DEFAULT = YUE2
"""What an absent or unknown saved value means: a workflow from before the ABC composer planned with YuE2."""
PREFERRED = ACE
"""The templates' and a new node's choice (2.5): ACE writes the score where it can run."""
ENGINE_OF = {YUE2: "yue2", ACE: ace.ENGINE_ID}
"""The engine id of each composer (the record's provenance; the licence of ACE comes with its id)."""

LABEL = "ABC composer"
HELPER = "Choose who writes the notes. YuE2 always renders the audio."
LOCKED = "Using your existing score. Change the composer for the next new score."
KEPT = "A score you already have stays in use: the choice counts for the next new score."
"""The same as an explanation, for the nodes' descriptions."""
DEFAULT_SECONDS = 180.0
"""The length ACE plans for when the workflow gives none (an older brief): a standard song."""


def choice(value: Any) -> str:
    """The composer a saved value names: absent, empty or unknown values mean YuE2 (old workflows)."""
    return value if value in CHOICES else DEFAULT


CREDIT = "[ACE Music](https://acemusic.ai)"
"""The visible link ACE Music v1 Flash's licence asks for wherever its model works (Markdown)."""


def summary(composer: str) -> str:
    """The active summary: who wrote the score, who performs it - with ACE Music's link when ACE wrote it."""
    chosen = choice(composer)
    return f"Score by {chosen} · Audio by YuE2" + (f" · {CREDIT}" if chosen == ACE else "")


def fallback_note(reason: str) -> str:
    """Why YuE2 wrote the score although ACE was chosen: ``reason`` says what to do (update ComfyUI, download)."""
    return f"ACE Music v1 Flash is not set up here ({reason}) - YuE2 wrote the score"


def caption(style: str) -> str:
    """ACE's caption from the YuE2 style: the same words, on one line (the style document itself is unchanged)."""
    return re.sub(r"\s+", " ", style).strip()


def seconds(value: Any) -> float:
    """The length ACE plans for: the brief's target, or a standard song."""
    try:
        number = float(value)
    except (TypeError, ValueError):
        return DEFAULT_SECONDS
    return number if number > 0 else DEFAULT_SECONDS


def provenance(
    composer: str,
    *,
    seed: int,
    duration: float | None = None,
    plan: str = "",
    model: Mapping[str, Any] | None = None,
    loop: int | None = None,
    sampling: Mapping[str, Sampling] | None = None,
    fallback: str = "",
) -> dict[str, Any]:
    """Where the score came from, for the release record: the composer, its engine id, the seed and, for ACE,
    its loop depth, the sampling of its plan and its score (``plan`` and ``abc``), the plan it wrote and the
    model's identity; ``fallback`` says why YuE2 wrote a score that ACE was chosen for."""
    data: dict[str, Any] = {
        "composer": choice(composer),
        "engine": ENGINE_OF[choice(composer)],
        "seed": int(seed),
    }
    if loop is not None:
        data["loop"] = int(loop)
    if sampling:
        data["sampling"] = {stage: asdict(values) for stage, values in sampling.items()}
    if duration is not None:
        data["duration"] = duration
    if plan:
        data["plan"] = plan
    if model:
        data["model"] = dict(model)
    if fallback:
        data["fallback"] = fallback
    return data


def engines_used(reports: Sequence[Mapping[str, Any]]) -> set[str]:
    """Engine ids of the composers that wrote a score in these reports (the Song Sheet's song-form data)."""
    found: set[str] = set()
    for report in reports:
        data = report.get("data") if isinstance(report, Mapping) else None
        form = data.get("song_form") if isinstance(data, Mapping) else None
        composer = form.get("composer") if isinstance(form, Mapping) else None
        engine = composer.get("engine") if isinstance(composer, Mapping) else None
        if isinstance(engine, str):
            found.add(engine)
    return found


def from_reports(reports: Sequence[Mapping[str, Any]]) -> dict[str, Any]:
    """Where the song's score came from (``provenance``'s mapping), as the last report that has it says; empty
    for a song made before the ABC composer, or with no composer (a cover keeps its transcription)."""
    found: dict[str, Any] = {}
    for report in reports:
        data = report.get("data") if isinstance(report, Mapping) else None
        form = data.get("song_form") if isinstance(data, Mapping) else None
        composer = form.get("composer") if isinstance(form, Mapping) else None
        if isinstance(composer, Mapping) and isinstance(composer.get("composer"), str):
            found = dict(composer)
    return found


def for_yue2(abc: str) -> str:
    """ACE's score as the YuE2 path keeps it (the dialect is the same; ACE ends with a blank line)."""
    return ace_plan.abc_in(abc)
