"""ACE Music v1 Flash rules: caption, lyrics, YAML plan, prompt budgets, render ceiling.

Everything ACE-Music-specific lives here (and in the ACE blueprints). Not ACE-Step or ACE-Step 1.5: a
different model with its own tokenizer, score format and licence. Facts from the native host
(``comfy/text_encoders/ace_music_flash.py``, ``comfy_extras/nodes_ace.py``, ComfyUI after 0.48.2):

- the language model reads ``# Caption\\n{caption}\\n\\n# Lyric\\n{lyrics}\\n``, sliced to 4096 characters
  (headings included): text past that is silently dropped;
- the music model reads the caption and the plan's metadata within 512 tokens and the lyrics within 2048
  tokens (both sliced silently);
- a plan is a YAML mapping; its ``duration`` is overwritten by the node's duration and its ``caption`` is
  preferred over the node's caption;
- lyrics without words (section tags only) are an instrumental;
- 25 audio frames per second, at most 600 s; the song can end before the duration.
"""

from __future__ import annotations

import math
import re
from collections.abc import Mapping
from dataclasses import dataclass
from typing import Any, Protocol

from .. import ace_plan
from .. import lyrics as lyrics_rules
from .. import score as score_rules
from ..diagnostics import Finding, error, info, warning
from ..timefmt import clock as _clock

ENGINE_ID = "ace_music_flash"
RULES_VERSION = "plenio.ace-music-flash-rules/1"
DISPLAY_NAME = "ACE Music v1 Flash"
FRAMES_PER_SECOND = 25
MIN_SECONDS = 0.08
MAX_SECONDS = 600.0
DEFAULT_MAX_SECONDS = 240.0
DURATION_STEP = 0.04
USER_BLOCK_CHARS = 4096
PROMPT_TOKENS = 512
LYRIC_TOKENS = 2048
ESTIMATE_CHARS_PER_TOKEN = 3.0
DOCUMENTS = ("title", "style", "lyrics", "score", "plan", "artwork_prompt")
STYLE_LABEL = "caption"
STYLE_MULTILINE = True
CAPTION_TARGET_WORDS, CAPTION_WARN_WORDS = 40, 120
LICENCE = (
    "ACE Music v1 Flash Community License (ACE Music v1 Flash): use under the licence's conditions, "
    "attribution to ACE Music (https://acemusic.ai)"
)
ATTRIBUTION_URL = "https://acemusic.ai"
TAG_VOCABULARY = (
    "Intro",
    "Verse",
    "Pre-Chorus",
    "Chorus",
    "Post-Chorus",
    "Bridge",
    "Hook",
    "Interlude",
    "Instrumental",
    "Solo",
    "Break",
    "Outro",
)

SAMPLING_DEFAULTS: dict[str, dict[str, float | int]] = {
    "plan": {"temperature": 1.0, "top_k": 30, "top_p": 0.9, "repetition_penalty": 1.0, "penalty_window": 0},
    "abc": {
        "temperature": 0.7,
        "top_k": 30,
        "top_p": 0.9,
        "repetition_penalty": 1.005,
        "penalty_window": 100,
    },
    "music": {
        "temperature": 1.0,
        "top_k": 100,
        "top_p": 0.95,
        "repetition_penalty": 1.2,
        "penalty_window": 50,
    },
}
"""The native stages' sampling (the host's ``SAMPLING_DEFAULTS``): the *ACE Native* preset. A baseline, not a
quality claim."""
NATIVE_RENDER = {"steps": 15, "cfg": 1.0, "sampler_name": "ab3", "scheduler": "simple", "denoise": 1.0}
LOOP_DEPTH = 2
MAX_ABC_TOKENS = 8192

_TAG = re.compile(r"\[[^\]]*\]")
_ABC = re.compile(r"(?m)^(X:|K:|M:|L:|Q:|V:)")
_WORD = re.compile(r"[^\W_][\w'’+#/-]*", re.UNICODE)


