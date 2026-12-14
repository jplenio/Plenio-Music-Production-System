"""ABC Composer: who writes the score of a YuE2 song (2.5) - YuE2, or ACE Music v1 Flash.

Inside the *YuE2 Plan* block, after each YuE2 planner (the first plan and the second one Match Song Form may ask
for). With YuE2 it asks for YuE2's plan (lazy) and passes it on unchanged - nothing of ACE is loaded. With ACE
Music v1 Flash, YuE2's planner is never run: ACE writes the score from the same style and lyrics, with the same
seed; only that score goes on, YuE2 renders every take. An approved or edited score in the Song Sheet asks for no
plan at all, so neither composer runs.
"""

from __future__ import annotations

from typing import Any

from comfy_api.latest import io

from ...core import composer as rules
from ...core.reports import Report, Status
from ...core.score import native
from .. import host
from ..types import ReportType


class PlenioAbcComposer(io.ComfyNode):
    @classmethod
    def define_schema(cls) -> io.Schema:
        return io.Schema(
            node_id="PlenioAbcComposer",
            display_name="ABC Composer",
            category="Plenio/Score",
            description=(
                f"{rules.HELPER} YuE2 plans the score as before; ACE Music v1 Flash writes it instead, from the "
                "same style and lyrics and with the same seed - only its score goes on, to the Song Sheet and to "
                f"YuE2. {rules.LOCKED}"
            ),
            inputs=[
                io.Combo.Input(
                    "composer",
                    options=list(rules.CHOICES),
                    default=rules.DEFAULT,
                    display_name=rules.LABEL,
                    tooltip=f"{rules.HELPER} ACE Music v1 Flash needs its checkpoint (Plenio Setup) and a "
                    "ComfyUI newer than 0.48.2.",
                ),
                io.String.Input(
                    "style",
                    force_input=True,
                    tooltip="The final style (Song Sheet · Text): YuE2's style, and ACE's caption.",
                ),
                io.String.Input(
                    "lyrics",
                    force_input=True,
                    tooltip="What the planner reads (the lyrics, or a section form for an instrumental) - unchanged.",
                ),
                io.Int.Input("seed", force_input=True, tooltip="The plan seed (with the song seed added)."),
                io.String.Input(
                    "yue2_score",
                    optional=True,
                    lazy=True,
                    force_input=True,
                    tooltip="YuE2's plan: asked for only when YuE2 composes.",
                ),
                io.Float.Input(
                    "seconds",
                    optional=True,
                    force_input=True,
                    tooltip="The song's target length (the brief's target_seconds): what ACE plans for. "
                    f"Unconnected: {rules.DEFAULT_SECONDS:g} s.",
                ),
            ],
            outputs=[
                io.String.Output(display_name="score", tooltip="The score, in YuE2's native two-voice ABC."),
                ReportType.Output(
                    display_name="report",
                    tooltip="Who wrote the score, with which seed (the release record).",
                ),
            ],
        )

    @classmethod
    def check_lazy_status(cls, composer: str = rules.DEFAULT, **kwargs: Any) -> list[str]:
        if rules.choice(composer) == rules.YUE2 and kwargs.get("yue2_score") is None:
            return ["yue2_score"]
        return []

    @classmethod
    def execute(
        cls,
        composer: str,
        style: str,
        lyrics: str,
        seed: int,
        yue2_score: str | None = None,
        seconds: float | None = None,
    ) -> io.NodeOutput:
        chosen = rules.choice(composer)
        if chosen == rules.YUE2:
            data = rules.provenance(chosen, seed=seed)
            return _output(yue2_score or "", data, f"{rules.summary(chosen)}.")
        duration = rules.seconds(seconds)
        abc, plan, model = host.ace_compose(rules.caption(style), lyrics, duration, int(seed))
        score = rules.for_yue2(abc)
        native.validate(score)
        data = rules.provenance(chosen, seed=seed, duration=duration, plan=plan, model=model)
        return _output(score, data, f"{rules.summary(chosen)} (seed {seed}, planned for {duration:g} s).")


def _output(score: str, data: dict[str, Any], summary: str) -> io.NodeOutput:
    report = Report("composer", Status.OK, summary, (), data)
    return io.NodeOutput(
        score, report, ui={"plenio_summary": [{"status": "ok", "markdown": f"**{summary}**"}]}
    )


class PlenioComposerChoice(io.ComfyNode):
    """The ABC composer of a YuE2 workflow in its first group (and App mode, and the Song API's ``score.composer``):
    it sets the YuE2 Plan block's composer. Its line says who writes the score and whether ACE is set up here."""

    @classmethod
    def define_schema(cls) -> io.Schema:
        return io.Schema(
            node_id="PlenioComposerChoice",
            # the summary is re-sent on every run, also when the node is cached (ComfyUI keeps its UI)
            has_intermediate_output=True,
            display_name="Composer Choice",
            category="Plenio/Score",
            description=(
                f"{rules.HELPER} Link it to the YuE2 Plan block's ABC composer. {rules.LOCKED} Planning off: neither "
                "composer runs."
            ),
            inputs=[
                io.Combo.Input(
                    "composer",
                    options=list(rules.CHOICES),
                    default=rules.DEFAULT,
                    display_name=rules.LABEL,
                    tooltip=f"{rules.HELPER} ACE Music v1 Flash needs its checkpoint (Plenio Setup) and a ComfyUI "
                    "newer than 0.48.2.",
                ),
            ],
            outputs=[
                io.AnyType.Output(display_name="composer", tooltip="The choice, for the YuE2 Plan block."),
            ],
        )

    @classmethod
    def execute(cls, composer: str) -> io.NodeOutput:
        chosen = rules.choice(composer)
        status, text = "ok", rules.summary(chosen)
        if chosen == rules.ACE:
            missing = rules.ENGINE_OF[rules.ACE] in host.missing_engines()
            if missing or host.model_file("checkpoints", host.ACE_CHECKPOINT) is None:
                status = "warning"
                text += (
                    ". ACE Music v1 Flash is not set up here: "
                    + ("update ComfyUI (newer than 0.48.2)" if missing else "download it in Plenio Setup")
                    + " - a kept score still renders"
                )
        return io.NodeOutput(chosen, ui={"plenio_summary": [{"status": status, "markdown": f"**{text}.**"}]})
