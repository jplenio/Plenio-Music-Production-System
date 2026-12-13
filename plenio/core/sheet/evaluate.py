"""Everything the Song Sheet decides, in one pure function used by the node and the editor route."""

from __future__ import annotations

from collections.abc import Iterable, Mapping
from dataclasses import dataclass, replace
from types import ModuleType
from typing import Any

from ..diagnostics import Finding, has_errors, info, summarize, warning
from ..hashing import sha256_text
from ..lyrics import check_lyrics
from ..reports import Report, Status
from .resolve import SERIES_EDIT, DocStatus, Resolution, approval_matches, resolve
from .state import DOCUMENT_KINDS, SheetState

PAYLOAD_SCHEMA = "plenio.sheet_payload/1"
BRIEF_REVIEW = "as the brief says"
REVIEW_MODES = (BRIEF_REVIEW, "continue", "stop for review")
"""*as the brief says* follows the brief's work mode: one song (careful) stops for review, a new song
every run (batch) continues; without a brief it continues."""


def effective_review(review: str, brief_mode: str | None) -> str:
    """``continue`` or ``stop for review`` for a review setting and the brief's mode (``None``: no brief)."""
    if review not in REVIEW_MODES:
        raise ValueError(f"unknown review mode {review!r}")
    if review == BRIEF_REVIEW:
        return "stop for review" if brief_mode == "careful" else "continue"
    return review


@dataclass(frozen=True)
class SheetEvaluation:
    state: SheetState
    resolution: Resolution
    owned: tuple[str, ...]
    upstream: Mapping[str, str | None]
    context: Mapping[str, str]
    findings: tuple[Finding, ...]
    validation: Mapping[str, Any] | None
    planning_mode: str
    score_seconds: float
    review: str
    engine_id: str | None
    instrumental: bool
    target_seconds: float | None = None
    brief_mode: str | None = None
    """The brief's work mode: in a series (``batch``) an edit belongs to its song."""
    sparse: bool = False
    """A song with sparse vocals (a few sung lines)."""

    @property
    def fingerprint(self) -> str | None:
        return self.resolution.fingerprint()

    @property
    def approved(self) -> bool:
        return approval_matches(self.state, self.resolution)

    @property
    def conflicts(self) -> list[str]:
        return [doc.kind for doc in self.resolution.conflicts]

    @property
    def has_errors(self) -> bool:
        return has_errors(self.findings)

    @property
    def waiting_for_approval(self) -> bool:
        return self.review == "stop for review" and not self.approved

    def text(self, kind: str) -> str:
        return self.resolution.text(kind)

    def status_line(self) -> str:
        if self.conflicts:
            return "conflict: " + ", ".join(self.conflicts)
        if self.has_errors:
            return "invalid: " + summarize(self.findings)
        if self.waiting_for_approval:
            return "waiting for approval"
        return summarize(self.findings)

    def payload(self) -> dict[str, Any]:
        docs = {}
        for kind in self.owned:
            doc = self.resolution.docs[kind]
            raw = self.upstream.get(kind)
            docs[kind] = {
                "state": self.state.entry(kind).state.value,
                "status": doc.status.value,
                "upstream": raw,
                "upstream_sha256": doc.upstream_sha256,
                "text": doc.text,
                "reason": doc.reason,
            }
        return {
            "schema": PAYLOAD_SCHEMA,
            "owned": list(self.owned),
            "docs": docs,
            "context": dict(self.context),
            "findings": [f.to_dict() for f in self.findings],
            "fingerprint": self.fingerprint,
            "review": self.review,
            "approved": self.approved,
            "waiting": self.waiting_for_approval,
            "status": self.status_line(),
            "planning_mode": self.planning_mode,
            "score_seconds": round(self.score_seconds, 2),
            "validation": dict(self.validation) if self.validation else None,
            "engine": self.engine_id,
            "instrumental": self.instrumental,
            "target_seconds": self.target_seconds,
            "brief_mode": self.brief_mode,
            "sparse": self.sparse,
        }

    def report(self) -> Report:
        if self.conflicts or self.has_errors:
            status = Status.ERROR
        elif self.waiting_for_approval:
            status = Status.SKIPPED
        elif any(f.severity == "warning" for f in self.findings):
            status = Status.WARNING
        else:
            status = Status.OK
        documents = {
            kind: {
                "state": self.state.entry(kind).state.value,
                "status": self.resolution.docs[kind].status.value,
                "sha256": sha256_text(self.text(kind)),
                "text": self.text(kind),
            }
            for kind in self.owned
        }
        return Report(
            "song_sheet",
            status,
            f"Song Sheet ({', '.join(self.owned) or 'no documents'}): {self.status_line()}",
            tuple(f"{f.severity}: {f.message}" for f in self.findings if f.severity != "info"),
            {
                "documents": documents,
                "findings": [f.to_dict() for f in self.findings],
                "fingerprint": self.fingerprint,
                "review": self.review,
                "approved": self.approved,
                "planning_mode": self.planning_mode,
                "score_seconds": round(self.score_seconds, 2),
                "validation": dict(self.validation) if self.validation else None,
                "engine": self.engine_id,
            },
        )


