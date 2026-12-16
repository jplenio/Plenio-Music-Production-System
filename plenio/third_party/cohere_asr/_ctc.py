"""CTC forced alignment: where each label of a known text lies in the frames of a CTC head.

Plenio's own code, not upstream's: the same two functions, with the same results, as
``torchaudio.functional.forced_align`` and ``merge_tokens``, which torchaudio has deprecated. One text at a time.
"""

from __future__ import annotations

from dataclasses import dataclass

import numpy as np
import torch


@dataclass(frozen=True)
class TokenSpan:
    """One label and the frames ``start`` (included) to ``end`` (excluded) it was found in."""

    token: int
    start: int
    end: int


def forced_align(
    log_probs: torch.Tensor, targets: torch.Tensor, blank: int = 0
) -> tuple[torch.Tensor, torch.Tensor]:
    """The most probable path of ``targets`` (1, labels) through ``log_probs`` (1, frames, classes): the label of
    every frame, and its log probability."""
    scores = log_probs[0].detach().float().cpu().numpy().astype(np.float64)
    labels = targets[0].tolist()
    frames = len(scores)
    repeats = sum(a == b for a, b in zip(labels, labels[1:], strict=False))
    if frames < len(labels) + repeats:
        raise ValueError(f"{frames} frames are too few for {len(labels)} labels with {repeats} repeats.")
    # the states: blank, label, blank, label, ... blank
    states = np.full(2 * len(labels) + 1, blank)
    states[1::2] = labels
    # a blank between two different labels may be left out, between two equal ones it may not
    skip = np.zeros(len(states), dtype=bool)
    skip[3::2] = states[3::2] != states[1:-2:2]
    emitted = scores[:, states]
    best = np.full(len(states), -np.inf)
    best[:2] = emitted[0, :2]
    steps = np.zeros((frames, len(states)), dtype=np.int8)
    for frame in range(1, frames):
        stay = best
        one = np.concatenate([[-np.inf], best[:-1]])
        two = np.where(skip, np.concatenate([[-np.inf, -np.inf], best[:-2]])[: len(states)], -np.inf)
        choice = np.where((two > one) & (two > stay), 2, np.where(one > stay, 1, 0))
        steps[frame] = choice
        best = np.choose(choice, [stay, one, two]) + emitted[frame]
    state = len(states) - 1
    if len(states) > 1 and best[-2] >= best[-1]:
        state -= 1
    path = np.zeros(frames, dtype=np.int64)
    for frame in range(frames - 1, -1, -1):
        path[frame] = states[state]
        state -= int(steps[frame, state])
    along = torch.from_numpy(scores[np.arange(frames), path]).float()
    return torch.from_numpy(path)[None], along[None]


def merge_tokens(tokens: torch.Tensor, scores: torch.Tensor, blank: int = 0) -> list[TokenSpan]:
    """The labels of a path with their frames: equal neighbours are one label, blanks are none (``scores`` is
    unused; torchaudio's function takes it)."""
    path = tokens.tolist()
    spans = []
    start = 0
    for end in range(1, len(path) + 1):
        if end == len(path) or path[end] != path[start]:
            if path[start] != blank:
                spans.append(TokenSpan(path[start], start, end))
            start = end
    return spans
