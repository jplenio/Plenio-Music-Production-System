"""Waiting until the graphics memory of a process that ended is free again (``plenio.core.gpu_memory``)."""

from __future__ import annotations

from collections.abc import Callable

from plenio.core.gpu_memory import MARGIN_BYTES, POLL_S, wait_until_free

GIB = 1024**3


class Card:
    """A card whose memory comes back at ``back_at`` seconds, on a clock that only ``sleep`` moves."""

    def __init__(self, before: int, after: int, back_at: float) -> None:
        self.now, self.before, self.after, self.back_at = 0.0, before, after, back_at

    def free(self) -> int:
        return self.after if self.now >= self.back_at else self.before

    def sleep(self, seconds: float) -> None:
        self.now += seconds

    def wait(self, target: int, free: Callable[[], int | None] | None = None) -> float:
        return wait_until_free(
            free or self.free, target, timeout_s=5.0, sleep=self.sleep, clock=lambda: self.now
        )


def test_it_waits_until_the_memory_is_back() -> None:
    card = Card(5 * GIB, 11 * GIB, back_at=1.3)
    assert 1.3 <= card.wait(11 * GIB) <= 1.3 + 2 * POLL_S


def test_memory_that_was_never_taken_costs_no_time() -> None:
    assert Card(11 * GIB, 11 * GIB, back_at=0).wait(11 * GIB) == 0


def test_a_little_less_than_before_is_enough() -> None:
    assert Card(0, 11 * GIB - MARGIN_BYTES, back_at=0).wait(11 * GIB) == 0


def test_memory_another_program_took_meanwhile_ends_the_wait() -> None:
    assert 5.0 <= Card(5 * GIB, 11 * GIB, back_at=99).wait(11 * GIB) <= 5.0 + 2 * POLL_S


def test_a_card_that_tells_nothing_is_not_waited_for() -> None:
    assert Card(0, 0, back_at=0).wait(11 * GIB, free=lambda: None) == 0
