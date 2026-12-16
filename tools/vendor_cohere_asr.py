"""Vendor Cohere Transcribe 2's inference code from transformers >= 5.27 into ``plenio/third_party/cohere_asr``.

The model is native in transformers from 5.27 on; ComfyUI ships an older 5.x. This tool copies the model's modules
(Apache-2.0) and makes them run on the host's version without touching it:

- relative imports become absolute, and the helpers the older transformers lacks are copied into ``_compat.py`` -
  with the table that names the checkpoint's weights as the model does;
- the decoder's cache gets its older name back (``past_key_values``; 5.27 calls it ``cache``);
- four small replacements, each with its reason (``REPLACEMENTS``).

``NOTICE.md`` records the version, the SHA-256 of every upstream and vendored file and these changes. Re-run it
after choosing another transformers version, then run the tests (``tests/unit/test_asr_engines.py``):

    git clone --depth 1 --branch v5.27.1 https://github.com/huggingface/transformers <folder>
    <python> tools/vendor_cohere_asr.py --source <folder>
"""

from __future__ import annotations

import argparse
import re
from pathlib import Path

from vendor_qwen3_asr import PROJECT, absolute_imports, definition, sha256

TARGET = PROJECT / "plenio" / "third_party" / "cohere_asr"
FILES = {
    "configuration_cohere_asr_v2.py": "models/cohere_asr_v2",
    "feature_extraction_cohere_asr.py": "models/cohere_asr",
    "modeling_cohere_asr_v2.py": "models/cohere_asr_v2",
    "processing_cohere_asr_v2.py": "models/cohere_asr_v2",
}
MISSING = {
    "make_audio_chat_template_content": "audio_utils",
    "make_list_of_audio_chat_template": "audio_utils",
    "prepare_prompt_input": "processing_utils",
}
"""Names transformers 5.5 lacks, and the 5.27 module they are copied from."""
COMPAT_HEADER = '''"""Helpers of transformers {version} that older 5.x releases lack, copied unchanged (Apache-2.0).

Written by ``tools/vendor_cohere_asr.py``; do not edit.
"""

from __future__ import annotations

from transformers.audio_utils import AudioInput, make_list_of_audio
from transformers.core_model_loading import WeightRenaming

'''
DEPRECATED = '@deprecate_kwarg("past_key_values", "5.40.0", new_name="cache")'
REPLACEMENTS: dict[str, list[tuple[str, str, str]]] = {
    "configuration_cohere_asr_v2.py": [
        (
            "    sub_configs_defaults = {",
            "    sub_configs = {",
            "transformers before 5.27 makes no parts of a configuration from `sub_configs_defaults`",
        ),
        (
            "    alignment_head_config: dict | CohereAsrV2AlignmentHeadConfig | None = None\n",
            """    alignment_head_config: dict | CohereAsrV2AlignmentHeadConfig | None = None

    def __post_init__(self, **kwargs):  # Plenio: the parts are made here
        for name, part in self.sub_configs.items():
            value = getattr(self, name)
            if not isinstance(value, part):
                setattr(self, name, part(**{k: v for k, v in (value or {}).items() if k != "model_type"}))
        super().__post_init__(**kwargs)
""",
            "the parts are made after the fields are set",
        ),
    ],
    "feature_extraction_cohere_asr.py": [
        (
            "            dtype=np.float32,\n",
            "",
            "the older `mel_filter_bank` has no `dtype`: the filters are rounded to float32 afterwards",
        ),
        (
            "np.ascontiguousarray(mel_filters.T)",
            "np.ascontiguousarray(mel_filters.T, dtype=np.float32)",
            "as above",
        ),
    ],
    "modeling_cohere_asr_v2.py": [
        (
            "output_hidden_states=layers",
            "output_hidden_states=True",
            "the older encoder keeps all hidden states or none; the heads read the same two",
        ),
    ],
    "processing_cohere_asr_v2.py": [
        (
            "if is_torchaudio_available():\n    from torchaudio.functional import forced_align, merge_tokens\n",
            "from ._ctc import forced_align, merge_tokens\n",
            "torchaudio has deprecated its forced alignment; `_ctc.py` is Plenio's, with the same results",
        ),
        (
            '    @requires(backends=("torchaudio",))\n',
            "",
            "as above",
        ),
    ],
}


def older_cache_name(text: str) -> tuple[str, list[str]]:
    """``cache`` -> ``past_key_values`` wherever the model's code means the decoder's cache."""
    text = re.sub(rf"^ *{re.escape(DEPRECATED)}\n", "", text, flags=re.M)
    text = text.replace("from transformers.utils.deprecation import deprecate_kwarg\n", "")
    text = re.sub(r"(?<![\w.])cache\b", "past_key_values", text)
    text = re.sub(r"(decoder_outputs|outputs)\.cache\b", r"\1.past_key_values", text)
    return text, ["the decoder's `cache` -> `past_key_values`, its name before transformers 5.27"]


