"""ACE Music v1 Flash: the score's way in and out, and the YAML plan (core/ace_plan.py).

The score below is invented in the form ACE Music writes (the native two-voice ABC with a blank line at the
end): a pickup of rests, ties across a bar line, accidentals across octaves, chord symbols, three sections.
"""

from __future__ import annotations

from fractions import Fraction

import pytest

from plenio.core import ace_plan
from plenio.core.errors import PlenioValidationError
from plenio.core.score import edit
from plenio.core.score import model as score_model
from plenio.third_party import yue2_abc_tools as upstream

ACE_SCORE = (
    "X:1\nT:\nM:3/4\nL:1/32\nQ:1/4=128\n"
    'V: Vocal clef=treble name="Vocal Melody" snm="Vocal"\n'
    'V: Ins clef=treble name="Ins Melody" snm="Inst."\n'
    "K:Bb\n"
    "% intro\n"
    "V: Vocal\n"
    '"Bb"z24|"F"z16f8|\n'
    "V: Ins\n"
    "B8d8f8|c8e8=e8|\n"
    "% verse\n"
    "V: Vocal\n"
    '"Bb"^c8d8f8-|"Gm"f8g8^c\'8|"Eb"b16z8|\n'
    "V: Ins\n"
    "Z3|\n"
    "% outro\n"
    "V: Vocal\n"
    '"F"a24-|"Bb"a8z16|\n'
    "V: Ins\n"
    "Z2|\n"
    "\n"
)
PLAN = (
    "bpm: 128\n"
    "caption: A folk waltz with accordion and fiddle and a warm female vocal\n"
    "  that rises into a singalong chorus.\n"
    "duration: 40\n"
    "keyscale: B♭ major\n"
    "timesignature: 3\n"
    "mood: tender\n"
)


def events(text: str) -> set[tuple[object, ...]]:
    parsed = upstream.parse(text)
    found: set[tuple[object, ...]] = set()
    for voice in upstream.VOICES:
        found |= {
            ("note", voice, onset, duration, pitch) for onset, pitch, duration in parsed.voices[voice].notes
        }
        found |= {("chord", voice, onset, name) for onset, name in parsed.voices[voice].chords}
        found |= {("bar", voice, start, length, meter) for start, length, meter in parsed.voices[voice].bars}
    return found


def test_the_native_ending_is_refused_by_the_parser_and_kept_apart() -> None:
    with pytest.raises(upstream.AbcError):
        upstream.parse(ACE_SCORE)
    kept = ace_plan.abc_in(ACE_SCORE)
    assert kept.endswith("|\n") and not kept.endswith("\n\n")
    upstream.parse(kept)
    assert ace_plan.abc_out(kept) == ACE_SCORE


def test_in_and_out_are_reversible_and_idempotent() -> None:
    kept = ace_plan.abc_in(ACE_SCORE)
    assert ace_plan.abc_in(kept) == kept
    assert ace_plan.abc_in(ace_plan.abc_out(kept)) == kept
    assert ace_plan.abc_in("") == "" and ace_plan.abc_in("\n\n") == ""


def test_a_blank_approved_score_is_refused_before_rendering() -> None:
    with pytest.raises(PlenioValidationError, match="empty"):
        ace_plan.abc_out(" \n\n")


def test_the_score_model_reads_every_feature() -> None:
    kept = ace_plan.abc_in(ACE_SCORE)
    model = score_model.build(kept)
    vocal = [e for e in model.voice_elements("Vocal") if e.is_note]
    # the tie into bar 3 keeps its pitch, ^c' and ^c are both C sharp (accidental by letter, across octaves)
    assert len(model.chords) == 7
    assert [e.midi for e in vocal][:2] == [77, 73]
    parsed = upstream.parse(kept)
    assert parsed.voices["Vocal"].bars[0] == (Fraction(0), Fraction(3), (3, 4))


def test_one_note_and_one_chord_edit_change_only_those_events() -> None:
    kept = ace_plan.abc_in(ACE_SCORE)
    model = score_model.build(kept)
    note = next(e for e in model.voice_elements("Vocal") if e.is_note)
    first = edit.set_pitch(kept, [note.id], semitones=2)
    chord = model.chords[3]
    target = score_model.element_at(score_model.build(first.abc), "Vocal", chord.onset)
    assert target is not None
    second = edit.set_chord(first.abc, target.id, "Dm7")
    changed = events(kept) ^ events(second.abc)
    assert {c[0] for c in changed} == {"note", "chord"} and len(changed) == 4
    untouched = [line for line in kept.splitlines() if line not in second.abc.splitlines()]
    assert len(untouched) <= 2
    assert ace_plan.abc_out(second.abc).endswith("|\n\n")


