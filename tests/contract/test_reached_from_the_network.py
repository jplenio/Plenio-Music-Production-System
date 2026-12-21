"""Whether other computers reach this ComfyUI - and what the System Check then leaves out of a node's output, which
ComfyUI keeps in ``/history`` for everyone who reaches it (2.5.2, the Comfy Registry's information-disclosure class)."""

from __future__ import annotations

from types import SimpleNamespace

import pytest

pytestmark = pytest.mark.comfy


@pytest.mark.parametrize(
    ("listen", "reached"),
    [
        ("127.0.0.1", False),
        ("::1", False),
        ("localhost", False),
        ("127.0.0.1,[::1]", False),
        ("0.0.0.0", True),
        ("0.0.0.0,::", True),
        ("127.0.0.1,192.168.1.20", True),
        ("studio-pc", True),
    ],
)
def test_the_addresses_comfyui_listens_on_say_who_reaches_it(
    comfy_path: object, listen: str, reached: bool
) -> None:
    from plenio.comfy import host

    assert host.reached_from_the_network(listen) is reached


@pytest.mark.parametrize("reached", [False, True])
def test_the_raw_facts_stay_on_this_computer(
    comfy_path: object, monkeypatch: pytest.MonkeyPatch, reached: bool
) -> None:
    from plenio.comfy import host
    from plenio.comfy.nodes import system_check

    report = SimpleNamespace(
        data={"facts": {"python": "3.12", "models_root": "X"}}, status=SimpleNamespace(value="ok")
    )
    monkeypatch.setattr(system_check, "system_report", lambda: (report, "# Report"))
    monkeypatch.setattr(host, "reached_from_the_network", lambda: reached)
    shown = system_check.PlenioSystemCheck.execute("full").ui["plenio_summary"][0]["markdown"]
    assert ("```json" in shown) is not reached
    assert "models_root" not in shown
    assert (system_check.RAW_FACTS_ELSEWHERE in shown) is reached
