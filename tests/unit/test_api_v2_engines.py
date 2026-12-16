"""Song API v2 and the optional music engines: a template whose music model this ComfyUI lacks is not offered, and an
order for it is refused with a reason - never run with another model."""

from __future__ import annotations

from typing import Any

import pytest

from plenio.comfy import song_api_v2 as v2
from plenio.core import song_api
from plenio.core.song_api import SongApiError

ACE = {
    "extra": {"plenio_api": {"id": "ace-flash-song", "kind": "song"}},
    "nodes": [{"id": 1, "type": "PlenioSongBrief"}, {"id": 2, "type": "a1b2-subgraph"}],
    "definitions": {
        "subgraphs": [{"id": "a1b2-subgraph", "nodes": [{"id": 3, "type": "TextEncodeAceMusicFlash"}]}]
    },
}
YUE2 = {
    "extra": {"plenio_api": {"id": "yue2-song", "kind": "song"}},
    "nodes": [{"id": 1, "type": "YuE2GenerateMusic"}],
}


def test_node_types_include_the_subgraphs() -> None:
    assert song_api.node_types(ACE) == {"PlenioSongBrief", "a1b2-subgraph", "TextEncodeAceMusicFlash"}


@pytest.fixture
def without_ace(monkeypatch: pytest.MonkeyPatch) -> None:
    monkeypatch.setattr(v2.host, "missing_engines", lambda: ("ace_music_flash",))
    monkeypatch.setattr(v2, "template_workflows", lambda: {"6 · ACE": ACE, "1 · YuE2": YUE2})
    monkeypatch.setattr(
        song_api,
        "api_templates",
        lambda workflows: {"ace-flash-song": ("6 · ACE", ACE), "yue2-song": ("1 · YuE2", YUE2)},
    )
    monkeypatch.setattr(song_api, "load_template", lambda name, workflow, info, unavailable: name)
    monkeypatch.setattr(
        v2.setup, "unavailable_switches", dict
    )  # every model installed (asks ComfyUI otherwise)


def test_a_template_without_its_engine_is_not_offered(without_ace: Any) -> None:
    assert v2.unsupported_engine(ACE) == "ACE Music v1 Flash" and v2.unsupported_engine(YUE2) == ""
    assert list(v2._templates(None)) == ["yue2-song"]


def test_an_order_for_it_is_refused_with_the_reason(without_ace: Any) -> None:
    with pytest.raises(SongApiError) as caught:
        v2._template("ace-flash-song", None)
    assert caught.value.code == "not_supported" and caught.value.status == 409
    assert "newer than 0.48.2" in caught.value.hint
    assert v2._template("yue2-song", None) == "1 · YuE2"


def test_with_the_engine_every_template_is_offered(without_ace: Any, monkeypatch: pytest.MonkeyPatch) -> None:
    monkeypatch.setattr(v2.host, "missing_engines", lambda: ())
    assert sorted(v2._templates(None)) == ["ace-flash-song", "yue2-song"]