class Tokenizer(Protocol):
    """Exact counts from the loaded ACE text encoder (provided by the adapter)."""

    def prompt_tokens(self, text: str) -> int:
        """Tokens of a text in the music model's tokenizer (the 512/2048 limits)."""
        ...


def capabilities() -> dict[str, Any]:
    return {
        "documents": list(DOCUMENTS),
        "score": True,
        "plan": True,
        "planning_modes": ["full"],
        "frames_per_second": FRAMES_PER_SECOND,
        "max_seconds": MAX_SECONDS,
        "default_max_seconds": DEFAULT_MAX_SECONDS,
        "style_label": STYLE_LABEL,
        "licence": LICENCE,
        "attribution": ATTRIBUTION_URL,
    }


# --- the host's prompt blocks (mirrors of the pinned host; contract-tested against it) ---------


def normalized_lyrics(lyrics: str) -> str:
    """The lyrics as the language model reads them: lines stripped; no words at all is ``[Instrumental]``."""
    lines = "\n".join(line.strip() for line in lyrics.splitlines())
    if not _TAG.sub("", lines).strip():
        return "[Instrumental]"
    return lines


def user_block(caption: str, lyrics: str) -> str:
    """The language model's user block before the host slices it to ``USER_BLOCK_CHARS``."""
    return f"# Caption\n{caption.strip()}\n\n# Lyric\n{normalized_lyrics(lyrics)}\n"


def is_instrumental(lyrics: str) -> bool:
    return not _TAG.sub(" ", lyrics).strip()


def render_ceiling(max_seconds: float | None) -> float:
    """The node's duration: the brief's ceiling within the host's range, on its 0.04 s step."""
    seconds = float(max_seconds) if max_seconds else DEFAULT_MAX_SECONDS
    seconds = min(max(seconds, MIN_SECONDS), MAX_SECONDS)
    return round(round(seconds / DURATION_STEP) * DURATION_STEP, 2)


SCORE_SLACK = 1.20
"""How much longer than the plan's duration a score may be before the Song Sheet warns. Measured on six plans ACE
wrote itself (40-114 s): the score's nominal length ran 0 to +11 % over the duration, and the music stage still
ended at or before the duration (it is a limit: 107.6 s of 113.5 s once)."""


def render_seconds(plan: str, max_seconds: float | None) -> float:
    """The render's duration (a limit: ACE can end earlier): the approved plan's ``duration`` (what the score was planned for; the host writes the
    node's duration into the plan, so an untouched plan renders as natively), else ``max_seconds`` (the caller
    passes the brief's target length where it has it)."""
    return render_ceiling(ace_plan.plan_seconds(plan) or max_seconds)


def check_score(score: str, *, instrumental: bool) -> tuple[list[Finding], float | None]:
    """Findings and the nominal score duration (``None`` without a valid score). ACE renders from an approved
    score: an empty one is an error (the host would write a score of its own)."""
    if not score.strip():
        return [
            error("No score: the ACE templates render from an approved score; plan one first.", "score")
        ], None
    analysis = score_rules.analyze(ace_plan.abc_in(score))
    if not analysis.ok:
        return [error(d.message, f"score bar {d.bar}" if d.bar else "score") for d in analysis.errors], None
    findings: list[Finding] = [
        warning(d.message, "score") for d in analysis.diagnostics if d.severity == "warning"
    ]
    if not analysis.voices["Vocal"]["notes"] and not analysis.voices["Ins"]["notes"]:
        findings.append(error("The score contains only rests; add notes in the score editor.", "score"))
    if instrumental and analysis.voices["Vocal"]["notes"]:
        findings.append(
            warning(
                "The song is instrumental, but the score's Vocal voice has notes; ACE may sing them.", "score"
            )
        )
    return findings, analysis.duration_s


# --- budget -------------------------------------------------------------------------------------


