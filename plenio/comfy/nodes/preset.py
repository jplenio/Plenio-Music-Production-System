"""Performance Preset: the template's quality for one way of making a song - *Draft*, *Standard*, *High Quality*,
*Ultra (experimental)* (``resources/presets/make.json``, the same as the player's).

Choosing one sets the template's quality settings in the page - the ABC loop, the YuE2 steps, the lyrics fidelity
and HQ mastering - as visible changes that Ctrl+Z takes back; nothing is hidden in the run, and what the song is
(its length, vocals, style) stays. The node's title says *(modified)* when a setting differs from the preset. The
node itself does nothing when the workflow runs (it has no outputs). A workflow saved with a preset of 2.0 (*best*,
*party* ...) keeps its value and runs.
"""

from __future__ import annotations

from typing import Any

from comfy_api.latest import io

from ...core.presets import NONE, load_presets, offered
from ..shared import RESOURCES

PRESETS_FILE = RESOURCES / "presets" / "make.json"


def _ids() -> list[str]:
    return [NONE, *offered(load_presets(PRESETS_FILE))]


class PlenioPreset(io.ComfyNode):
    @classmethod
    def define_schema(cls) -> io.Schema:
        return io.Schema(
            node_id="PlenioPreset",
            display_name="Performance Preset",
            category="Plenio/Song",
            description=(
                "Sets the template's quality settings - the ABC loop, the YuE2 steps, the lyrics fidelity and HQ "
                "mastering - as the player's performance presets do. The changes are visible in the nodes, and "
                "Ctrl+Z takes them back; the title says (modified) when one differs. The node does nothing when "
                "the workflow runs."
            ),
            inputs=[
                io.Combo.Input(
                    "preset",
                    options=_ids(),
                    default="standard",
                    tooltip="draft: ABC loop 1, 16 steps. standard: the template (loop 3, 32 steps). high: 48 steps, "
                    "best of 2 takes. ultra (experimental): loop 4, 64 steps, best of 3 takes, HQ mastering. "
                    "none: sets nothing.",
                )
            ],
            outputs=[],
        )

    @classmethod
    def validate_inputs(cls, preset: str = NONE, **_: Any) -> bool | str:
        # a workflow saved with a preset of 2.0 (best, party ...) runs: the node sets nothing when it runs
        if preset == NONE or preset in load_presets(PRESETS_FILE):
            return True
        return f"Unknown preset {preset!r}. Choose one of {_ids()}."

    @classmethod
    def execute(cls, preset: str = NONE, **_: Any) -> io.NodeOutput:
        return io.NodeOutput()
