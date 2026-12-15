"""Plenio blocks saved in a workflow before they followed the brief's creativity, brought up to date when the
workflow opens (owner's report 2026-10-20: creativity 100, and the song's plan and take sampling were 50's).

ComfyUI keeps the inner graph of every block in the workflow that uses it (``definitions.subgraphs``). A
workflow saved before 1.0.2 - a tab the browser restores, a file, a release record - keeps blocks whose
writer, plan and take sampling are fixed numbers, while its Song Brief, a node of the package, already has
the creativity slider: the slider then changed the writer's rules and nothing else. When such a workflow
opens, the frontend (``frontend/src/extension/blocks.ts``) has it brought up to date here: each such block
becomes the current one (the definition the package ships in ``subgraphs/``, under the id its instances use),
its instances get the new inputs, and the YuE2 blocks' *creativity* is linked from the brief - in the graph,
exactly as the current templates have it. At 50 the Creativity nodes give the numbers the blocks had (ACE Music v1
Flash's: at 100). The same holds for the ACE blocks and the ABC composer of 2.5.0, which sampled with ACE's own
values whatever the brief said.

A block is kept as it is, and named, when the current one does not fit in its place: other inputs or
outputs (inputs and outputs it adds after the old ones are fine), or a node behind the sampling that differs from the current block's (a value set by hand inside
the block, which would be lost - or a block of a ComfyUI whose nodes have other fields). The writer's answer
length and context are not set by hand when they are what an earlier version shipped (``OLD_LLM_LIMITS``): the
current block takes their place with its own.
"""

from __future__ import annotations

import copy
from collections.abc import Iterable, Mapping, Sequence
from dataclasses import dataclass
from typing import Any

CREATIVITY_NODE = "PlenioCreativity"
COMPOSER_NODE = "PlenioAbcComposer"
"""Takes the creativity itself, for ACE Music v1 Flash's sampling (2.5.0's did not)."""
BRIEF_NODES = ("PlenioSongBrief", "PlenioCoverBrief")
CREATIVITY = "creativity"
"""The brief's output and the YuE2 blocks' input that carry the creativity."""
OLD_MAX_TOKENS = (1024, 2048, 6144)
OLD_CONTEXTS = (8192, 12288)
OLD_LLM_LIMITS: dict[str, dict[int, tuple[int, ...]]] = {
    "TextGenerate": {1: OLD_MAX_TOKENS},
    "PlenioLocalLLM": {4: OLD_MAX_TOKENS, 7: OLD_CONTEXTS},
}
"""The answer lengths and contexts the blocks' LLM nodes had before 1.5.0 (16 384 and 24 576 since), by the
position in the node's ``widgets_values`` (max_length; max_tokens and context) - the frontend raises them in a
saved workflow's blocks too (``frontend/src/extension/llmLimits.ts``)."""


@dataclass(frozen=True)
class Block:
    """A current block: its definition and its instance as the blueprint file has it."""

    definition: Mapping[str, Any]
    instance: Mapping[str, Any]

    @property
    def name(self) -> str:
        return str(self.definition.get("name") or self.definition.get("id"))


@dataclass(frozen=True)
class Upgrade:
    workflow: dict[str, Any]
    updated: tuple[str, ...] = ()
    """The blocks brought up to date (by name)."""
    kept: tuple[tuple[str, str], ...] = ()
    """The blocks left as they were: (name, why)."""
    linked: tuple[str, ...] = ()
    """The blocks whose creativity now comes from the brief."""
    unlinked: tuple[tuple[str, str], ...] = ()
    """The blocks whose creativity could not be linked from the brief: (name, why) - their own slider counts."""


def _nodes(definition: Mapping[str, Any]) -> list[Mapping[str, Any]]:
    return [node for node in definition.get("nodes") or [] if isinstance(node, Mapping)]


def _names(slots: Any) -> list[str]:
    return [str(slot.get("name")) for slot in slots or [] if isinstance(slot, Mapping)]


def has_creativity(definition: Mapping[str, Any]) -> bool:
    return any(node.get("type") == CREATIVITY_NODE for node in _nodes(definition))


def _linked(node: Mapping[str, Any], name: str) -> bool:
    return any(
        isinstance(slot, Mapping) and slot.get("name") == name and slot.get("link") is not None
        for slot in node.get("inputs") or []
    )


def _composers(definition: Mapping[str, Any]) -> list[Mapping[str, Any]]:
    return [node for node in _nodes(definition) if node.get("type") == COMPOSER_NODE]


