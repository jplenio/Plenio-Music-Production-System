"""The ABC composer of the YuE2 workflows (2.5): which composer runs, how often, and what reaches YuE2."""

from __future__ import annotations

from pathlib import Path
from typing import Any

import pytest

from tests.unit.test_ace_plan import ACE_SCORE

ACE = "ACE Music v1 Flash"


@pytest.fixture
def ace_calls(comfy_path: Path, monkeypatch: pytest.MonkeyPatch) -> list[tuple[Any, ...]]:
    """A counter in place of ACE Music: what it was asked for; it answers with a native score and a plan."""
    from plenio.comfy import host

    calls: list[tuple[Any, ...]] = []

    def compose(
        caption: str, lyrics: str, duration: float, seed: int, loop_depth: int = 2, sampling: Any = None
    ) -> tuple[str, str, dict[str, Any]]:
        calls.append((caption, lyrics, duration, seed))
        loops.append(loop_depth)
        samplings.append(sampling)
        return ACE_SCORE, "bpm: 128\nduration: 60\n", {"checkpoint": host.ACE_CHECKPOINT}

    loops.clear()
    samplings.clear()
    monkeypatch.setattr(host, "ace_compose", compose)
    monkeypatch.setattr(host, "ace_unavailable", lambda: "")
    return calls


loops: list[int] = []
samplings: list[Any] = []


def composer() -> Any:
    from plenio.comfy.nodes.composer import PlenioAbcComposer

    return PlenioAbcComposer


def test_yue2_by_default_asks_for_yue2s_plan_and_never_for_ace(ace_calls: list[tuple[Any, ...]]) -> None:
    node = composer()
    # a saved value that is absent or unknown (an older workflow) means YuE2
    assert node.check_lazy_status(yue2_score=None) == ["yue2_score"]
    assert node.check_lazy_status(composer="", yue2_score=None) == ["yue2_score"]
    out = node.execute(composer="YuE2", style="pop", lyrics="[verse]\nla", seed=7, yue2_score="X:1\n")
    assert out.result[0] == "X:1\n" and ace_calls == []
    assert out.result[1].data == {"composer": "YuE2", "engine": "yue2", "seed": 7}
    assert "Score by YuE2 · Audio by YuE2" in out.ui["plenio_summary"][0]["markdown"]


def test_ace_writes_the_score_once_and_yue2s_planner_is_never_asked(ace_calls: list[tuple[Any, ...]]) -> None:
    node = composer()
    assert node.check_lazy_status(composer=ACE, yue2_score=None) == []
    lyrics = "[verse]\nUnchanged  words\n"
    out = node.execute(composer=ACE, style="  warm\nindie pop  ", lyrics=lyrics, seed=42, seconds=95.0)
    assert ace_calls == [("warm indie pop", lyrics, 95.0, 42)]  # caption on one line, lyrics untouched
    assert out.result[0] == ACE_SCORE.rstrip("\n") + "\n"  # the YuE2 path keeps one final line break
    data = out.result[1].data
    assert data["composer"] == ACE and data["engine"] == "ace_music_flash" and data["seed"] == 42
    assert data["plan"].startswith("bpm: 128") and data["model"]["checkpoint"].startswith(
        "ace_music_v1_flash"
    )
    assert "Score by ACE Music v1 Flash · Audio by YuE2" in out.ui["plenio_summary"][0]["markdown"]
    # without the brief's length (an older link): a standard song
    composer().execute(composer=ACE, style="pop", lyrics=lyrics, seed=1)
    assert ace_calls[-1][2] == 180.0


def test_an_ace_score_yue2_cannot_read_stops_with_the_bar(
    comfy_path: Path, monkeypatch: pytest.MonkeyPatch
) -> None:
    from plenio.comfy import host
    from plenio.core.errors import PlenioValidationError

    monkeypatch.setattr(host, "ace_compose", lambda *a: ("X:1\nK:C\nnot abc\n\n", "", {}))
    monkeypatch.setattr(
        host, "ace_unavailable", lambda: ""
    )  # set up: a bad score stops, YuE2 does not stand in
    with pytest.raises(PlenioValidationError) as error:
        composer().execute(composer=ACE, style="pop", lyrics="la", seed=1)
    assert error.value.hint


def test_ace_is_the_default_and_its_loop_comes_from_the_brief(ace_calls: list[tuple[Any, ...]]) -> None:
    """2.5: the templates choose ACE; the ABC loop reaches ACE and the record (3 when a saved workflow has none)."""
    from plenio.comfy.nodes.composer import PlenioComposerChoice
    from plenio.core import composer as rules

    assert rules.PREFERRED == ACE
    for node in (composer(), PlenioComposerChoice):
        options = node.define_schema().inputs[0]
        assert options.default == ACE
    out = composer().execute(composer=ACE, style="pop", lyrics="la", seed=3, abc_loop=4)
    assert loops == [4] and out.result[1].data["loop"] == 4
    assert "loop 4" in out.ui["plenio_summary"][0]["markdown"]
    composer().execute(composer=ACE, style="pop", lyrics="la", seed=3)
    composer().execute(composer=ACE, style="pop", lyrics="la", seed=3, abc_loop=99)
    assert loops == [4, 3, 6]


