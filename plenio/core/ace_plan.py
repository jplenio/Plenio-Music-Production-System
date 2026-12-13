"""ACE Music v1 Flash: the score's way in and out, and the YAML plan.

**Score.** ACE Music writes the same native two-voice ABC as YuE2 (``X:1``, blank ``T:``, ``L:1/32``,
``Vocal`` and ``Ins``, ``% section`` comments); the one observed difference is the ending: its scores end with
a blank line (``...|\\n\\n``), which the upstream parser refuses. Plenio keeps the score with one final line
break (:func:`abc_in`) and gives the encoder the native ending back (:func:`abc_out`): an untouched score
reaches the music model byte for byte as generated (measured: the same render, sample for sample).

**Plan.** A small YAML mapping (``bpm``, ``caption``, ``duration``, ``keyscale``, ``language``,
``timesignature``; unknown keys are kept). The host replaces ``duration`` with the node's duration and
prefers the plan's caption to the node's caption; the music model reads tempo, metre and key from the plan,
not from the score. Edits change only the lines they must, so an untouched plan stays byte for byte.
"""

from __future__ import annotations

import re
from collections.abc import Mapping
from dataclasses import dataclass
from typing import Any

from .diagnostics import Finding, error, info, warning
from .errors import PlenioValidationError

MAX_PLAN_CHARS = 8192
"""A plan is a few hundred characters; anything far longer is not a plan."""
KNOWN_FIELDS = ("bpm", "caption", "duration", "keyscale", "language", "timesignature")
_FIELD = re.compile(r"(?m)^([A-Za-z_][A-Za-z0-9_]*):")
_KEY = re.compile(r"^\s*([A-Ga-g])\s*([#♯b♭]?)\s*(m|min|minor|maj|major)?\s*$", re.IGNORECASE)


# --- score -------------------------------------------------------------------------------------


def abc_in(text: str) -> str:
    """The score as Plenio keeps it: one final line break (``''`` stays ``''``)."""
    body = text.replace("\r\n", "\n").rstrip("\n")
    return body + "\n" if body.strip() else ""


def abc_out(text: str) -> str:
    """The score as the encoder gets it: the native blank line at the end. Refuses a blank score: a blank
    ``abc`` would let the host write a new score of its own."""
    body = text.replace("\r\n", "\n").rstrip("\n")
    if not body.strip():
        raise PlenioValidationError(
            "The approved score is empty; ACE Music would write a score of its own instead.",
            hint="Approve a score in Song Sheet · Score, or plan one first.",
        )
    return body + "\n\n"


# --- plan ----------------------------------------------------------------------------------------


def _yaml() -> Any:
    try:
        import yaml  # type: ignore[import-untyped]
    except ImportError as exc:  # pragma: no cover - ComfyUI always ships PyYAML
        raise PlenioValidationError(
            "Reading an ACE Music plan needs PyYAML.",
            hint="PyYAML comes with ComfyUI; run Plenio inside ComfyUI.",
        ) from exc
    return yaml


def strip_think(text: str) -> str:
    return text.strip().removeprefix("<think>").removesuffix("</think>").strip()


def parse_plan(text: str) -> dict[str, Any]:
    """The plan as a mapping; refuses anything that is not a small YAML mapping."""
    body = strip_think(text)
    if not body:
        raise PlenioValidationError(
            "The plan is empty; ACE Music would plan again and could change the approved song.",
            hint="Approve the plan that came with the score, or write one (bpm, caption, keyscale, timesignature).",
        )
    if len(body) > MAX_PLAN_CHARS:
        raise PlenioValidationError(
            f"The plan has {len(body)} characters; a plan is a short YAML mapping (at most {MAX_PLAN_CHARS}).",
            hint="Keep bpm, caption, duration, keyscale, language and timesignature.",
        )
    yaml = _yaml()
    try:
        data = yaml.safe_load(body)
    except yaml.YAMLError as exc:
        mark = getattr(exc, "problem_mark", None)
        where = f" (line {mark.line + 1})" if mark is not None else ""
        raise PlenioValidationError(
            f"The plan is not valid YAML{where}.",
            hint="Write one 'field: value' per line; indent continued lines.",
        ) from exc
    if not isinstance(data, dict):
        raise PlenioValidationError(
            "The plan must be a YAML mapping (field: value lines).",
            hint="For example 'bpm: 96' and 'keyscale: C major'.",
        )
    return {str(k): v for k, v in data.items()}


