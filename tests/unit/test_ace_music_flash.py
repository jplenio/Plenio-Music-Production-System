"""ACE Music v1 Flash rules: the host's prompt blocks, budgets and document checks."""

from __future__ import annotations

from plenio.core.engines import ENGINES, rules_for
from plenio.core.engines import ace_music_flash as ace


class FakeTokenizer:
    """One token per character: the limits become easy to reach in a test."""

    def prompt_tokens(self, text: str) -> int:
        return len(text)


def test_the_engine_is_registered_under_its_own_id() -> None:
    assert rules_for("ace_music_flash") is ace
    assert ENGINES[ace.ENGINE_ID] is ace
    assert "ace" not in ENGINES and "ace_step" not in ENGINES


def test_the_user_block_mirrors_the_host() -> None:
    assert ace.user_block("  Pop  ", " [Verse]\n  la la  \n") == "# Caption\nPop\n\n# Lyric\n[Verse]\nla la\n"
    assert ace.user_block("Pop", "[Intro]\n\n[Outro]") == "# Caption\nPop\n\n# Lyric\n[Instrumental]\n"
    assert ace.user_block("Pop", "") == "# Caption\nPop\n\n# Lyric\n[Instrumental]\n"


def test_tags_only_is_an_instrumental() -> None:
    assert ace.is_instrumental("[Intro]\n[Solo]")
    assert not ace.is_instrumental("[Verse]\nla")


def test_an_overflowing_block_is_an_error_naming_the_cut_section() -> None:
    lyrics = "[Verse]\n" + "a few words here\n" * 120 + "\n[Chorus]\n" + "the final chorus line\n" * 100
    findings, result = ace.check_budget("Pop", lyrics)
    assert result.user_chars > ace.USER_BLOCK_CHARS
    errors = [f for f in findings if f.severity == "error" and f.where == "budget"]
    assert errors and "Chorus" in errors[0].message
    assert result.cut_section == "Chorus"


def test_a_block_that_fits_has_no_budget_error() -> None:
    findings, result = ace.check_budget("Pop", "[Verse]\nla la la\n")
    assert result.remaining_chars > 0
    assert not [f for f in findings if f.severity == "error"]


def test_exact_lyric_tokens_over_the_limit_are_an_error() -> None:
    lyrics = "[Verse]\n" + "x" * 2100
    findings, result = ace.check_budget("Pop", lyrics, FakeTokenizer())
    assert result.exact and result.lyric_tokens > ace.LYRIC_TOKENS
    assert any(f.severity == "error" and "music model" in f.message for f in findings)


def test_render_ceiling_stays_in_the_host_range_on_its_step() -> None:
    assert ace.render_ceiling(None) == ace.DEFAULT_MAX_SECONDS
    assert ace.render_ceiling(10_000) == ace.MAX_SECONDS
    assert ace.render_ceiling(0.01) == ace.MIN_SECONDS
    assert ace.render_ceiling(30.03) == 30.04
    assert ace.SCORE_SLACK > 1.05  # measured nominal lengths: up to +5 % over the planned duration


def test_caption_with_tags_or_abc_is_refused() -> None:
    assert any(f.severity == "error" for f in ace.check_style("[Verse]\nPop", instrumental=False))
    assert any(f.severity == "error" for f in ace.check_style("X:1\nK:C", instrumental=False))
    assert any(f.severity == "error" for f in ace.check_style("  ", instrumental=False))
    assert not [
        f for f in ace.check_style("Warm indie pop, 96 BPM", instrumental=False) if f.severity == "error"
    ]


def test_repeat_marks_are_flagged() -> None:
    findings = ace.check_lyrics("[Chorus]\nsing it again (x2)\n", instrumental=False)
    assert any("in full" in f.message for f in findings)


def test_native_sampling_is_the_hosts_baseline() -> None:
    assert ace.SAMPLING_DEFAULTS["plan"]["temperature"] == 1.0
    assert ace.SAMPLING_DEFAULTS["abc"] == {
        "temperature": 0.7,
        "top_k": 30,
        "top_p": 0.9,
        "repetition_penalty": 1.005,
        "penalty_window": 100,
    }
    assert ace.SAMPLING_DEFAULTS["music"]["repetition_penalty"] == 1.2
    assert ace.NATIVE_RENDER == {
        "steps": 15,
        "cfg": 1.0,
        "sampler_name": "ab3",
        "scheduler": "simple",
        "denoise": 1.0,
    }


def test_validation_reports_the_budget() -> None:
    result = ace.validate_documents(
        {"style": "Warm pop", "lyrics": "[Verse]\nla la\n"},
        instrumental=False,
        tokenizer=None,
        max_seconds=60,
    )
    assert result.budget is not None and result.score_seconds == 60.0
    assert "characters" in ace.describe_budget(result.to_dict()["budget"])


def test_the_score_sheet_checks_score_and_plan_and_takes_the_scores_length() -> None:
    from tests.unit.test_ace_plan import ACE_SCORE, PLAN

    result = ace.validate_documents(
        {"style": "Folk waltz", "lyrics": "[Verse]\nla\n", "score": ACE_SCORE, "plan": PLAN},
        instrumental=False,
        tokenizer=None,
        max_seconds=8,
        check=("score", "plan"),
    )
    assert not [f for f in result.findings if f.severity == "error"]
    # the render takes the plan's 40 s (not the brief's 8 s); the score's 21 * 60 / 128 = 9.84 s fit
    assert not any("would be cut" in f.message for f in result.findings)
    assert result.score_seconds == 40.0


def test_the_render_takes_the_plans_duration_and_warns_when_the_score_is_longer() -> None:
    from plenio.core import ace_plan
    from tests.unit.test_ace_plan import ACE_SCORE, PLAN

    short = ace_plan.set_field(PLAN, "duration", 5)
    assert ace.render_seconds(short, 60) == 5.0
    assert ace.render_seconds("bpm: 90\n", 60) == 60.0
    assert ace.render_seconds("not: [valid", None) == ace.DEFAULT_MAX_SECONDS
    result = ace.validate_documents(
        {"score": ACE_SCORE, "plan": short},
        instrumental=False,
        tokenizer=None,
        max_seconds=60,
        check=("score",),
    )
    assert any("would be cut" in f.message for f in result.findings)
    assert result.score_seconds == 5.0


def test_an_empty_score_or_plan_is_an_error_in_the_score_sheet() -> None:
    result = ace.validate_documents(
        {"score": "", "plan": ""}, instrumental=False, tokenizer=None, check=("score", "plan")
    )
    assert {f.where for f in result.findings if f.severity == "error"} == {"score", "plan"}