def follows_creativity(definition: Mapping[str, Any]) -> bool:
    """Whether the creativity reaches all of the block's sampling: it has a Creativity node, and its ABC
    composers - a block from before 2.5 has none - get the creativity too."""
    return has_creativity(definition) and all(_linked(node, CREATIVITY) for node in _composers(definition))


def current_blocks(files: Iterable[Mapping[str, Any]]) -> dict[str, Block]:
    """The blocks of the blueprint files (``subgraphs/*.json``) that have Creativity nodes, by definition id."""
    blocks: dict[str, Block] = {}
    for data in files:
        definitions = (data.get("definitions") or {}).get("subgraphs") or []
        for definition in definitions:
            if not isinstance(definition, Mapping) or not has_creativity(definition):
                continue
            instance = next(
                (
                    node
                    for node in data.get("nodes") or []
                    if isinstance(node, Mapping) and node.get("type") == definition.get("id")
                ),
                {},
            )
            blocks[str(definition.get("id"))] = Block(definition, instance)
    return blocks


def brief_outputs(templates: Iterable[Mapping[str, Any]]) -> dict[str, list[Mapping[str, Any]]]:
    """The outputs of each brief as the current templates have them (the most complete one of each kind)."""
    found: dict[str, list[Mapping[str, Any]]] = {}
    for workflow in templates:
        for node in workflow.get("nodes") or []:
            if not isinstance(node, Mapping) or node.get("type") not in BRIEF_NODES:
                continue
            outputs = [slot for slot in node.get("outputs") or [] if isinstance(slot, Mapping)]
            if len(outputs) > len(found.get(str(node["type"]), [])):
                found[str(node["type"])] = outputs
    return found


def _block_for(definition: Mapping[str, Any], blocks: Mapping[str, Block]) -> Block | None:
    block = blocks.get(str(definition.get("id")))
    if block is None:
        block = next((b for b in blocks.values() if b.name == definition.get("name")), None)
    return block


def outdated(workflow: Mapping[str, Any], blocks: Mapping[str, Block]) -> list[str]:
    """The workflow's blocks the creativity does not reach while it reaches the current block (by name)."""
    return [
        str(definition.get("name") or definition.get("id"))
        for definition in (workflow.get("definitions") or {}).get("subgraphs") or []
        if isinstance(definition, Mapping)
        and not follows_creativity(definition)
        and _block_for(definition, blocks) is not None
    ]


def _same(a: Any, b: Any) -> bool:
    """Values equal as a workflow stores them: an empty text and nothing alike (a field fed by a link), a
    whole number and the same float alike (``360`` and ``360.0``)."""
    if a in (None, "") and b in (None, ""):
        return True
    if isinstance(a, bool) or isinstance(b, bool):
        return a is b
    if isinstance(a, int | float) and isinstance(b, int | float):
        return abs(float(a) - float(b)) < 1e-9
    if isinstance(a, list) and isinstance(b, list):
        return len(a) == len(b) and all(_same(x, y) for x, y in zip(a, b, strict=True))
    return bool(a == b)


def sampled_nodes(definition: Mapping[str, Any]) -> set[int]:
    """The ids of the nodes a block's Creativity nodes feed (the sampling fields)."""
    sources = {node.get("id") for node in _nodes(definition) if node.get("type") == CREATIVITY_NODE}
    return {
        int(link["target_id"])
        for link in definition.get("links") or []
        if isinstance(link, Mapping)
        and link.get("origin_id") in sources
        and isinstance(link.get("target_id"), int)
    }


def misfit(old: Mapping[str, Any], current: Mapping[str, Any]) -> str | None:
    """Why the current block cannot take the place of ``old`` (``None``: it can)."""
    old_inputs, new_inputs = _names(old.get("inputs")), _names(current.get("inputs"))
    if new_inputs[: len(old_inputs)] != old_inputs:
        return "its inputs differ from the current block's"
    old_outputs, new_outputs = _names(old.get("outputs")), _names(current.get("outputs"))
    if new_outputs[: len(old_outputs)] != old_outputs:
        return "its outputs differ from the current block's"
    inner = {node.get("id"): node for node in _nodes(old)}
    fresh = {node.get("id"): node for node in _nodes(current)}
    last = max((i for i in inner if isinstance(i, int)), default=0)
    for node_id in sorted(sampled_nodes(current)):
        before, now = inner.get(node_id), fresh[node_id]
        if before is None and node_id > last:
            continue  # a node the current block adds after the old ones (the render blocks' retakes)
        if before is None or before.get("type") != now.get("type"):
            return "its sampling nodes differ from the current block's"
        if not _same(_shipped_limits(before, now), now.get("widgets_values")):
            return f"its node {now.get('title') or now.get('type')} was changed inside the block"
    for node in _composers(old):  # the composer and its loop are the block's own inputs
        if not (_linked(node, "composer") and _linked(node, "abc_loop")):
            return f"its node {node.get('title') or 'ABC Composer'} was changed inside the block"
    return None