def test_the_plan_is_read_and_unknown_fields_are_kept() -> None:
    plan = ace_plan.parse_plan(PLAN)
    assert plan["bpm"] == 128 and plan["mood"] == "tender"
    assert ace_plan.parse_plan("<think>\n" + PLAN + "</think>")["timesignature"] == 3


@pytest.mark.parametrize(
    ("text", "message"),
    [
        ("", "empty"),
        ("- a\n- b\n", "mapping"),
        ("bpm: [1,\n", "valid YAML"),
        ("x: " + "y" * 9000, "characters"),
    ],
)
def test_broken_plans_fail_clearly(text: str, message: str) -> None:
    with pytest.raises(PlenioValidationError, match=message):
        ace_plan.parse_plan(text)


def test_a_plan_written_from_a_score_reads_as_aces_own() -> None:
    text = ace_plan.plan_from_score(ACE_SCORE, "  Folk waltz,\n warm accordion ", 52.0)
    plan = ace_plan.parse_plan(text)
    assert plan == {
        "bpm": 128,
        "caption": "Folk waltz, warm accordion",
        "duration": 52,
        "keyscale": "B♭ major",
        "timesignature": 3,
    }
    assert list(plan) == sorted(plan) and ace_plan.conflicts(plan, ACE_SCORE) == []
    assert ace_plan.check_plan(text, ACE_SCORE) == []
    # a score without a header still gets a plan the encoder accepts (the model reads 'N/A' for the rest)
    assert ace_plan.parse_plan(ace_plan.plan_from_score("", "Ambient", None)) == {"caption": "Ambient"}


def test_the_effective_plan_takes_the_nodes_duration() -> None:
    assert "duration: 52.4\n" in ace_plan.effective_plan(PLAN, 52.4)
    assert ace_plan.effective_plan("bpm: 90", 30).endswith("\nduration: 30")


def test_a_matching_plan_has_no_conflict() -> None:
    assert ace_plan.conflicts(ace_plan.parse_plan(PLAN), ace_plan.abc_in(ACE_SCORE)) == []


def test_conflicts_name_tempo_metre_and_key() -> None:
    plan = ace_plan.parse_plan("bpm: 176\nkeyscale: E♭ major\ntimesignature: 4\n")
    found = {c.field: c for c in ace_plan.conflicts(plan, ace_plan.abc_in(ACE_SCORE))}
    assert set(found) == {"bpm", "timesignature", "keyscale"}
    assert found["keyscale"].score == "B♭ major"


def test_reconcile_changes_only_the_conflicting_lines() -> None:
    stale = PLAN.replace("bpm: 128", "bpm: 90").replace("B♭ major", "E♭ major")
    result = ace_plan.reconcile(stale, ace_plan.abc_in(ACE_SCORE))
    assert ace_plan.conflicts(ace_plan.parse_plan(result), ace_plan.abc_in(ACE_SCORE)) == []
    assert result.splitlines()[1:4] == stale.splitlines()[1:4]
    assert result.rstrip("\n").endswith("mood: tender")


def test_reconcile_takes_a_new_caption() -> None:
    result = ace_plan.reconcile(PLAN, ace_plan.abc_in(ACE_SCORE), caption="Dark synth pop, 128 BPM")
    assert ace_plan.parse_plan(result)["caption"] == "Dark synth pop, 128 BPM"
    assert "rises into" not in result


def test_check_plan_reports_a_stale_caption_and_a_broken_plan() -> None:
    findings = ace_plan.check_plan(PLAN, ace_plan.abc_in(ACE_SCORE), caption_source="Old", caption="New")
    assert any(f.severity == "warning" and "caption changed" in f.message for f in findings)
    assert not any("beats per bar" in f.message for f in findings)
    compound = ace_plan.abc_in(ACE_SCORE).replace("M:3/4", "M:6/8")
    upstream.parse(compound)
    assert any("6/8" in f.message for f in ace_plan.check_plan(PLAN.replace(": 3", ": 6"), compound))
    assert ace_plan.check_plan("- not a mapping")[0].severity == "error"


@pytest.mark.parametrize(
    ("abc_key", "plan_key"), [("Bbm", "B♭ minor"), ("Eb", "E♭ major"), ("F#", "F♯ major"), ("C", "C major")]
)
def test_keyscale_spelling(abc_key: str, plan_key: str) -> None:
    assert ace_plan.keyscale(abc_key) == plan_key
