#!/usr/bin/env sh
# Plenio Player: your Plenio songs in the browser - lyrics, sheet music and visuals in time with the music.
# Start it with this script (ComfyUI need not run). It uses the Python of the ComfyUI it is installed in
# (its .venv or venv), else python3 - or, where that one cannot read audio (no waveform then), the Python ComfyUI
# last ran on, which the player names. Stop it with Ctrl+C, or on the player's Settings page.
cd "$(dirname "$0")" || exit 1
python=python3
for candidate in ../../venv/bin/python ../../.venv/bin/python; do
  if [ -x "$candidate" ]; then python="$candidate"; fi
done
better="$("$python" plenio_player.py --python 2>/dev/null)"
if [ -n "$better" ] && [ -x "$better" ]; then python="$better"; fi
exec "$python" plenio_player.py "$@"