def _shipped_limits(before: Mapping[str, Any], now: Mapping[str, Any]) -> Any:
    """``before``'s values with an LLM limit an earlier version shipped taken as ``now``'s (not set by hand)."""
    values, current = before.get("widgets_values"), now.get("widgets_values")
    limits = OLD_LLM_LIMITS.get(str(before.get("type")))
    if not limits or not isinstance(values, list) or not isinstance(current, list):
        return values
    values = list(values)
    for index, old in limits.items():
        if (
            index < min(len(values), len(current))
            and not isinstance(values[index], bool)
            and values[index] in old
        ):
            values[index] = current[index]
    return values


def _next_link_id(workflow: dict[str, Any]) -> int:
    ids = [workflow.get("last_link_id") or 0, (workflow.get("state") or {}).get("lastLinkId") or 0]
    for link in workflow.get("links") or []:
        ids.append(
            link[0]
            if isinstance(link, list) and link
            else (link.get("id") if isinstance(link, Mapping) else 0)
        )
    number = max(int(i) for i in ids if isinstance(i, int) and not isinstance(i, bool)) + 1
    workflow["last_link_id"] = number
    if isinstance(workflow.get("state"), dict) and "lastLinkId" in workflow["state"]:
        workflow["state"]["lastLinkId"] = number
    return number


def _brief_output(brief: dict[str, Any], known: Sequence[Mapping[str, Any]]) -> int | None:
    """The slot of the brief's creativity output; a brief saved before it had one gets the outputs it lacks
    (as the current templates have them) - ``None`` when its outputs are not the start of those."""
    outputs = brief.get("outputs")
    if not isinstance(outputs, list):
        outputs = brief["outputs"] = []
    names = _names(outputs)
    if CREATIVITY in names:
        return names.index(CREATIVITY)
    known_names = _names(known)
    if CREATIVITY not in known_names or known_names[: len(names)] != names:
        return None
    for slot in known[len(outputs) :]:
        outputs.append({**copy.deepcopy(dict(slot)), "links": None})
    return known_names.index(CREATIVITY)


def _link_creativity(
    workflow: dict[str, Any],
    brief: dict[str, Any],
    output: int,
    instance: dict[str, Any],
    slot: int,
) -> None:
    link_id = _next_link_id(workflow)
    links = workflow.setdefault("links", [])
    if links and isinstance(links[0], Mapping):
        links.append(
            {
                "id": link_id,
                "origin_id": brief["id"],
                "origin_slot": output,
                "target_id": instance["id"],
                "target_slot": slot,
                "type": "INT",
            }
        )
    else:
        links.append([link_id, brief["id"], output, instance["id"], slot, "INT"])
    out = brief["outputs"][output]
    out["links"] = [*(out.get("links") or []), link_id]
    instance["inputs"][slot]["link"] = link_id