def _repair_drafts(
    resolution: Resolution, kinds: tuple[str, ...], rules: ModuleType | None, instrumental: bool
) -> tuple[Resolution, list[Finding]]:
    """A drafted style with errors its engine fixes by itself (``enforce_style``) goes on corrected, with a
    warning: a run nobody stops for review must not end at an error nobody wrote (owner's request
    2026-10-23). The user's own text (edited, manual) is never changed."""
    doc = resolution.docs.get("style")
    if (
        rules is None
        or "style" not in kinds
        or doc is None
        or doc.status is not DocStatus.AUTO
        or not doc.text
    ):
        return resolution, []
    if not has_errors(rules.check_style(doc.text, instrumental=instrumental)):
        return resolution, []
    fixed, notes = rules.enforce_style(doc.text, instrumental=instrumental)
    if fixed == doc.text or not fixed.strip():
        return resolution, []
    docs = {**resolution.docs, "style": replace(doc, text=fixed)}
    message = f"The drafted style was corrected: {'; '.join(notes)}."
    return Resolution(docs), [warning(message, "style")]


def _manual_lyrics_note(resolution: Resolution, kinds: tuple[str, ...]) -> list[Finding]:
    """Manual lyrics with drafted title/style: the writer could not read the user's lyrics (plan §7).

    The writer runs before the sheet (no graph cycle), so what it drafted follows the brief only.
    """
    lyrics = resolution.docs.get("lyrics") if "lyrics" in kinds else None
    if lyrics is None or lyrics.status is not DocStatus.MANUAL:
        return []
    drafted = [k for k in ("title", "style") if k in kinds and resolution.docs[k].status is DocStatus.AUTO]
    if not drafted:
        return []
    subject = "Title and style were" if len(drafted) == 2 else f"The {drafted[0]} was"
    return [info(f"{subject} drafted from the brief, not from your lyrics.", "lyrics")]


def evaluate_sheet(
    state: SheetState,
    upstream: Mapping[str, str | None],
    owned: Iterable[str],
    *,
    review: str = "continue",
    brief_mode: str | None = None,
    rules: ModuleType | None = None,
    engine_id: str | None = None,
    instrumental: bool = False,
    tokenizer: Any = None,
    max_seconds: float | None = None,
    context: Mapping[str, str] | None = None,
    target_seconds: float | None = None,
    extra_findings: Iterable[Finding] = (),
    sparse: bool = False,
) -> SheetEvaluation:
    """Resolve the owned documents, validate them with the engine's rules and decide the review gate.

    ``review`` *as the brief says* takes the rule from ``brief_mode`` (see :func:`effective_review`);
    the evaluation holds the rule that applies. ``context`` holds display-only documents (for example the text sheet's
    style and lyrics shown next to the score); they count for the budget but
    are validated by the sheet that owns them.
    """
    review = effective_review(review, brief_mode)
    kinds = tuple(k for k in DOCUMENT_KINDS if k in set(owned))
    resolution = resolve(state, upstream, kinds, series=brief_mode == "batch")
    resolution, findings = _repair_drafts(resolution, kinds, rules, instrumental)
    context = dict(context or {})
    docs = {**context, **{k: resolution.text(k) for k in kinds}}
    validation = None
    planning_mode, score_seconds = "full", float(max_seconds or 0.0)
    if resolution.conflicts:
        pass  # nothing to validate until the user decides
    elif rules is not None:
        checked = tuple(k for k in ("style", "lyrics", "score", "plan") if k in kinds)
        result = rules.validate_documents(
            docs,
            instrumental=instrumental,
            tokenizer=tokenizer,
            max_seconds=max_seconds,
            check=checked,
            target_seconds=target_seconds,
            sparse=sparse,
        )
        findings.extend(result.findings)
        validation = result.to_dict()
        planning_mode, score_seconds = result.planning_mode, result.score_seconds
    else:
        if "lyrics" in kinds:
            findings.extend(check_lyrics(docs.get("lyrics", ""), instrumental=instrumental))
        findings.append(
            info("No engine connected: model-specific rules and budgets are not checked.", "sheet")
        )
    for kind in kinds:
        if resolution.docs[kind].status is DocStatus.MISSING and kind in ("style", "lyrics"):
            findings.append(info(f"No {kind} is connected or entered.", kind))
    findings.extend(_manual_lyrics_note(resolution, kinds))
    findings.extend(
        info(f"{kind}: {SERIES_EDIT} (make it manual to keep one text for every song).", kind)
        for kind in kinds
        if resolution.docs[kind].reason == SERIES_EDIT
    )
    findings.extend(extra_findings)
    return SheetEvaluation(
        state,
        resolution,
        kinds,
        dict(upstream),
        context,
        tuple(findings),
        validation,
        planning_mode,
        score_seconds,
        review,
        engine_id,
        instrumental,
        target_seconds,
        brief_mode,
        sparse,
    )
