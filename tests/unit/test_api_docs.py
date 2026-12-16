"""The Song API's reference in docs/api: the OpenAPI copies (v2 in docs/api, v1 frozen in docs/api/v1) and the
field tables are made from the shipped templates by tools/api_docs.py - and current, like the templates themselves."""

from __future__ import annotations

import json
import re
from pathlib import Path

import api_docs
import pytest

ROOT = Path(__file__).resolve().parents[2]
API = ROOT / "docs" / "api"


def test_the_api_reference_in_the_docs_is_current() -> None:
    stale = [
        path.relative_to(ROOT).as_posix()
        for path, text in api_docs.outputs().items()
        if not path.is_file() or path.read_text(encoding="utf-8") != text
    ]
    assert stale == [], f"run tools/api_docs.py: {stale}"


@pytest.mark.parametrize("folder", [API, API / "v1"], ids=["v2", "v1"])
def test_the_guide_names_every_endpoint_of_the_api(folder: Path) -> None:
    guide = (folder / "README.md").read_text(encoding="utf-8")
    document = json.loads((folder / "openapi.json").read_text(encoding="utf-8"))
    for path, operations in document["paths"].items():
        for method in operations:
            shown = path.rstrip("/") or "/"
            assert f"`{method.upper()} {shown}" in guide, f"{method.upper()} {path}"
    # the examples are there and use the calls the guide describes
    for example in ("make_song.py", "make_song.mjs", "make_song.sh"):
        text = (folder / "examples" / example).read_text(encoding="utf-8")
        if "from plenio_client import" in text:  # v2's Python examples call the client
            text = (folder / "examples" / "plenio_client.py").read_text(encoding="utf-8")
        assert "Idempotency-Key" in text and "wait=30" in text, example


def test_v2_documents_every_route_it_serves() -> None:
    """The OpenAPI document of v2 has a path for every route of ``song_api_v2.ROUTES`` (and nothing else)."""
    import re

    source = (ROOT / "plenio" / "comfy" / "song_api_v2.py").read_text(encoding="utf-8")
    served = {
        (method.lower(), re.sub(r"\{(\w+)(:[^}]*)?\}", lambda m: "{id}" if m.group(1).endswith("_id") else
                                "{" + m.group(1) + "}", path) or "/")
        for method, path in re.findall(r'_route\("(\w+)", "([^"]*)"', source)
    }  # fmt: skip
    document = json.loads((API / "openapi.json").read_text(encoding="utf-8"))
    documented = {(method, path) for path, operations in document["paths"].items() for method in operations}
    assert served == documented
    assert document["info"]["version"] == "2.0" and document["servers"][0]["url"].endswith("/plenio/api/v2")
    names = [op["operationId"] for operations in document["paths"].values() for op in operations.values()]
    assert len(names) == len(set(names))
    assert {"JobRequest_yue2_daw", "JobRequest_enhance_master"} <= set(document["components"]["schemas"])
    # the model's own name (the ABC composer's choice) is not the API version
    request = json.dumps(document["components"]["schemas"]["JobRequest_yue2_song"]).replace(
        "ACE Music v1 Flash", ""
    )
    assert "v1" not in request


def test_the_v1_reference_is_frozen() -> None:
    document = json.loads((API / "v1" / "openapi.json").read_text(encoding="utf-8"))
    assert document["servers"][0]["url"].endswith("/plenio/api/v1")
    assert set(document["components"]["schemas"]) >= {"JobRequest_yue2_song", "JobRequest_yue2_cover"}
    assert "JobRequest_yue2_daw" not in document["components"]["schemas"]


def test_the_v1_reference_has_no_field_of_a_later_version() -> None:
    """2.5.0's copy of the frozen v1 named fields the v1 server does not offer."""
    from plenio.core.song_api import V1_HIDDEN_FIELDS

    v1 = {
        field.id for template in api_docs.templates("v1") for field in (*template.fields, *template.release)
    }
    v2 = {
        field.id for template in api_docs.templates("v2") for field in (*template.fields, *template.release)
    }
    assert not V1_HIDDEN_FIELDS & v1
    assert v2 >= V1_HIDDEN_FIELDS


def test_the_v1_reference_speaks_of_yue2_only() -> None:
    """Every song of API v1 is YuE2's: the creativity keeps 1.6.0's words there, v2 says *the music model*."""
    texts = {
        version: {
            f.description for t in api_docs.templates(version) for f in t.fields if f.id == "creativity"
        }
        for version in ("v1", "v2")
    }
    assert len(texts["v1"]) == len(texts["v2"]) == 1
    assert "how much the writer and YuE2 dare" in texts["v1"].pop()
    assert "how much the writer and the music model dare" in texts["v2"].pop()


def test_no_example_of_v2_asks_for_the_cover_art() -> None:
    """Its image model is an optional download: an example that names the cover as on would be refused without it."""
    folder = ROOT / "docs" / "api"
    asks = re.compile(r"finish\.cover_art[\"']?\s*:\s*true", re.IGNORECASE)
    found = [folder / "README.md", folder / "openapi.json", *sorted((folder / "examples").iterdir())]
    asking = [path.name for path in found if path.is_file() and asks.search(example_text(path))]
    assert asking == []
    # the Python example names the switch only when its option is given
    assert re.search(
        r'"--cover-art",[^\n]*default=None', (folder / "examples" / "make_song.py").read_text("utf-8")
    )


def example_text(path: Path) -> str:
    """The file without the guide's sentence that explains the refusal."""
    text = path.read_text(encoding="utf-8")
    return text.replace('A request that names `"finish.cover_art": true` itself is refused', "")
