@echo off
title TTVBeastySC Website - Local Server
cd /d "%~dp0"

set PORT=8000
echo Starting local server for TTVBeastySC Website on http://localhost:%PORT% ...
echo Press Ctrl+C in this window to stop the server.
echo.

where py >nul 2>&1
if %errorlevel%==0 (
    start "" http://localhost:%PORT%
    py -m http.server %PORT%
    goto :end
)

where python >nul 2>&1
if %errorlevel%==0 (
    start "" http://localhost:%PORT%
    python -m http.server %PORT%
    goto :end
)

where python3 >nul 2>&1
if %errorlevel%==0 (
    start "" http://localhost:%PORT%
    python3 -m http.server %PORT%
    goto :end
)

where npx >nul 2>&1
if %errorlevel%==0 (
    start "" http://localhost:%PORT%
    npx --yes serve -l %PORT%
    goto :end
)

echo Error: Neither Python nor Node.js (npx) was found on PATH.
echo Install Python (https://www.python.org/downloads/) or Node.js to run the local server.
echo.
pause

:end