@dataclass(frozen=True)
class Budget:
    user_chars: int
    lyric_tokens: int
    exact: bool
    cut_section: str | None = None

    @property
    def remaining_chars(self) -> int:
        return USER_BLOCK_CHARS - self.user_chars

    def to_dict(self) -> dict[str, Any]:
        return {
            "max_user_chars": USER_BLOCK_CHARS,
            "user_chars": self.user_chars,
            "remaining_chars": self.remaining_chars,
            "max_lyric_tokens": LYRIC_TOKENS,
            "lyric_tokens": self.lyric_tokens,
            "exact": self.exact,
            "cut_section": self.cut_section,
        }


def _cut_section(caption: str, lyrics: str) -> str | None:
    """The first lyrics section that the 4096-character slice reaches into (``None`` when all fit)."""
    block = user_block(caption, lyrics)
    if len(block) <= USER_BLOCK_CHARS:
        return None
    start = block.index("# Lyric\n") + len("# Lyric\n")
    current = "the caption" if start > USER_BLOCK_CHARS else None
    position = start
    for line in block[start:].split("\n"):
        if line.startswith("[") and line.endswith("]"):
            current = line[1:-1] or current
        if position + len(line) > USER_BLOCK_CHARS:
            return current or "the first lines"
        position += len(line) + 1
    return current


def lyric_block(lyrics: str, language: str = "en") -> str:
    """The music model's lyric text (its 2048-token limit applies to this)."""
    return f"# Languages\n{language}\n\n# Lyric\n{lyrics}<|endoftext|>\n"


def budget(tokenizer: Tokenizer | None, caption: str, lyrics: str) -> Budget:
    chars = len(user_block(caption, lyrics))
    block = lyric_block(lyrics)
    tokens = (
        int(tokenizer.prompt_tokens(block))
        if tokenizer is not None
        else math.ceil(len(block) / ESTIMATE_CHARS_PER_TOKEN)
    )
    return Budget(chars, tokens, tokenizer is not None, _cut_section(caption, lyrics))


def describe_budget(data: Mapping[str, Any]) -> str:
    """One line for node summaries (``Budget.to_dict()``)."""
    kind = "exact" if data.get("exact") else "estimate"
    return (
        f"{data['user_chars']} of {data['max_user_chars']} characters, "
        f"{data['lyric_tokens']} of {data['max_lyric_tokens']} lyric tokens ({kind})"
    )


def check_budget(
    caption: str, lyrics: str, tokenizer: Tokenizer | None = None
) -> tuple[list[Finding], Budget]:
    """Overflow is an error: the host would drop the end of the lyrics without a word."""
    result = budget(tokenizer, caption, lyrics)
    findings: list[Finding] = []
    if result.user_chars > USER_BLOCK_CHARS:
        findings.append(
            error(
                f"Caption and lyrics take {result.user_chars} of {USER_BLOCK_CHARS} characters; ACE Music would "
                f"silently drop everything from {result.cut_section} on. Shorten them by "
                f"{-result.remaining_chars} characters.",
                "budget",
                user_chars=result.user_chars,
                section=result.cut_section,
            )
        )
    if result.lyric_tokens > LYRIC_TOKENS:
        message = (
            f"The lyrics take {result.lyric_tokens} of {LYRIC_TOKENS} tokens of the music model; the end would be "
            "dropped. Shorten the lyrics."
        )
        findings.append(
            error(message, "budget", lyric_tokens=result.lyric_tokens)
            if result.exact
            else warning(message.replace("take", "take about", 1) + " (estimate)", "budget")
        )
    elif result.remaining_chars < 300 and result.user_chars <= USER_BLOCK_CHARS:
        findings.append(
            info(
                f"{result.user_chars} of {USER_BLOCK_CHARS} characters used ({result.remaining_chars} left).",
                "budget",
            )
        )
    return findings, result


# --- documents ----------------------------------------------------------------------------------


