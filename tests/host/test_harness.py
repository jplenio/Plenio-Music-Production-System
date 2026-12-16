"""The test server itself: what it starts ends with it."""

from __future__ import annotations

import socket
from pathlib import Path

import pytest

from harness import ComfyServer
from plenio.player import launch

pytestmark = pytest.mark.host


def test_a_stopped_server_leaves_no_player_behind(tmp_path: Path, monkeypatch: pytest.MonkeyPatch) -> None:
    """The walk through every route opens the Plenio Player, a program that outlives its ComfyUI on purpose: after
    five runs such players held all the ports the player uses, and ComfyUI's button could not open one any more."""
    with socket.socket() as probe:
        probe.bind(("127.0.0.1", 0))
        port = probe.getsockname()[1]
    monkeypatch.setattr(launch, "PORTS", range(port, port + 1))
    server = ComfyServer(tmp_path, tmp_path / "base", node_packs=[])
    server.output_dir.mkdir(parents=True)
    launch.ensure_player(server.output_dir, "", server.player_state, wait=40)
    try:
        server.stop()
        assert launch.player_at(port) is None
    finally:
        if launch.player_at(port):
            launch.stop_player(port)