def plan_seconds(text: str) -> float | None:
    """The plan's ``duration`` in seconds (``None`` without a valid, positive one)."""
    try:
        value = parse_plan(text).get("duration")
    except PlenioValidationError:
        return None
    if isinstance(value, bool) or not isinstance(value, int | float) or value <= 0:
        return None
    return float(value)


def effective_plan(text: str, duration: float) -> str:
    """The plan text the host conditions on: ``duration`` replaced by the node's duration (host logic)."""
    body = strip_think(text)
    line = f"duration: {duration:.15g}"
    if re.search(r"(?m)^duration:", body):
        return re.sub(r"(?m)^duration:.*$", line, body)
    return f"{body}\n{line}"


def _field_span(text: str, name: str) -> tuple[int, int] | None:
    """Where a top-level field starts and ends (continuation lines included)."""
    fields = list(_FIELD.finditer(text))
    for index, match in enumerate(fields):
        if match.group(1) == name:
            end = fields[index + 1].start() if index + 1 < len(fields) else len(text)
            return match.start(), end
    return None


def set_field(text: str, name: str, value: Any) -> str:
    """The plan with one field replaced (or appended); every other line stays as it was."""
    yaml = _yaml()
    body = strip_think(text)
    dumped: str = yaml.safe_dump({name: value}, allow_unicode=True, sort_keys=False, width=88).rstrip("\n")
    span = _field_span(body, name)
    if span is None:
        return f"{body}\n{dumped}" if body else dumped
    start, end = span
    tail = body[end:]
    return body[:start] + dumped + ("\n" + tail if tail else "")


# --- plan and score ------------------------------------------------------------------------------


def _key_of_score(score: str) -> str | None:
    match = re.search(r"(?m)^K:(.+)$", score)
    return match.group(1).strip() if match else None


def keyscale(abc_key: str) -> str:
    """``Bbm`` -> ``B♭ minor``, ``F#`` -> ``F♯ major`` (the plan's spelling)."""
    match = _KEY.match(abc_key)
    if not match:
        return abc_key
    letter, accidental, mode = match.groups()
    accidental = {"b": "♭", "#": "♯"}.get(accidental, accidental)
    minor = (mode or "").lower() in ("m", "min", "minor")
    return f"{letter.upper()}{accidental} {'minor' if minor else 'major'}"


def _same_key(plan_key: Any, abc_key: str) -> bool:
    def norm(text: str) -> str:
        return keyscale(text).replace("♯", "#").replace("♭", "b").lower()

    return isinstance(plan_key, str) and norm(plan_key) == norm(abc_key)


def score_meta(score: str) -> dict[str, Any]:
    """Tempo, metre and key of a native score's header."""
    tempo = re.search(r"(?m)^Q:1/4=(\d+)$", score)
    meter = re.search(r"(?m)^M:(\d+)/(\d+)$", score)
    key = _key_of_score(score)
    return {
        "bpm": int(tempo.group(1)) if tempo else None,
        "meter": f"{meter.group(1)}/{meter.group(2)}" if meter else None,
        "beats": int(meter.group(1)) if meter else None,
        "key": key,
    }


@dataclass(frozen=True)
class Conflict:
    field: str
    plan: Any
    score: Any

    def to_dict(self) -> dict[str, Any]:
        return {"field": self.field, "plan": self.plan, "score": self.score}