def upgrade(
    workflow: Mapping[str, Any],
    blocks: Mapping[str, Block],
    briefs: Mapping[str, Sequence[Mapping[str, Any]]],
) -> Upgrade:
    """``workflow`` with its blocks brought up to date (a copy; ``briefs``: :func:`brief_outputs`)."""
    result: dict[str, Any] = copy.deepcopy(dict(workflow))
    definitions = (result.get("definitions") or {}).get("subgraphs")
    if not isinstance(definitions, list):
        return Upgrade(result)
    updated: list[str] = []
    kept: list[tuple[str, str]] = []
    replaced: dict[str, tuple[Block, list[str], list[str]]] = {}
    for index, old in enumerate(definitions):
        if not isinstance(old, Mapping) or follows_creativity(old):
            continue
        block = _block_for(old, blocks)
        if block is None:
            continue
        name = str(old.get("name") or block.name)
        why = misfit(old, block.definition)
        if why:
            kept.append((name, why))
            continue
        definitions[index] = {**copy.deepcopy(dict(block.definition)), "id": old.get("id")}
        replaced[str(old.get("id"))] = (
            block,
            _names(old.get("inputs")),
            _names(block.definition.get("inputs")),
        )
        updated.append(name)
    linked: list[str] = []
    unlinked: list[tuple[str, str]] = []
    nodes = [node for node in result.get("nodes") or [] if isinstance(node, dict)]
    brief_nodes = [node for node in nodes if node.get("type") in BRIEF_NODES]
    for node in nodes:
        entry = replaced.get(str(node.get("type")))
        if entry is None:
            continue
        block, before, after = entry
        inputs = node.get("inputs")
        if not isinstance(inputs, list):
            inputs = node["inputs"] = []
        names = _names(inputs)
        if (
            after[: len(names)] == names
        ):  # the instance's inputs in its block's order: the missing ones after them
            fresh = {str(slot.get("name")): slot for slot in block.instance.get("inputs") or []}
            for name in after[len(names) :]:
                inputs.append({**copy.deepcopy(dict(fresh.get(name) or {"name": name})), "link": None})
            values, defaults = node.get("widgets_values"), block.instance.get("widgets_values")
            if isinstance(values, list) and isinstance(defaults, list) and len(values) < len(defaults):
                values.extend(copy.deepcopy(defaults[len(values) :]))
        # outputs the current block adds after the old ones (the render blocks' retakes, 2026-10-24)
        outputs = node.get("outputs")
        current_outputs = [slot for slot in block.instance.get("outputs") or [] if isinstance(slot, Mapping)]
        if isinstance(outputs, list) and _names(current_outputs)[: len(outputs)] == _names(outputs):
            for added in current_outputs[len(outputs) :]:
                outputs.append({**copy.deepcopy(dict(added)), "links": None})
        if CREATIVITY not in after[len(before) :]:
            continue
        label = str(node.get("title") or block.name)
        names = _names(inputs)
        if CREATIVITY not in names:
            unlinked.append((label, "its inputs are not in the order of its block"))
            continue
        slot = names.index(CREATIVITY)
        if inputs[slot].get("link") is not None:
            continue
        if len(brief_nodes) != 1:
            unlinked.append((label, "the workflow has no single brief to link it from"))
            continue
        brief = brief_nodes[0]
        output = _brief_output(brief, briefs.get(str(brief.get("type"))) or [])
        if output is None:
            unlinked.append((label, "the brief is from a version without the creativity output"))
            continue
        _link_creativity(result, brief, output, node, slot)
        linked.append(label)
    return Upgrade(result, tuple(updated), tuple(kept), tuple(linked), tuple(unlinked))


# --- the model blocks (2.0) ---------------------------------------------------------------------------------------

MODEL_CHOICE = "PlenioModelChoice"
LOADER_FILES = {
    "CheckpointLoaderSimple": "ckpt_name",
    "UNETLoader": "unet_name",
    "CLIPLoader": "clip_name",
    "VAELoader": "vae_name",
    "LoraLoader": "lora_name",
}
"""ComfyUI's loaders whose file a Model Choice gives (the file is their first value)."""


def has_model_choice(definition: Mapping[str, Any]) -> bool:
    return any(node.get("type") == MODEL_CHOICE for node in _nodes(definition))


def model_blocks(files: Iterable[Mapping[str, Any]]) -> dict[str, Block]:
    """The model blocks of the blueprint files (``subgraphs/*.json``): those with Model Choice, by definition id."""
    blocks: dict[str, Block] = {}
    for data in files:
        for definition in (data.get("definitions") or {}).get("subgraphs") or []:
            if not isinstance(definition, Mapping) or not has_model_choice(definition):
                continue
            instance = next(
                (
                    node
                    for node in data.get("nodes") or []
                    if isinstance(node, Mapping) and node.get("type") == definition.get("id")
                ),
                {},
            )
            blocks[str(definition.get("id"))] = Block(definition, instance)
    return blocks


def models_outdated(workflow: Mapping[str, Any], blocks: Mapping[str, Block]) -> list[str]:
    """The workflow's model blocks without Model Choice whose current block has it (by name) - what *Bring this
    workflow's model blocks up to date* offers."""
    return [
        str(definition.get("name") or definition.get("id"))
        for definition in (workflow.get("definitions") or {}).get("subgraphs") or []
        if isinstance(definition, Mapping)
        and not has_model_choice(definition)
        and _block_for(definition, blocks) is not None
    ]


def _loaders(definition: Mapping[str, Any]) -> dict[str, list[Mapping[str, Any]]]:
    found: dict[str, list[Mapping[str, Any]]] = {}
    for node in _nodes(definition):
        if node.get("type") in LOADER_FILES:
            found.setdefault(str(node["type"]), []).append(node)
    return found