def check_style(style: str, *, instrumental: bool) -> list[Finding]:
    """Rules of the caption (the Song Sheet's ``style`` document)."""
    text = style.strip()
    if not text:
        return [error("The caption is empty; describe genre, instruments, vocals and production.", "style")]
    findings: list[Finding] = []
    words = len(_WORD.findall(text))
    if words > CAPTION_WARN_WORDS:
        findings.append(
            warning(
                f"The caption has {words} words; about {CAPTION_TARGET_WORDS} are enough (the music model reads "
                f"caption and metadata within {PROMPT_TOKENS} tokens).",
                "style",
            )
        )
    if _ABC.search(text):
        findings.append(error("The caption contains ABC notation; the score is its own document.", "style"))
    if any(line.strip().startswith("[") and line.strip().endswith("]") for line in text.splitlines()):
        findings.append(error("The caption contains section tags; they belong in the lyrics.", "style"))
    return findings


def enforce_style(style: str, *, instrumental: bool) -> tuple[str, list[str]]:
    """Deterministic draft fixes: trailing spaces and runs of blank lines."""
    lines = [line.rstrip() for line in style.replace("\r\n", "\n").split("\n")]
    return re.sub(r"\n{3,}", "\n\n", "\n".join(lines)).strip(), []


def check_lyrics(lyrics: str, *, instrumental: bool) -> list[Finding]:
    findings = lyrics_rules.check_lyrics(lyrics, instrumental=instrumental, vocabulary=TAG_VOCABULARY)
    if not instrumental and lyrics.strip() and is_instrumental(lyrics):
        findings.append(
            warning("The lyrics have no sung words; ACE Music renders an instrumental.", "lyrics")
        )
    if re.search(r"(?i)\((?:x|×)\s*\d+\)|\bx\s*\d+\s*$", lyrics, re.MULTILINE):
        findings.append(
            warning(
                "Write repeated lines and choruses out in full; ACE Music sings what is written.", "lyrics"
            )
        )
    return findings


@dataclass(frozen=True)
class Validation:
    findings: tuple[Finding, ...]
    planning_mode: str
    score_seconds: float
    budget: Budget | None

    def to_dict(self) -> dict[str, Any]:
        return {
            "findings": [f.to_dict() for f in self.findings],
            "planning_mode": self.planning_mode,
            "score_seconds": round(self.score_seconds, 2),
            "budget": self.budget.to_dict() if self.budget else None,
        }


def validate_documents(
    docs: Mapping[str, str],
    *,
    instrumental: bool,
    tokenizer: Tokenizer | None,
    max_seconds: float | None = None,
    check: tuple[str, ...] = ("style", "lyrics"),
    target_seconds: float | None = None,
    sparse: bool = False,
) -> Validation:
    """Validate the documents a Song Sheet owns; ``score_seconds`` is the render's duration (:func:`render_seconds`)."""
    caption, lyrics, score = docs.get("style", ""), docs.get("lyrics", ""), docs.get("score", "")
    findings: list[Finding] = []
    if "style" in check:
        findings += check_style(caption, instrumental=instrumental)
    if "lyrics" in check:
        findings += check_lyrics(lyrics, instrumental=instrumental)
    score_seconds: float | None = None
    if "score" in check:
        score_findings, score_seconds = check_score(score, instrumental=instrumental)
        findings += score_findings
        planned = render_seconds(docs.get("plan", ""), target_seconds or max_seconds)
        if score_seconds and score_seconds > planned * SCORE_SLACK:
            findings.append(
                warning(
                    f"The score lasts {_clock(score_seconds)}, the render at most {_clock(planned)} (the plan's "
                    "duration): the end of the score may be cut. Raise the plan's duration.",
                    "score",
                )
            )
    if "plan" in check:
        findings += ace_plan.check_plan(docs.get("plan", ""), score)
    if max_seconds and max_seconds > MAX_SECONDS:
        findings.append(
            warning(
                f"ACE Music renders at most {MAX_SECONDS:.0f} s; the render ceiling is {MAX_SECONDS:.0f} s.",
                "budget",
            )
        )
    result = None
    if caption.strip() or lyrics.strip():
        budget_findings, result = check_budget(caption, lyrics, tokenizer)
        findings += budget_findings
    if target_seconds and lyrics.strip() and sparse and "lyrics" in check:
        findings += lyrics_rules.check_sparse(lyrics, lyrics_rules.sparse_line_limit(target_seconds))
    elif target_seconds and lyrics.strip() and not instrumental:
        lines = sum(len(s.lines) for s in lyrics_rules.parse_lyrics(lyrics).sections)
        expected = lyric_lines(target_seconds)
        if lines and not 0.5 * expected <= lines <= 2.0 * expected:
            findings.append(
                warning(
                    f"The lyrics have {lines} sung lines; for about {_clock(target_seconds)} ACE Music needs roughly "
                    f"{expected}.",
                    "lyrics",
                )
            )
    # ACE fills the whole duration: without a plan's own, the brief's target length (not the ceiling with headroom)
    seconds = render_seconds(docs.get("plan", ""), target_seconds or max_seconds)
    return Validation(tuple(findings), "full", seconds, result)


