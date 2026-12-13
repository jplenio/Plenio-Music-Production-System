"""ACE Score and ACE Render Input: the score's way in and the approved documents' way to the encoder."""

from __future__ import annotations

from pathlib import Path
from types import SimpleNamespace

import pytest

from tests.unit.test_ace_plan import ACE_SCORE, PLAN

pytestmark = pytest.mark.comfy
LYRICS = "[Verse]\nTurning slowly in the kitchen light\n"


def nodes(comfy_path: Path) -> SimpleNamespace:
    from plenio.comfy.nodes import ace

    return SimpleNamespace(score=ace.PlenioAceScore, render=ace.PlenioAceRender, captions=ace.CAPTIONS)


def test_the_generated_score_goes_in_without_its_blank_line_and_comes_out_with_it(comfy_path: Path) -> None:
    n = nodes(comfy_path)
    score, plan = n.score.execute(ACE_SCORE, "<think>\n" + PLAN + "</think>").result
    assert score == ACE_SCORE.rstrip("\n") + "\n" and plan == PLAN.strip()
    abc, plan_out, caption, lyrics, duration = n.render.execute(
        score, plan, "Folk waltz", LYRICS, 21.32
    ).result
    assert abc == ACE_SCORE  # byte for byte as ACE wrote it
    # the take lasts the plan's duration (40 s), not the sheet's fallback
    assert plan_out == plan and caption == "Folk waltz" and lyrics == LYRICS and duration == 40.0


def test_without_a_plan_ace_score_writes_one_from_the_score(comfy_path: Path) -> None:
    n = nodes(comfy_path)
    _, plan = n.score.execute(ACE_SCORE, "", "Folk waltz").result
    # the score's own length when no duration is given: 21 beats at 128 BPM = 9.84 s
    assert plan == "bpm: 128\ncaption: Folk waltz\nduration: 9.84\nkeyscale: B♭ major\ntimesignature: 3\n"
    _, plan = n.score.execute(ACE_SCORE, "  ", "Folk waltz", 90.0).result
    assert "duration: 90\n" in plan


def test_an_empty_score_or_plan_stops_before_the_render(comfy_path: Path) -> None:
    from plenio.core.errors import PlenioValidationError

    n = nodes(comfy_path)
    with pytest.raises(PlenioValidationError, match="score is empty"):
        n.render.execute("", PLAN, "c", LYRICS, 30.0)
    with pytest.raises(PlenioValidationError, match="plan is empty"):
        n.render.execute(ACE_SCORE, " ", "c", LYRICS, 30.0)
    with pytest.raises(PlenioValidationError, match="not valid YAML"):
        n.render.execute(ACE_SCORE, "bpm: [1,", "c", LYRICS, 30.0)


def test_lyrics_past_the_limit_stop_the_run_instead_of_being_cut(comfy_path: Path) -> None:
    from plenio.core.errors import PlenioValidationError

    n = nodes(comfy_path)
    long = "[Verse]\n" + "a line that is sung here\n" * 200
    with pytest.raises(PlenioValidationError) as raised:
        n.render.execute(ACE_SCORE, PLAN, "c", long, 30.0)
    assert any("Verse" in d["message"] for d in raised.value.diagnostics)


def test_reconciliation_is_asked_for_never_silent(comfy_path: Path) -> None:
    n = nodes(comfy_path)
    stale = PLAN.replace("bpm: 128", "bpm: 90")
    _, kept, *_ = n.render.execute(ACE_SCORE, stale, "Dark synth pop", LYRICS, 30.0).result
    assert "bpm: 90" in kept and "rises into" in kept
    _, followed, *_ = n.render.execute(
        ACE_SCORE, stale, "Dark synth pop", LYRICS, 30.0, plan_follows_score=True, caption_from=n.captions[1]
    ).result
    assert "bpm: 128" in followed and "caption: Dark synth pop" in followed and "mood: tender" in followed
