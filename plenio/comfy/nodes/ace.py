"""ACE Music v1 Flash: the score's way into the Song Sheet and the approved documents' way to the encoder.

ACE Score keeps a generated score in the form Plenio's parser and editor read (``core.ace_plan.abc_in``). ACE Render
Input is the last check before the music model: the approved score with its native ending, the approved plan (on
request reconciled with the score or the sheet's caption), the budgets, the duration. Nothing reaches the model
that the user did not approve.
"""

from __future__ import annotations

from typing import Any

from comfy_api.latest import io

from ...core import ace_plan
from ...core.engines import ace_music_flash as ace
from ...core.errors import PlenioValidationError
from ...core.timefmt import clock
from ..types import Engine

CAPTIONS = ("the plan's caption", "the sheet's caption")
"""Which caption the music model reads: the plan's (as the host does by default; written by ACE from the sheet's
caption when it planned) or the sheet's (when the caption changed after planning)."""


class PlenioAceScore(io.ComfyNode):
    @classmethod
    def define_schema(cls) -> io.Schema:
        return io.Schema(
            node_id="PlenioAceScore",
            display_name="ACE Score",
            category="Plenio/ACE Music",
            description=(
                "Takes the score and the plan ACE Music v1 Flash wrote (ACE Music Flash Generate ABC) into "
                "Plenio's form: the score without its final blank line, so the Song Sheet and the score editor read "
                "it; ACE Render Input gives the ending back. Nothing else changes. Without a plan (a cover's "
                "transcription, a score drawn by hand) it writes one: tempo, metre and key from the score, the "
                "caption, the duration."
            ),
            inputs=[
                io.String.Input(
                    "abc", force_input=True, tooltip="The abc output of ACE Music Flash Generate ABC."
                ),
                io.String.Input(
                    "plan",
                    force_input=True,
                    optional=True,
                    tooltip="The plan output of ACE Music Flash Generate ABC; not connected or empty: a plan is "
                    "written from the score.",
                ),
                io.String.Input(
                    "caption",
                    force_input=True,
                    optional=True,
                    tooltip="The caption (Song Sheet · Text) for a plan written from the score.",
                ),
                io.Float.Input(
                    "seconds",
                    force_input=True,
                    optional=True,
                    tooltip="The duration for a plan written from the score (the brief's length); not connected: "
                    "the score's own length (a cover's transcription).",
                ),
            ],
            outputs=[
                io.String.Output(display_name="score", tooltip="The score for Song Sheet · Score."),
                io.String.Output(display_name="plan", tooltip="The plan for Song Sheet · Score."),
            ],
        )

    @classmethod
    def execute(
        cls, abc: str, plan: str = "", caption: str = "", seconds: float | None = None
    ) -> io.NodeOutput:
        score, body = ace_plan.abc_in(abc), ace_plan.strip_think(plan or "")
        written = not body.strip()
        if written:
            if seconds is None:
                seconds = ace.check_score(score, instrumental=False)[1]
            body = ace_plan.plan_from_score(
                score, caption or "", ace.render_ceiling(seconds) if seconds else None
            )
        findings = ace_plan.check_plan(body, score)
        lines = [f"- {f.message}" for f in findings] or ["- plan and score agree on tempo, metre and key"]
        if written:
            lines.insert(0, "- plan written from the score's header, the caption and the duration")
        summary = {"status": "ok", "markdown": "**ACE score and plan**\n" + "\n".join(lines)}
        return io.NodeOutput(score, body, ui={"plenio_summary": [summary]})


