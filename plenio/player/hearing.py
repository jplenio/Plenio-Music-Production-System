"""Whether this player can read audio, and the Python that can.

The waveform, the notation's place in the music, the measured stars and the visuals' analysis are read from a song's
audio with PyAV and numpy, which ComfyUI's Python has. Any Python runs the player, but one without the two plays the
songs only. A start script takes the Python next to it (``../../.venv``), which need not be ComfyUI's - so it asks
here first (``plenio_player.py --python``): the Python ComfyUI last ran with Plenio on takes over where this one
cannot hear. Nothing is started here; the script runs the one it is told.
"""

from __future__ import annotations

import importlib.util
import json
import sys
from pathlib import Path

from .studio import START_FILE

NEEDED = ("av", "numpy")
DEAF = (
    "This Python has no PyAV or no numpy, so the player cannot read audio: no waveform, no measured stars, and the "
    "notation only roughly in time. ComfyUI's Python has both - open the player from ComfyUI, or start it with that "
    "Python."
)


def can_hear() -> bool:
    """This Python has what it takes to read audio."""
    return all(importlib.util.find_spec(name) is not None for name in NEEDED)


def _has_needed(python: Path) -> bool:
    """The packages lie beside ``python``: in a virtual environment, an embedded or an installed Python."""
    home = python.parent
    places = [home / "Lib" / "site-packages", home.parent / "Lib" / "site-packages"]
    places += sorted((home.parent / "lib").glob("python3*/site-packages"))
    return any(all((site / name / "__init__.py").is_file() for name in NEEDED) for site in places)


def best_python(state: Path) -> Path:
    """The Python to run the player with: this one when it can read audio, else the one the newest ComfyUI with
    Plenio ran on (``state``: the player's folder, where ComfyUI's starts are kept), else this one all the same."""
    here = Path(sys.executable)
    if can_hear():
        return here
    try:
        known = json.loads((state / START_FILE).read_text(encoding="utf-8"))
    except (OSError, ValueError):
        return here
    starts = [entry for entry in known.values() if isinstance(entry, dict)] if isinstance(known, dict) else []
    starts.sort(
        key=lambda entry: entry["at"] if isinstance(entry.get("at"), (int, float)) else 0, reverse=True
    )
    for entry in starts:
        python = Path(str(entry.get("python") or ""))
        if python.is_file() and _has_needed(python):
            return python
    return here


def console_encoding() -> str:
    """How a batch file reads a program's words: in the console's code page, not in Python's."""
    if sys.platform == "win32":
        import ctypes

        page = ctypes.windll.kernel32.GetConsoleOutputCP() or ctypes.windll.kernel32.GetOEMCP()
        return f"cp{page}"
    return sys.getfilesystemencoding()


def tell_python(state: Path) -> None:
    """``--python``: :func:`best_python` for a start script; nothing when its path cannot be written there."""
    try:
        line = f"{best_python(state)}\n".encode(console_encoding())
    except (UnicodeEncodeError, LookupError):
        return
    sys.stdout.flush()
    sys.stdout.buffer.write(line)
    sys.stdout.buffer.flush()
