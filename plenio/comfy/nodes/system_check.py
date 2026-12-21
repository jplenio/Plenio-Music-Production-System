"""System Check node: installation and hardware diagnostics."""

from __future__ import annotations

import json
from typing import Any

from comfy_api.latest import io

from ...core.problem_report import for_the_network
from .. import host
from ..shared import system_report
from ..types import ReportType

PRIVATE_FACTS = frozenset({"config", "models_root", "misplaced", "asset_root", "asset_folders"})
"""Facts the full report leaves out: this computer's settings and folders (Plenio Setup shows them, on this
computer only)."""


RAW_FACTS_ELSEWHERE = (
    "Left out: this ComfyUI answers other computers too, and everyone who reaches it can read a node's output. The "
    "problem report of Plenio Setup has them, on this computer only."
)


class PlenioSystemCheck(io.ComfyNode):
    @classmethod
    def define_schema(cls) -> io.Schema:
        return io.Schema(
            node_id="PlenioSystemCheck",
            display_name="System Check",
            category="Plenio/Utilities",
            description=(
                "Shows ComfyUI and Plenio versions, GPUs and VRAM, which model files of each template are "
                "installed and the folder each one goes into (with its download link), the Plenio assets - the "
                "lyrics ASR - with their folders, optional packages, the offline/download policy and the hardware "
                "table (what the model fields on auto take on each card) with this machine's row. Nothing is changed."
            ),
            inputs=[
                io.Combo.Input(
                    "detail",
                    options=["summary", "full"],
                    default="summary",
                    tooltip="summary: readable overview. full: also the raw facts as JSON.",
                ),
            ],
            outputs=[
                ReportType.Output(display_name="report", tooltip="Report for Export Release or inspection.")
            ],
            is_output_node=True,
        )

    @classmethod
    def fingerprint_inputs(cls, **kwargs: Any) -> Any:
        return float("nan")  # facts change outside the graph: always re-run

    @classmethod
    def execute(cls, detail: str) -> io.NodeOutput:
        report, markdown = system_report()
        if detail == "full":
            if host.reached_from_the_network():
                markdown += f"\n\n### Raw facts\n\n{RAW_FACTS_ELSEWHERE}"
            else:
                facts = {k: v for k, v in report.data["facts"].items() if k not in PRIVATE_FACTS}
                markdown += "\n\n### Raw facts\n\n```json\n" + json.dumps(facts, indent=2) + "\n```"
        # ComfyUI keeps a node's output in /history, which everyone who reaches ComfyUI reads: no place on this
        # computer in it (the Registry's information-disclosure class); /plenio/system answers this computer only
        return io.NodeOutput(
            report,
            ui={"plenio_summary": [{"status": report.status.value, "markdown": for_the_network(markdown)}]},
        )
