"""What a request from the network gets names no place on this computer (the Registry's *information-disclosure*
class): Plenio's error answers keep a path's last two parts, a user template that cannot be read is named without
the error's text (an OSError's text is the file's absolute path), and Export Release names its record by its place
inside the output folder - ComfyUI keeps a node's output in ``/history``, which everyone who reaches it reads."""

from __future__ import annotations

import json
from pathlib import Path

import pytest

from plenio.comfy import routes
from plenio.core.brief import TemplateLibrary
from plenio.core.errors import PlenioUserError

PLACE = r"C:\Users\ana\Documents\ComfyUI\output\plenio\Night Drive.plenio.json"


def body(response: object) -> dict[str, object]:
    return json.loads(response.text)["error"]  # type: ignore[attr-defined]


def test_an_error_answer_keeps_its_words_for_this_computer_and_no_place_for_the_network() -> None:
    error = PlenioUserError(
        f"The record {PLACE} cannot be read.", hint="Look in /home/ana/models/vae for it."
    )
    here = body(routes.error_response(error, here=True))
    assert PLACE in str(here["message"])  # this computer's own browser: as written
    away = body(routes.error_response(error, here=False))
    assert "ana" not in json.dumps(away) and "Users" not in json.dumps(away)
    assert "plenio/Night Drive.plenio.json" in str(away["message"]) and "models/vae" in str(away["hint"])


def test_a_bug_says_no_text_to_anyone() -> None:
    away = body(routes.error_response(OSError(13, "Permission denied", PLACE), here=False))
    assert away["type"] == "InternalError" and "ana" not in json.dumps(away)


def test_a_user_template_that_cannot_be_read_is_named_without_its_place(
    tmp_path: Path,
) -> None:
    folder = tmp_path / "user templates"
    folder.mkdir()
    broken = folder / "mine.md"
    broken.write_bytes(b"\xff\xfe not utf-8 \xff")
    library = TemplateLibrary(
        Path(__file__).resolve().parents[2] / "resources" / "templates", user_dir=folder
    )
    library.listing()  # reads the files
    reasons = dict(library.problems)
    assert "user/mine" in reasons
    assert reasons["user/mine"] == "the file could not be read (UnicodeDecodeError)"
    assert str(tmp_path) not in json.dumps(reasons)


def test_a_text_for_the_network_has_no_home_folder_no_user_name_and_short_paths(
    monkeypatch: pytest.MonkeyPatch,
) -> None:
    from plenio.core import problem_report

    monkeypatch.setattr(problem_report, "_home", lambda: r"C:\Users\Ana Maria")
    text = problem_report.for_the_network(
        r"no file in C:\Users\Ana Maria\ComfyUI\models\vae, D:\AI\ComfyUI\models\checkpoints\x.safetensors"
    )
    assert "Ana" not in text and "Maria" not in text and r"D:\AI" not in text
    assert "models/vae" in text and "checkpoints/x.safetensors" in text
    reason = problem_report.public_reason(PermissionError(13, "Permission denied", PLACE))
    assert (
        reason.startswith("PermissionError: ") and "ana" not in reason and "Night Drive.plenio.json" in reason
    )


@pytest.mark.parametrize(
    "header",
    ["Forwarded", "X-Forwarded-For", "X-Forwarded-Host", "X-Forwarded-Proto", "X-Real-IP", "X-Client-IP",
     "True-Client-IP", "CF-Connecting-IP", "Via"],
)  # fmt: skip
def test_a_request_a_proxy_passed_on_is_not_from_this_computer(header: str) -> None:
    from plenio.core.access import from_this_computer

    assert from_this_computer("127.0.0.1", {"Host": "127.0.0.1:8188"})
    assert not from_this_computer("127.0.0.1", {"Host": "127.0.0.1:8188", header: "192.168.1.20"})


