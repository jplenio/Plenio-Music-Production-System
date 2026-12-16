# Repository layout

```text
__init__.py              ComfyUI entry: comfy_entrypoint + WEB_DIRECTORY
pyproject.toml           package metadata, [tool.comfy], pytest/ruff/mypy settings
plenio/core/             pure domain library (no ComfyUI imports)
plenio/comfy/            V3 nodes, IO types, routes, host adapter
plenio/player/           the Plenio Player: a program of its own (standard library); its built pages in static/, guest_static/
plenio/addons/           the Studio add-on: starts other programs; left out of the Registry package
plenio/workers/          worker entry points (python -m plenio.workers.<name>)
plenio/third_party/      unchanged upstream code (hash-pinned)
frontend/                TypeScript/Vue sources, Vite build, Vitest tests
web/js/                  built frontend (committed; ComfyUI loads every *.js here)
web/docs/                node help pages (<NodeId>.md)
subgraphs/               blueprints (served by ComfyUI via /global_subgraphs)
example_workflows/       templates and recipes (listed in the template browser); generated, as subgraphs/, by tools/build_graphs.py
resources/               model and asset catalogues, JSON schemas, brief templates, presets, media links
locales/                 node texts for ComfyUI's translation (generated)
docs/                    user/ (the guide), api/, dev/, design/, adr/, releases/, security/, audit/, test-reports/; the demo page
assets/                  pictures of the README and the Registry
vst3/                    Plenio VST3, the DAW plug-in: its own sources, docs, tools and tests
graphify-out/            the code graph of plenio/ (for working on the repository)
plenio_player.py         starts the player, and stops it with --stop (Plenio Player.bat, Plenio Player Stop.bat
                         and the two .sh scripts call it)
plenio_mcp.py            the MCP server for AI assistants
tests/                   unit/, contract/, workflows/, host/, fixtures/
tools/                   generators, validators, release tools, node-type snapshots, dev server
```

Only these folders are copied into a test ComfyUI installation (`tests/host/harness.py`): `__init__.py`, `pyproject.toml`, `LICENSE`, `plenio`, `web`, `subgraphs`, `example_workflows`, `resources`, `locales`.
