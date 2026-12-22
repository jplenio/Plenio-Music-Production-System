"""Wait until the graphics memory of a process that ended is free again.

Windows gives it back about a second after the process is gone (measured: 1.0 to 1.4 s after a writer of 10 GB).
A model ComfyUI loads in that second is kept on the card only in part, and stays so for its whole run: YuE2 wrote a
score at 7 to 17 tokens a second instead of 93. Standard library only.
"""

from __future__ import annotations

import time
from collections.abc import Callable

MARGIN_BYTES = 512 * 1024**2
"""Memory is back when this little is missing: other programs' windows take and give some all the time."""
TIMEOUT_S = 5.0
"""Another program may have taken the memory meanwhile: then the song goes on."""
POLL_S = 0.05


def wait_until_free(
    free: Callable[[], int | None],
    target: int,
    *,
    timeout_s: float = TIMEOUT_S,
    sleep: Callable[[float], None] = time.sleep,
    clock: Callable[[], float] = time.monotonic,
) -> float:
    """Wait until ``free()`` bytes reach ``target`` (what was free before the process started); returns the
    seconds waited. ``free`` returns ``None`` where the card tells nothing: no wait."""
    started = clock()
    while clock() - started < timeout_s:
        now = free()
        if now is None or now >= target - MARGIN_BYTES:
            break
        sleep(POLL_S)
    return clock() - started