def conflicts(plan: Mapping[str, Any], score: str) -> list[Conflict]:
    """Where the plan's tempo, metre or key differs from the score's header."""
    meta = score_meta(score)
    found: list[Conflict] = []
    bpm = plan.get("bpm")
    if meta["bpm"] is not None and bpm is not None and str(bpm).strip() != str(meta["bpm"]):
        found.append(Conflict("bpm", bpm, meta["bpm"]))
    beats = plan.get("timesignature")
    if (
        meta["beats"] is not None
        and beats is not None
        and str(beats).split("/")[0].strip() != str(meta["beats"])
    ):
        found.append(Conflict("timesignature", beats, meta["meter"]))
    if (
        meta["key"] is not None
        and plan.get("keyscale") is not None
        and not _same_key(plan["keyscale"], meta["key"])
    ):
        found.append(Conflict("keyscale", plan["keyscale"], keyscale(meta["key"])))
    return found


def plan_from_score(score: str, caption: str, duration: float | None) -> str:
    """A plan for a score ACE did not plan (a cover's transcription, a score drawn by hand): tempo, metre and key
    from the score's header, the caption, the duration - the fields in ACE's order and form (sorted, ``B♭ minor``,
    beats per bar). A field the score does not give is left out (the music model reads 'N/A')."""
    meta = score_meta(score)
    plan: dict[str, Any] = {"caption": " ".join(caption.split())}
    if meta["bpm"] is not None:
        plan["bpm"] = meta["bpm"]
    if duration:
        plan["duration"] = int(duration) if float(duration).is_integer() else round(float(duration), 2)
    if meta["key"]:
        plan["keyscale"] = keyscale(meta["key"])
    if meta["beats"] is not None:
        plan["timesignature"] = meta["beats"]
    dumped: str = _yaml().safe_dump(plan, allow_unicode=True, sort_keys=True, width=80)
    return dumped


def reconcile(text: str, score: str, *, caption: str | None = None) -> str:
    """The plan with tempo, metre and key taken from the score (and the caption, when given)."""
    result = strip_think(text)
    plan = parse_plan(result)
    meta = score_meta(score)
    for item in conflicts(plan, score):
        if item.field == "bpm":
            result = set_field(result, "bpm", meta["bpm"])
        elif item.field == "timesignature":
            result = set_field(result, "timesignature", meta["beats"])
        elif item.field == "keyscale":
            result = set_field(result, "keyscale", keyscale(meta["key"]))
    if caption is not None and caption.strip() and plan.get("caption") != caption.strip():
        result = set_field(result, "caption", caption.strip())
    return result


def check_plan(
    text: str, score: str = "", *, caption_source: str | None = None, caption: str = ""
) -> list[Finding]:
    """Findings for Song Sheet review: a broken plan is an error, a differing header is information, a plan
    caption written for another caption is a warning (the host would render the old caption)."""
    try:
        plan = parse_plan(text)
    except PlenioValidationError as exc:
        return [error(exc.message, "plan")]
    findings: list[Finding] = []
    for name in ("bpm", "keyscale", "timesignature"):
        if name not in plan:
            findings.append(info(f"The plan has no {name}; the music model reads 'N/A'.", "plan"))
    if score.strip():
        for item in conflicts(plan, score):
            findings.append(
                info(
                    f"The plan's {item.field} is {item.plan}, the score's is {item.score}. The music model follows "
                    "the plan; 'plan follows score' takes the score's.",
                    "plan",
                    **item.to_dict(),
                )
            )
        meter = score_meta(score)["meter"]
        if meter and meter.split("/")[1] not in ("4",):
            findings.append(
                info(
                    f"The score is in {meter}; the plan can only say {meter.split('/')[0]} beats per bar.",
                    "plan",
                )
            )
    if caption_source is not None and caption.strip() and caption_source.strip() != caption.strip():
        findings.append(
            warning(
                "The caption changed after the plan was made; the music model would follow the plan's old caption. "
                "Plan again, or let the plan take the new caption.",
                "plan",
            )
        )
    return findings
