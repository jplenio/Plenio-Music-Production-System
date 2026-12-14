"""Performance settings of a YuE2 song: how often ACE Music v1 Flash's language model loops while it writes the score,
and how many steps YuE2 samples a take with (2.5).

Both trade time for quality; neither needs more memory of the graphics card worth naming (the measurements are in
``docs/test-reports/2026-12-14-performance-presets.md``). The performance presets (``resources/presets/make.json``)
set them together with the lyrics fidelity and HQ mastering. Pure; standard library only.
"""

from __future__ import annotations

from typing import Any

LOOP_DEFAULT = 3
"""ACE's loop depth in a new song (the *Standard* preset): passes through the language model's shared layers for
each token of the score. ComfyUI's own node takes 2."""
LOOP_MIN, LOOP_MAX = 1, 6
LOOP_LABEL = "ABC loop (ACE)"
LOOP_TOOLTIP = (
    "How often ACE Music v1 Flash's language model goes through its shared layers per token of the score: 1 is "
    "the fastest, 3 the standard; more takes longer. Only when ACE writes the score."
)

STEPS_DEFAULT = 32
"""YuE2's sampling steps per take: as every YuE2 template rendered before 2.5 (the *Standard* preset)."""
STEPS_MIN, STEPS_MAX = 8, 100
STEPS_LABEL = "YuE2 steps"
STEPS_TOOLTIP = (
    "Sampling steps of each YuE2 take: 32 is the standard; fewer is faster, more takes longer. The time of a take "
    "grows with the steps; the memory it needs does not."
)


def loop_depth(value: Any) -> int:
    """A loop depth from a saved or sent value: a whole number within the range; anything else the default."""
    return _whole(value, LOOP_DEFAULT, LOOP_MIN, LOOP_MAX)


def steps(value: Any) -> int:
    """YuE2's steps from a saved or sent value: a whole number within the range; anything else the default."""
    return _whole(value, STEPS_DEFAULT, STEPS_MIN, STEPS_MAX)


def _whole(value: Any, default: int, low: int, high: int) -> int:
    if isinstance(value, bool):
        return default
    try:
        number = int(value)
    except (TypeError, ValueError):
        return default
    if number != value and not isinstance(value, str):
        return default
    return min(high, max(low, number))