def weight_names(source: Path) -> str:
    """The checkpoint's entry of transformers' table of weight names, as ``WEIGHT_NAMES``."""
    text = (source / "conversion_mapping.py").read_text(encoding="utf-8")
    start = text.index('"cohere_asr_v2": [') + len('"cohere_asr_v2": ')
    end = text.index("\n        ],\n", start)
    lines = [line[8:] if line.startswith("        ") else line for line in text[start:end].splitlines()]
    return "WEIGHT_NAMES = " + "\n".join(lines) + "\n]\n"


def main() -> int:
    parser = argparse.ArgumentParser(description=__doc__.splitlines()[0])
    parser.add_argument(
        "--source", required=True, type=Path, help="a checkout of transformers at a release tag"
    )
    args = parser.parse_args()
    source: Path = args.source / "src" / "transformers"
    version = re.search(r'__version__ = "([^"]+)"', (source / "__init__.py").read_text(encoding="utf-8"))
    if version is None:
        raise SystemExit(f"no transformers in {source}")
    TARGET.mkdir(parents=True, exist_ok=True)
    rows: list[tuple[str, str, str, str]] = []
    notes: list[str] = []
    for name, folder in FILES.items():
        upstream = source / folder / name
        text, changes = absolute_imports(upstream.read_text(encoding="utf-8"), MISSING)
        if name.startswith("modeling"):
            text, renamed = older_cache_name(text)
            changes += renamed
        for old, new, why in REPLACEMENTS.get(name, []):
            if text.count(old) != 1:
                raise SystemExit(
                    f"{name}: {old!r} is there {text.count(old)} times - review the replacements"
                )
            text = text.replace(old, new)
            changes.append(f"`{old.strip().splitlines()[0]}` changed: {why}")
        (TARGET / name).write_bytes(text.encode("utf-8"))
        rows.append((name, f"`transformers/{folder}/{name}`", sha256(upstream), sha256(TARGET / name)))
        notes += [f"- `{name}`: {change}" for change in dict.fromkeys(changes)]
    compat = [COMPAT_HEADER.format(version=version.group(1))]
    compat += [definition(source / f"{module}.py", name) for name, module in MISSING.items()]
    compat.append(weight_names(source))
    (TARGET / "_compat.py").write_bytes("\n\n".join(compat).encode("utf-8"))
    rows.append(
        (
            "_compat.py",
            "copies from `transformers/{audio_utils,conversion_mapping,processing_utils}.py`",
            "-",
            sha256(TARGET / "_compat.py"),
        )
    )
    licence = args.source / "LICENSE"
    (TARGET / "LICENSE").write_bytes(licence.read_bytes().replace(b"\r\n", b"\n"))
    rows.append(("LICENSE", "transformers' LICENSE (Apache-2.0)", "-", sha256(TARGET / "LICENSE")))
    table = "\n".join(f"| `{a}` | {b} | `{c}` | `{d}` |" for a, b, c, d in rows)
    notice = f"""# Cohere Transcribe 2 (vendored inference code)

Upstream: the `cohere_asr_v2` model of [huggingface/transformers](https://github.com/huggingface/transformers)
**{version.group(1)}** (Apache-2.0, see `LICENSE`), written by `tools/vendor_cohere_asr.py`; do not edit by hand.
Weights: [CohereLabs/cohere-transcribe-2.0](https://huggingface.co/CohereLabs/cohere-transcribe-2.0) (Apache-2.0).

Vendored for Plenio's lyrics ASR (Transcribe Lyrics, Best Take, the lyrics subtitles of Export Release):
transformers supports the model natively only from 5.27 on, ComfyUI ships an older 5.x, and Plenio installs no
packages. The code runs only in the ASR worker process (`plenio.workers.asr`), never in ComfyUI's process.

## Files

| Path | Upstream | SHA-256 upstream | SHA-256 vendored |
|---|---|---|---|
{table}

## Deliberate changes

{chr(10).join(notes)}
- `_compat.py`: {", ".join(f"`{n}`" for n in MISSING)} copied unchanged from transformers {version.group(1)},
  and `WEIGHT_NAMES`, the model's entry of its table of checkpoint names
- `__init__.py` and `_ctc.py` are Plenio's: the first registers the model in the worker and builds the processor
  and the request, the second is the forced alignment of the word times
"""
    (TARGET / "NOTICE.md").write_bytes(notice.encode("utf-8"))
    print(f"vendored transformers {version.group(1)} into {TARGET}")
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