def test_the_llama_server_answers_plenio_and_no_web_page() -> None:
    """The fallback LLM server (llama-cpp-python) listens on a loopback port while it runs: a web page may send it a
    text/plain POST or reach it by DNS rebinding - it answers neither, and runs no model for them."""
    import http.client
    import threading
    from http.server import ThreadingHTTPServer

    from plenio.workers import llama_http

    server = ThreadingHTTPServer(("127.0.0.1", 0), llama_http._Handler)
    threading.Thread(target=server.serve_forever, daemon=True).start()
    port = server.server_address[1]

    def ask(method: str, path: str, headers: dict[str, str], body: bytes | None = None) -> int:
        connection = http.client.HTTPConnection("127.0.0.1", port, timeout=10)
        connection.request(method, path, body=body, headers=headers)
        status = connection.getresponse().status
        connection.close()
        return status

    try:
        own = {"Host": f"127.0.0.1:{port}"}
        assert ask("GET", "/v1/models", own) == 200
        # Plenio's client: JSON to the loopback address (no model loaded here: 503, not 403)
        assert ask("POST", "/v1/chat/completions", {**own, "Content-Type": "application/json"}, b"{}") == 503
        page = {**own, "Origin": "http://example.com"}
        assert ask("GET", "/v1/models", page) == 403
        assert ask("POST", "/v1/chat/completions", {**own, "Content-Type": "text/plain"}, b"{}") == 403
        assert ask("GET", "/health", {"Host": f"rebound.example:{port}"}) == 403
    finally:
        server.shutdown()
        server.server_close()


def test_an_error_s_text_names_no_place_but_its_message_keeps_it_for_this_computer(
    monkeypatch: pytest.MonkeyPatch,
) -> None:
    # ComfyUI keeps str(error) in /history and sends it over its websocket to every page
    from plenio.core import problem_report
    from plenio.core.errors import PlenioValidationError

    monkeypatch.setattr(problem_report, "_home", lambda: r"C:\Users\ana")
    error = PlenioUserError(
        f"The record {PLACE} cannot be read.", hint=r"Put it into C:\Users\ana\models\vae."
    )
    text = str(error)
    assert "ana" not in text and "Users" not in text
    assert "plenio/Night Drive.plenio.json" in text and "How to fix:" in text
    assert PLACE in error.message and PLACE in error.full_text()  # the log and this computer's answers
    invalid = PlenioValidationError("Not valid.", diagnostics=[{"severity": "error", "message": PLACE}])
    assert "ana" not in str(invalid) and PLACE in invalid.full_text()


def test_a_crashed_worker_s_output_stays_in_the_console(tmp_path: Path) -> None:
    from plenio.core.errors import PlenioWorkerError
    from plenio.core.workers import protocol

    (tmp_path / "stderr.log").write_text(
        'Device: NVIDIA GeForce\nTraceback:\n  File "/home/ana/ComfyUI/custom_nodes/x.py"\nOutOfMemoryError: CUDA',
        "utf-8",
    )
    with pytest.raises(PlenioWorkerError) as raised:
        protocol._collect(1, tmp_path, "plenio.workers.asr")
    assert "ana" not in str(raised.value) and "NVIDIA" not in str(raised.value)
    assert "OutOfMemoryError: CUDA" in str(raised.value)  # the last line says why; the rest is in the console


def test_the_list_of_songs_is_for_this_computer_and_an_opened_file_for_anyone() -> None:
    access = {(route.method, route.path): route.access for route in routes.ROUTES}
    assert access[("GET", "/plenio/records")] == "local"  # titles and lyrics of every song in output/
    assert access[("POST", "/plenio/records/continue")] == "compute"  # its "path" form asks only_here


def test_the_stem_mixer_names_its_files_by_their_place_in_the_output_folder() -> None:
    source = (Path(__file__).parents[2] / "plenio" / "comfy" / "nodes" / "stems.py").read_text("utf-8")
    assert "str(path)" not in source  # the report goes into the release record, which /view serves
