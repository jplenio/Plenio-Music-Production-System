"""Stopping the Plenio Player from outside its page: ``python plenio_player.py --stop`` and the two stop scripts.

A player that ComfyUI started has no window to close. Every test uses ports of its own: the player the user of this
computer listens to runs on the usual ones.
"""

from __future__ import annotations

import os
import socket
import subprocess
import sys
import threading
from collections.abc import Callable, Iterator
from http.server import BaseHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path

import pytest

from plenio.player import launch
from plenio.player.__main__ import main
from plenio.player.library import Library
from plenio.player.server import State, serve

ROOT = Path(__file__).resolve().parents[2]


def free_ports(count: int) -> range:
    """``count`` free ports in a row."""
    for _ in range(50):
        with socket.socket() as probe:
            probe.bind(("127.0.0.1", 0))
            first = probe.getsockname()[1]
        ports = range(first, first + count)
        if ports.stop < 65536 and all(launch._port_free(port) for port in ports):
            return ports
    raise AssertionError("no free ports in a row")


@pytest.fixture
def play(tmp_path: Path) -> Iterator[Callable[[int], threading.Thread]]:
    """Start a player in this process on a port; it closes its port when it stops, as the program does."""
    servers = []

    def start(port: int) -> threading.Thread:
        (tmp_path / "songs").mkdir(exist_ok=True)
        server = serve(Library([tmp_path / "songs"]), State(tmp_path / f"{port}.json"), "127.0.0.1", port)

        def run() -> None:
            server.serve_forever()
            server.server_close()

        thread = threading.Thread(target=run, daemon=True)
        thread.start()
        servers.append((server, thread))
        return thread

    yield start
    for server, thread in servers:
        if thread.is_alive():
            server.shutdown()
            thread.join(timeout=5)


def test_a_stopped_player_has_left_its_port(play: Callable[[int], threading.Thread]) -> None:
    (port,) = free_ports(1)
    play(port)
    launch.stop_player(port)
    assert launch._port_free(port)


def test_stop_ends_every_player_on_the_players_ports(
    play: Callable[[int], threading.Thread],
    monkeypatch: pytest.MonkeyPatch,
    capsys: pytest.CaptureFixture[str],
) -> None:
    ports = free_ports(3)
    monkeypatch.setattr(launch, "PORTS", ports)
    play(ports[0])
    play(ports[2])
    assert main(["--stop"]) == 0
    assert all(launch._port_free(port) for port in ports)
    said = capsys.readouterr().out
    assert f"http://127.0.0.1:{ports[0]}/" in said and f"http://127.0.0.1:{ports[2]}/" in said


def test_stop_with_a_port_ends_only_the_player_there(
    play: Callable[[int], threading.Thread], monkeypatch: pytest.MonkeyPatch
) -> None:
    ports = free_ports(2)
    monkeypatch.setattr(launch, "PORTS", ports)
    play(ports[0])
    play(ports[1])
    assert main(["--stop", "--port", str(ports[1])]) == 0
    assert launch.player_at(ports[0]) is not None and launch._port_free(ports[1])


def test_stop_without_a_player_says_so_and_starts_none(
    monkeypatch: pytest.MonkeyPatch, capsys: pytest.CaptureFixture[str]
) -> None:
    ports = free_ports(2)
    monkeypatch.setattr(launch, "PORTS", ports)
    assert main(["--stop"]) == 0
    assert "No Plenio Player is running" in capsys.readouterr().out
    assert all(launch._port_free(port) for port in ports)


class Refusing(BaseHTTPRequestHandler):
    """Says it is a player and refuses to stop."""

    def _answer(self, code: int, body: bytes) -> None:
        self.send_response(code)
        self.send_header("Content-Length", str(len(body)))
        self.end_headers()
        self.wfile.write(body)

    def do_GET(self) -> None:
        self._answer(200, b'{"app": "plenio-player", "version": "9.9.9"}')

    def do_POST(self) -> None:
        self.rfile.read(int(self.headers.get("Content-Length") or 0))
        self._answer(403, b'{"error": "no"}')

    def log_message(self, *args: object) -> None: ...


@pytest.fixture
def refusing() -> Iterator[int]:
    server = ThreadingHTTPServer(("127.0.0.1", 0), Refusing)
    threading.Thread(target=server.serve_forever, daemon=True).start()
    yield server.server_address[1]
    server.shutdown()
    server.server_close()


def test_a_player_that_does_not_stop_is_an_error(refusing: int, capsys: pytest.CaptureFixture[str]) -> None:
    assert main(["--stop", "--port", str(refusing)]) == 1
    said = capsys.readouterr().out
    assert "did not stop" in said and "has stopped" not in said


def test_ports_held_by_other_players_name_the_way_out(
    play: Callable[[int], threading.Thread], monkeypatch: pytest.MonkeyPatch, tmp_path: Path
) -> None:
    """Players for other state folders held all five ports: ComfyUI's button said only that "other programs" did."""
    ports = free_ports(2)
    monkeypatch.setattr(launch, "PORTS", ports)
    for port in ports:
        play(port)
    with pytest.raises(RuntimeError, match=r"plenio_player\.py --stop"):
        launch.ensure_player(tmp_path / "songs", "", tmp_path / "a-state-of-its-own")


def stop_script(port: int) -> subprocess.CompletedProcess[str]:
    """The script a user double-clicks - always with a port: without one it would stop this computer's own player."""
    script = (
        ["cmd", "/c", str(ROOT / "Plenio Player Stop.bat")]
        if sys.platform == "win32"
        else ["sh", str(ROOT / "plenio_player_stop.sh")]
    )
    path = os.pathsep.join((str(Path(sys.executable).parent), os.environ.get("PATH", "")))
    return subprocess.run(  # noqa: S603 - the repository's own script
        [*script, "--port", str(port)],
        env={**os.environ, "PATH": path},
        stdin=subprocess.DEVNULL,
        capture_output=True,
        encoding="utf-8",
        errors="replace",  # cmd speaks the console's code page
        timeout=90,
        check=False,
    )


@pytest.mark.process
def test_the_stop_script_says_when_a_player_did_not_stop(refusing: int) -> None:
    done = stop_script(refusing)
    assert done.returncode == 1 and "did not stop" in done.stdout, done.stdout + done.stderr


@pytest.mark.process
def test_the_stop_script_ends_a_player_that_has_no_window(
    tmp_path: Path, monkeypatch: pytest.MonkeyPatch
) -> None:
    monkeypatch.setattr(launch, "PORTS", free_ports(1))
    port, state = launch.PORTS.start, tmp_path / "state"
    (tmp_path / "songs").mkdir()
    assert launch.ensure_player(tmp_path / "songs", "", state, wait=40)["started"] is True
    process, _ = launch._started[(state, port)]
    try:
        done = stop_script(port)
        assert done.returncode == 0 and "has stopped" in done.stdout, done.stdout + done.stderr
        assert process.wait(timeout=20) == 0
    finally:
        if process.poll() is None:
            process.kill()
