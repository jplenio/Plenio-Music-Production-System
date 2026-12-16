"""A player that cannot read audio: started with a Python that has no PyAV or numpy it shows no waveform and follows
no score by its music. The start scripts look for a Python that can, the player says when it cannot, and what it
could not hear is not remembered as *nothing there*."""

from __future__ import annotations

import json
import subprocess
import sys
from pathlib import Path

import pytest

from plenio.player import hearing, measured
from plenio.player.__main__ import main

ROOT = Path(__file__).resolve().parents[2]


def a_python(folder: Path, *packages: str, windows: bool = True) -> Path:
    """The files of a virtual environment: its Python and the packages named (nothing that runs)."""
    python = folder / ("Scripts/python.exe" if windows else "bin/python")
    site = folder / ("Lib/site-packages" if windows else "lib/python3.12/site-packages")
    python.parent.mkdir(parents=True)
    python.write_bytes(b"")
    for package in packages:
        (site / package).mkdir(parents=True)
        (site / package / "__init__.py").write_text("", encoding="utf-8")
    return python


def comfyui_ran_with(state: Path, *pythons: Path) -> None:
    """What ComfyUI leaves in the player's folder when it starts with Plenio, the last one newest."""
    state.mkdir(exist_ok=True)
    known = {
        f"C:/comfy{k}/main.py": {"python": str(p), "args": [], "at": 100.0 + k} for k, p in enumerate(pythons)
    }
    (state / "comfyui-start.json").write_text(json.dumps(known), encoding="utf-8")


@pytest.fixture
def deaf(monkeypatch: pytest.MonkeyPatch) -> None:
    monkeypatch.setattr(hearing, "can_hear", lambda: False)


def test_this_python_is_kept_when_it_can_read_audio(tmp_path: Path) -> None:
    other = a_python(tmp_path / "venv", "av", "numpy")
    comfyui_ran_with(tmp_path / "state", other)
    assert hearing.can_hear()
    assert hearing.best_python(tmp_path / "state") == Path(sys.executable)


@pytest.mark.parametrize("windows", [True, False])
def test_the_python_comfyui_last_ran_with_takes_over_where_this_one_cannot(
    tmp_path: Path, deaf: None, windows: bool
) -> None:
    older = a_python(tmp_path / "older", "av", "numpy", windows=windows)
    newer = a_python(tmp_path / "newer", "av", "numpy", windows=windows)
    without = a_python(tmp_path / "without", "numpy", windows=windows)
    comfyui_ran_with(tmp_path / "state", older, newer, without)
    assert hearing.best_python(tmp_path / "state") == newer


def test_without_a_better_one_this_python_is_used(tmp_path: Path, deaf: None) -> None:
    assert hearing.best_python(tmp_path / "nothing") == Path(sys.executable)
    comfyui_ran_with(tmp_path / "state", tmp_path / "gone" / "python.exe")
    assert hearing.best_python(tmp_path / "state") == Path(sys.executable)
    (tmp_path / "state" / "comfyui-start.json").write_text("[1, 2", encoding="utf-8")
    assert hearing.best_python(tmp_path / "state") == Path(sys.executable)


def test_the_script_is_told_the_python_in_the_consoles_own_letters(
    tmp_path: Path, deaf: None, monkeypatch: pytest.MonkeyPatch, capfdbinary: pytest.CaptureFixture[bytes]
) -> None:
    python = a_python(tmp_path / "Jörg", "av", "numpy")
    comfyui_ran_with(tmp_path / "state", python)
    monkeypatch.setenv("PLENIO_PLAYER_STATE", str(tmp_path / "state"))
    monkeypatch.setattr(hearing, "console_encoding", lambda: "cp850")
    assert main(["--python"]) == 0
    assert capfdbinary.readouterr().out.decode("cp850").strip() == str(python)
    # a path the console cannot write is not told wrongly: the script keeps its own Python
    monkeypatch.setattr(hearing, "console_encoding", lambda: "ascii")
    assert main(["--python"]) == 0
    assert capfdbinary.readouterr().out.strip() == b""


@pytest.mark.skipif(sys.platform != "win32", reason="the Windows start script")
def test_the_windows_start_script_asks_for_the_python(tmp_path: Path) -> None:
    """The script of a folder whose own Python cannot read audio runs the player with the one that can."""
    pack = tmp_path / "a folder (1)" / "custom_nodes" / "plenio"
    pack.mkdir(parents=True)
    script = (ROOT / "Plenio Player.bat").read_bytes()
    (pack / "Plenio Player.bat").write_bytes(script)
    (pack / "plenio_player.py").write_text(
        "import sys\n"
        "if '--python' in sys.argv:\n"
        f"    print({str(Path(sys.executable))!r})\n"
        "else:\n"
        "    print('ran with', sys.executable, sys.argv[1:])\n",
        encoding="utf-8",
    )
    ran = subprocess.run(  # noqa: S603
        [str(pack / "Plenio Player.bat"), "--port", "9"],
        cwd=pack,
        capture_output=True,
        encoding="utf-8",
        errors="replace",
        timeout=60,
        check=False,
    )
    assert ran.returncode == 0, ran.stdout + ran.stderr
    assert f"ran with {sys.executable} ['--port', '9']".lower() in ran.stdout.lower()


def test_stars_are_not_kept_for_a_song_that_could_not_be_heard(tmp_path: Path, deaf: None) -> None:
    class Song:
        id = "0" * 12
        other = True
        summary: dict[str, object] = {}
        files = {"audio": tmp_path / "song.flac"}
        record = tmp_path / "song.flac"

    (tmp_path / "song.flac").write_bytes(b"not read here")
    kept = measured.Measured(tmp_path / "cache")
    kept.of(Song())
    assert kept.known(Song()) == (False, None)