# --- writing guidance ---------------------------------------------------------------------------

SECONDS_PER_LYRIC_LINE = 5.0
"""An estimate for the writer (not measured on ACE Music)."""


def lyric_lines(target_seconds: float) -> int:
    return max(4, round(target_seconds / SECONDS_PER_LYRIC_LINE))


def section_plan(target_seconds: float) -> list[str]:
    if target_seconds < 75:
        return ["Verse", "Chorus"]
    if target_seconds < 150:
        return ["Intro", "Verse", "Chorus", "Verse", "Chorus", "Outro"]
    return [
        "Intro",
        "Verse",
        "Pre-Chorus",
        "Chorus",
        "Verse",
        "Pre-Chorus",
        "Chorus",
        "Bridge",
        "Chorus",
        "Outro",
    ]


def sparse_sections(target_seconds: float) -> list[str]:
    return lyrics_rules.sparse_form(
        len(section_plan(target_seconds)), lyrics_rules.sparse_hooks(target_seconds)
    )


def writing_rules(*, instrumental: bool, target_seconds: float, sparse: bool = False) -> dict[str, Any]:
    """The writer's rules (the writer is independent of the music model's own language model)."""
    plan = sparse_sections(target_seconds) if sparse else section_plan(target_seconds)
    style = (
        "Caption: one or two English sentences or a comma-separated list: genre and sub-genre, key instruments, "
        + ("the lead instrument, " if instrumental else "vocal character, the language of the lyrics, ")
        + "mood, production and the tempo as 'NN BPM'. No song structure, no lyrics, no timing."
        + (" No mention of vocals, voices or singers." if instrumental else "")
    )
    lyrics = (
        "Lyrics: write only the tag [Instrumental] - no words."
        if instrumental
        else lyrics_rules.sparse_rule(plan, lyrics_rules.sparse_line_limit(target_seconds))
        if sparse
        else "Lyrics: each section starts with a tag on its own line (for example [Verse]), followed by the sung "
        "lines; a blank line between sections. Only words to be sung: no stage directions, no notes, no repeat "
        "marks like (x2) - write repeated lines and every chorus out in full. Instrumental sections such as "
        f"[Intro] stay empty. Section tags: {' '.join(f'[{tag}]' for tag in TAG_VOCABULARY)}. "
        f"The song lasts about {int(target_seconds // 60)}:{int(target_seconds % 60):02d}, so write about "
        f"{lyric_lines(target_seconds)} sung lines in total."
    )
    example_style = (
        "Cinematic post-rock with clean electric guitars, piano and strings, lead guitar melody, uplifting and "
        "spacious, 92 BPM"
        if instrumental
        else "Warm indie pop with acoustic guitar, soft drums and an expressive female lead vocal singing in "
        "English, intimate production, 96 BPM"
    )
    return {
        "engine": DISPLAY_NAME,
        "style": style,
        "lyrics": lyrics,
        "sections": plan,
        "example_style": example_style,
        "tags": list(TAG_VOCABULARY),
    }