def test_the_briefs_creativity_reaches_aces_plan_and_score_and_the_record(
    ace_calls: list[tuple[Any, ...]],
) -> None:
    """50 - also for a block saved without it - is ACE's own sampling; below it steadier, above it freer."""
    from plenio.core.creativity import Sampling

    composer().execute(composer=ACE, style="pop", lyrics="la", seed=3)
    composer().execute(composer=ACE, style="pop", lyrics="la", seed=3, creativity=0)
    out = composer().execute(composer=ACE, style="pop", lyrics="la", seed=3, creativity=200)
    own, steady, free = samplings
    assert own == {"plan": Sampling(1.0, 0.9, 30), "abc": Sampling(0.7, 0.9, 30)}
    for stage in ("plan", "abc"):
        assert steady[stage].temperature < own[stage].temperature < free[stage].temperature
        assert steady[stage].top_k < own[stage].top_k < free[stage].top_k
    assert out.result[1].data["sampling"]["abc"] == {"temperature": 0.95, "top_p": 0.955, "top_k": 60}
    assert "creativity 200" in out.ui["plenio_summary"][0]["markdown"]


def test_the_sampling_goes_into_the_native_nodes_fields(comfy_path: Path) -> None:
    from plenio.comfy import host
    from plenio.core.creativity import Sampling

    given = {"plan": Sampling(0.8, 0.85, 20), "abc": Sampling(0.55, 0.86, 21)}
    assert host._ace_sampling("abc", given) == {
        "abc_temperature": 0.55,
        "abc_top_p": 0.86,
        "abc_top_k": 21,
    }
    assert host._ace_sampling("plan", given)["plan_temperature"] == 0.8
    assert host._ace_sampling("abc", None) == {}  # ACE's own


def test_where_ace_is_not_set_up_yue2_writes_the_score_and_says_why(
    comfy_path: Path, monkeypatch: pytest.MonkeyPatch
) -> None:
    """No checkpoint, or a ComfyUI without ACE Music: YuE2's score, a yellow line, the reason in the record."""
    from plenio.comfy import host
    from plenio.comfy.nodes.composer import PlenioComposerChoice

    monkeypatch.setattr(host, "ace_unavailable", lambda: "download it in Plenio Setup")
    monkeypatch.setattr(host, "ace_compose", lambda *a: pytest.fail("ACE must not run"))
    node = composer()
    assert node.check_lazy_status(composer=ACE, yue2_score=None) == ["yue2_score"]
    out = node.execute(composer=ACE, style="pop", lyrics="la", seed=7, yue2_score="X:1\n")
    assert out.result[0] == "X:1\n"
    assert out.result[1].data["composer"] == "YuE2" and "Plenio Setup" in out.result[1].data["fallback"]
    assert out.ui["plenio_summary"][0]["status"] == "warning"
    choice = PlenioComposerChoice.execute(composer=ACE)
    line = choice.ui["plenio_summary"][0]
    assert line["status"] == "warning" and "YuE2 writes the score" in line["markdown"]


def test_without_ace_the_error_says_what_to_do(comfy_path: Path) -> None:
    """A ComfyUI without ACE Music, or without its checkpoint: an actionable error, never another composer."""
    from plenio.comfy import host
    from plenio.core.errors import PlenioModelError

    with pytest.raises(PlenioModelError) as error:
        host.ace_compose("pop", "la", 30.0, 1)
    assert "ABC composer to YuE2" in (error.value.hint or "")


def test_the_second_plan_comes_from_the_same_composer_and_is_recorded(
    ace_calls: list[tuple[Any, ...]], monkeypatch: pytest.MonkeyPatch
) -> None:
    from types import SimpleNamespace

    from plenio.comfy.nodes import song_form as node
    from plenio.comfy.nodes.song_form import PlenioMatchSongForm
    from plenio.core.reports import Report, Status

    # a first plan that does not fit: the second plan is asked for together with who wrote it
    monkeypatch.setattr(
        node, "_first", lambda score, lyrics: SimpleNamespace(category="differs", quality=0.0)
    )
    wanted = PlenioMatchSongForm.check_lazy_status(
        score="x", lyrics="y", alternative=None, alternative_composer=None
    )
    assert wanted == ["alternative", "alternative_composer"]
    # a workflow saved before 2.5 (no composer inputs): only the plan, as before
    assert PlenioMatchSongForm.check_lazy_status(score="x", lyrics="y", alternative=None) == ["alternative"]
    # the second composer gets the next seed and the same choice: ACE once more, YuE2's planner still never
    second = composer().execute(composer=ACE, style="pop", lyrics="la", seed=6)
    assert [call[3] for call in ace_calls] == [6] and second.result[1].data["seed"] == 6
    monkeypatch.undo()
    first = Report("composer", Status.OK, "", (), {"composer": ACE, "engine": "ace_music_flash", "seed": 5})
    out = PlenioMatchSongForm.execute(score="", lyrics="", composer=first)
    assert out.result[1].data["composer"]["seed"] == 5
    # without composer reports (a workflow saved before 2.5) nothing changes
    assert "composer" not in PlenioMatchSongForm.execute(score="", lyrics="").result[1].data


def test_an_ace_score_brings_aces_licence_into_the_record() -> None:
    from plenio.core import composer as rules
    from plenio.core.engines import ENGINES

    sheet = {"kind": "song_sheet", "data": {"song_form": {"composer": {"engine": "ace_music_flash"}}}}
    assert rules.engines_used([sheet, {"kind": "x"}]) == {"ace_music_flash"}
    assert "acemusic.ai" in ENGINES["ace_music_flash"].LICENCE
    assert rules.engines_used([{"data": {"song_form": {}}}]) == set()
