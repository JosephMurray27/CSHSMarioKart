@echo off
title CSHS Cougars MK8DX Pit Wall - Local Web App
cd /d "%~dp0"
echo ============================================================
echo   Canyon Springs HS Esports - MK8DX 4v4 Pit Wall
echo ============================================================
echo.
echo Starting local web server on port 8080...
echo.
for /f "tokens=2 delims=:" %%a in ('ipconfig ^| findstr /R /C:"IPv4 Address"') do (
  for /f "tokens=1" %%b in ("%%a") do (
    echo   Phone Wi-Fi URL:  http://%%b:8080
  )
)
echo   This PC URL:      http://localhost:8080
echo.
echo Keep this window open while students use it on their phones!
echo Press Ctrl+C to stop the server.
echo ============================================================
start "" http://localhost:8080
py -m http.server 8080 --bind 0.0.0.0 2>nul || python -m http.server 8080 --bind 0.0.0.0 2>nul || python3 -m http.server 8080 --bind 0.0.0.0
pause