def _fed_loaders(definition: Mapping[str, Any]) -> list[tuple[dict[str, Any], dict[str, Any]]]:
    """``(Model Choice, loader)`` pairs of a block: each Model Choice and the loader its file goes to."""
    nodes = {node.get("id"): node for node in definition.get("nodes") or [] if isinstance(node, dict)}
    pairs = []
    for link in definition.get("links") or []:
        if not isinstance(link, Mapping):
            continue
        source, target = nodes.get(link.get("origin_id")), nodes.get(link.get("target_id"))
        if source and target and source.get("type") == MODEL_CHOICE and target.get("type") in LOADER_FILES:
            pairs.append((source, target))
    return pairs


def _hand_changed(old: Mapping[str, Any], current: Mapping[str, Any]) -> str | None:
    """A node inside the old block, other than its loaders, whose values differ from the current block's - set by
    hand: the block is kept rather than lose it."""
    fresh: dict[str, list[Mapping[str, Any]]] = {}
    for node in _nodes(current):
        fresh.setdefault(str(node.get("type")), []).append(node)
    # the same nodes, Model Choice aside: one added, removed or of another kind (a LoRA of one's own chained in, a
    # second VAE) would be lost or come back
    kinds = sorted(str(n.get("type")) for n in _nodes(old))
    current_kinds = sorted(str(n.get("type")) for n in _nodes(current) if n.get("type") != MODEL_CHOICE)
    if kinds != current_kinds:
        return "its nodes inside differ from the current block's (one added or removed by hand?)"
    seen: dict[str, int] = {}
    for node in _nodes(old):
        kind = str(node.get("type"))
        if kind in LOADER_FILES:
            continue
        index = seen.get(kind, 0)
        seen[kind] = index + 1
        candidates = fresh.get(kind) or []
        if index >= len(candidates):
            return f"it has a node the current block does not have ({node.get('title') or kind})"
        # a node without fields: no values saved, or an empty list - alike
        if not _same(node.get("widgets_values") or [], candidates[index].get("widgets_values") or []):
            return f"its node {node.get('title') or kind} was changed inside the block"
        if (node.get("mode") or 0) != (candidates[index].get("mode") or 0):
            return f"its node {node.get('title') or kind} was switched on or off inside the block"
    return None


def upgrade_models(workflow: Mapping[str, Any], blocks: Mapping[str, Block]) -> Upgrade:
    """``workflow`` with its model blocks made the current ones (a copy; ``blocks``: :func:`model_blocks`). Asked
    for, never done on opening: each Model Choice keeps the file the old loader had - the block's field on the
    block, the loader's own value inside it - so the workflow loads what it loaded. The old loaders' other values
    (an adapter switched on, its strengths, a weight type) go to the new loaders; a block with another node
    changed inside, or other inputs, is kept and named."""
    result: dict[str, Any] = copy.deepcopy(dict(workflow))
    definitions = (result.get("definitions") or {}).get("subgraphs")
    if not isinstance(definitions, list):
        return Upgrade(result)
    updated: list[str] = []
    kept: list[tuple[str, str]] = []
    for index, old in enumerate(definitions):
        if not isinstance(old, Mapping) or has_model_choice(old):
            continue
        block = _block_for(old, blocks)
        if block is None:
            continue
        name = str(old.get("name") or block.name)
        why = misfit(old, block.definition) or _hand_changed(old, block.definition)
        if why:
            kept.append((name, why))
            continue
        fresh: dict[str, Any] = {**copy.deepcopy(dict(block.definition)), "id": old.get("id")}
        before = _loaders(old)
        taken: dict[str, int] = {}
        for choice, loader in _fed_loaders(fresh):
            kind = str(loader["type"])
            position = taken.get(kind, 0)
            taken[kind] = position + 1
            olds = before.get(kind) or []
            if position >= len(olds):
                continue
            previous = olds[position]
            values = previous.get("widgets_values")
            if isinstance(values, list) and values and isinstance(values[0], str) and values[0]:
                component = (choice.get("widgets_values") or [""])[0]
                choice["widgets_values"] = [component, values[0]]  # the user's file: a pin, not auto
                loader["widgets_values"] = copy.deepcopy(values)
            if "mode" in previous:
                loader["mode"] = previous["mode"]
        definitions[index] = fresh
        updated.append(name)
    return Upgrade(result, tuple(updated), tuple(kept))