class PlenioAceRender(io.ComfyNode):
    @classmethod
    def define_schema(cls) -> io.Schema:
        return io.Schema(
            node_id="PlenioAceRender",
            display_name="ACE Render Input",
            category="Plenio/ACE Music",
            description=(
                "The approved documents for ACE Music Flash Generate Music: the score with its native ending, the "
                "plan, caption and lyrics, the duration. Stops before the render when the score or the plan is "
                "empty or broken, or when caption and lyrics would be cut by the model's limits - ACE would "
                "otherwise write its own score or plan, or drop the end of the lyrics without a word."
            ),
            inputs=[
                io.String.Input(
                    "score", force_input=True, tooltip="The approved score (Song Sheet · Score)."
                ),
                io.String.Input("plan", force_input=True, tooltip="The approved plan (Song Sheet · Score)."),
                io.String.Input(
                    "caption", force_input=True, tooltip="The approved caption (Song Sheet · Text)."
                ),
                io.String.Input(
                    "lyrics", force_input=True, tooltip="The approved lyrics (Song Sheet · Text)."
                ),
                io.Float.Input(
                    "max_seconds",
                    force_input=True,
                    tooltip="The brief's length: the render's duration when the plan has none.",
                ),
                Engine.Input(
                    "engine",
                    optional=True,
                    tooltip="From the model block: exact token counts for the lyrics budget.",
                ),
                io.Boolean.Input(
                    "plan_follows_score",
                    default=False,
                    tooltip="On: the plan takes tempo, metre and key from the score (after you changed them in the "
                    "score). Off: the plan as approved - the music model reads tempo, metre and key from it.",
                ),
                io.Combo.Input(
                    "caption_from",
                    options=list(CAPTIONS),
                    default=CAPTIONS[0],
                    tooltip="Which caption the music model reads: the plan's (ACE wrote it from your caption when it "
                    "planned; the native way) or the sheet's (when you changed the caption after planning).",
                ),
            ],
            outputs=[
                io.String.Output(display_name="abc", tooltip="The score as the encoder reads it."),
                io.String.Output(display_name="plan", tooltip="The plan as the encoder reads it."),
                io.String.Output(display_name="caption", tooltip="The caption, unchanged."),
                io.String.Output(display_name="lyrics", tooltip="The lyrics, unchanged."),
                io.Float.Output(display_name="duration", tooltip="The duration for the encoder (a maximum)."),
            ],
        )

    @classmethod
    def execute(
        cls,
        score: str,
        plan: str,
        caption: str,
        lyrics: str,
        max_seconds: float,
        plan_follows_score: bool = False,
        caption_from: str = CAPTIONS[0],
        engine: Any = None,
    ) -> io.NodeOutput:
        abc = ace_plan.abc_out(score)
        body = ace_plan.strip_think(plan)
        ace_plan.parse_plan(body)
        notes: list[str] = []
        if plan_follows_score:
            before, body = body, ace_plan.reconcile(body, ace_plan.abc_in(score))
            notes.append("the plan follows the score" if body != before else "plan and score already agree")
        if caption_from == CAPTIONS[1] and caption.strip():
            body = ace_plan.set_field(body, "caption", caption.strip())
            notes.append("the plan reads the sheet's caption")
        findings, budget = ace.check_budget(caption, lyrics, getattr(engine, "tokenizer", None))
        errors = [f for f in findings if f.severity == "error"]
        if errors:
            raise PlenioValidationError(
                "Caption and lyrics do not fit ACE Music's limits.",
                diagnostics=[f.to_dict() for f in errors],
                hint="Shorten the lyrics or the caption in the Song Sheet; Plenio never cuts approved lyrics.",
            )
        duration = ace.render_seconds(body, max_seconds)
        meta = ace_plan.parse_plan(body)
        lines = [
            f"- duration: at most {clock(duration)} (the plan's; ACE can end earlier)",
            f"- plan: {meta.get('bpm', 'N/A')} BPM, {meta.get('timesignature', 'N/A')} beats, "
            f"{meta.get('keyscale', 'N/A')}",
            f"- budget: {ace.describe_budget(budget.to_dict())}",
            *(f"- {note}" for note in notes),
        ]
        summary = {"status": "ok", "markdown": "**ACE render input**\n" + "\n".join(lines)}
        return io.NodeOutput(abc, body, caption, lyrics, duration, ui={"plenio_summary": [summary]})
