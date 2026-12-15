"""Creativity: the brief's creativity as sampling values for one stage (the writer, the arrangement, YuE2's
plan or take, ACE Music v1 Flash's plan, score or take), inside the template blocks (owner's request 2026-10-19)."""

from __future__ import annotations

from typing import Any

from comfy_api.latest import io

from ...core.creativity import (
    CREATIVITY_DEFAULT,
    CREATIVITY_MAX,
    STAGES,
    creativity_value,
    describe,
    sampling,
)
from ..types import Brief

STAGE_TOOLTIP = (
    "writer: the first draft; arrangement: a creative mode's plan; plan and take: YuE2's score (ABC) and performance; "
    "ace_plan, ace_score and ace_take: ACE Music v1 Flash's plan (tempo, key), score and performance."
)
CREATIVITY_TOOLTIP = (
    "0 steady ... 50 the reference (the native defaults; ACE Music v1 Flash's are at 100) ... 100 experimental (the "
    "default) ... 200 adventurous. "
    "A connected brief's creativity takes its place."
)


class PlenioCreativity(io.ComfyNode):
    @classmethod
    def define_schema(cls) -> io.Schema:
        return io.Schema(
            node_id="PlenioCreativity",
            # the summary is re-sent on every run, also when the node is cached (ComfyUI keeps its UI)
            has_intermediate_output=True,
            display_name="Creativity",
            category="Plenio/Song",
            description=(
                "Turns the brief's creativity (0 steady, 100 the default, 200 adventurous) into the sampling of one "
                "stage: the writer's draft, a creative mode's arrangement, YuE2's plan or take, ACE Music v1 Flash's "
                "plan, score or take. YuE2's native values are at 50, ACE's at 100. Used inside the template blocks - "
                "the slider is on Song Brief and Cover Brief."
            ),
            inputs=[
                io.Combo.Input("stage", options=list(STAGES), default="take", tooltip=STAGE_TOOLTIP),
                io.Int.Input(
                    "creativity",
                    default=CREATIVITY_DEFAULT,
                    min=0,
                    max=CREATIVITY_MAX,
                    step=1,
                    display_mode=io.NumberDisplay.slider,
                    tooltip=CREATIVITY_TOOLTIP,
                ),
                Brief.Input("brief", optional=True, tooltip="Optional: its creativity is used instead."),
            ],
            outputs=[
                io.Float.Output(display_name="temperature", tooltip="For the stage's temperature field."),
                io.Float.Output(
                    display_name="top_p", tooltip="For the stage's top-p field (YuE2, ACE Music)."
                ),
                io.Int.Output(display_name="top_k", tooltip="For the stage's top-k field (YuE2, ACE Music)."),
            ],
        )

    @classmethod
    def execute(cls, stage: str, creativity: int = CREATIVITY_DEFAULT, brief: Any = None) -> io.NodeOutput:
        value = creativity_value(
            getattr(brief, "creativity", creativity) if brief is not None else creativity
        )
        chosen = sampling(value, stage)
        return io.NodeOutput(
            chosen.temperature,
            chosen.top_p,
            chosen.top_k,
            ui={
                "plenio_summary": [
                    {
                        "status": "ok",
                        "markdown": f"Creativity {describe(value)} - {stage}: temperature {chosen.temperature}, "
                        f"top-p {chosen.top_p}, top-k {chosen.top_k}",
                    }
                ]
            },
        )
