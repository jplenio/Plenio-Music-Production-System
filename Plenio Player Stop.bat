@echo off
rem Stops the Plenio Player on this computer - also one that ComfyUI started, which has no window to close.
rem Double-click to stop it. Songs, playlists and settings stay as they are, and ComfyUI goes on running.
rem It looks at ports 8765 to 8769; for a player on another port: "Plenio Player Stop.bat" --port 9000
call "%~dp0Plenio Player.bat" --stop %*
set "PLENIO_STOPPED=%errorlevel%"
rem the window stays for a moment, to be read
timeout /t 5 2>nul
exit /b %PLENIO_STOPPED%
