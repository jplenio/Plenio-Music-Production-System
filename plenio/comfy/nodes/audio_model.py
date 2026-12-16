"""Load Audio Model: a super-resolution or separation model for HQ 2, Refine and Separate Stems (experimental)."""

from __future__ import annotations

from typing import Any

from comfy_api.latest import io

from ...core.errors import PlenioModelError
from ...core.modelplan import AUTO
from ...core.models import AUDIO_MODEL_COMPONENTS, AUDIO_MODEL_FOLDERS
from .. import audio_models, host, setup
from ..types import AudioModelType
from .model_choice import file_for_run


class PlenioAudioModelLoader(io.ComfyNode):
    @classmethod
    def define_schema(cls) -> io.Schema:
        return io.Schema(
            node_id="PlenioAudioModelLoader",
            display_name="Load Audio Model",
            category="Plenio/Audio",
            is_experimental=True,
            description=(
                "Loads a super-resolution model (for HQ 2 · Regenerate Highs and Refine) from models/audio_sr "
                "or a separation model (for Separate Stems) from models/audio_separation. A file of another "
                "architecture is refused with a message; Refine's 'resample only' engine needs no model at all."
            ),
            inputs=[
                io.DynamicCombo.Input(
                    "kind",
                    options=[
                        io.DynamicCombo.Option(
                            kind,
                            [
                                io.Combo.Input(
                                    "model",
                                    options=[AUTO, *host.model_files(folder)],
                                    default=AUTO,
                                    tooltip="auto: the file of Plenio's catalogue - Plenio Setup downloads it. "
                                    f"Or a file of your own in models/{folder}.",
                                )
                            ],
                        )
                        for kind, folder in AUDIO_MODEL_FOLDERS.items()
                    ],
                    tooltip=(
                        "super-resolution: for HQ 2 · Regenerate Highs and Refine (48 kHz); separation: for "
                        "Separate Stems."
                    ),
                )
            ],
            outputs=[
                AudioModelType.Output(
                    display_name="model",
                    tooltip="The loaded model, for HQ 2 and Refine (super-resolution) or Separate Stems.",
                )
            ],
        )

    @classmethod
    def validate_inputs(cls, **kwargs: Any) -> bool | str:
        # ComfyUI then leaves the file list to this node: a model file that is not installed is no error
        # until the model is needed - HQ 2 with HQ mastering off never asks for it (lazy), and execute says
        # where the file goes.
        kind = kwargs.get("kind")
        name = str(kind.get("kind", "")) if isinstance(kind, dict) else str(kind or "")
        if name and name not in AUDIO_MODEL_FOLDERS:
            return f"Unknown model kind {name!r}; use one of {list(AUDIO_MODEL_FOLDERS)}."
        return True

    @classmethod
    def execute(cls, kind: dict[str, Any]) -> io.NodeOutput:
        name = str(kind.get("kind", ""))
        file = str(kind.get("model", "") or "")
        folder = AUDIO_MODEL_FOLDERS.get(name, "")
        if file == AUTO and name in AUDIO_MODEL_COMPONENTS:
            # a file of the name is taken whatever its size: the engine says whether it can read it
            chosen = setup.choose(AUDIO_MODEL_COMPONENTS[name], AUTO)
            if not setup.is_here(chosen):
                chosen, _fetched = file_for_run(AUDIO_MODEL_COMPONENTS[name], AUTO)
            file = chosen.pick.file
        path = host.locate_model(folder, file) if file else None
        if path is None:
            raise PlenioModelError(
                f"The {name} model {file or '(none)'} is not in models/{folder}.",
                hint="Plenio Setup downloads the files of Plenio's catalogue (HQ mastering, Stems). Or put this "
                "one into that folder and press R.",
            )
        return io.NodeOutput(audio_models.load(name, file, path))
