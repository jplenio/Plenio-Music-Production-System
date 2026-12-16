#!/usr/bin/env sh
# Stops the Plenio Player on this computer - also one that ComfyUI started, which has no window to close.
# Songs, playlists and settings stay as they are, and ComfyUI goes on running.
# It looks at ports 8765 to 8769; for a player on another port: ./plenio_player_stop.sh --port 9000
exec sh "$(dirname "$0")/plenio_player.sh" --stop "$@"
