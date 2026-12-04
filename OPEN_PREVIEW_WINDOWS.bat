@echo off
setlocal
cd /d "%~dp0"
echo ================================================
echo  ACADEMIC HUB v0.9.16 - FLOATING AI TUTOR + GLOBAL PREFERENCES
echo ================================================
echo.
python --version
if errorlevel 1 (
  echo Python 3 is required. Install Python and enable Add Python to PATH.
  pause
  exit /b 1
)
python -c "import sys; print('Detected Python:', sys.version.split()[0]); raise SystemExit(0 if sys.version_info >= (3, 10) else 1)"
if errorlevel 1 (
  echo Academic Hub requires Python 3.10 or newer.
  pause
  exit /b 1
)
echo.
set "ACADEMIC_HUB_PORT=8903"
if exist "C:\xampp\php\php.exe" (
  set "ACADEMIC_HUB_PHP_EXECUTABLE=C:\xampp\php\php.exe"
  echo PHP Playground runtime detected: C:\xampp\php\php.exe
  "C:\xampp\php\php.exe" -n -v
) else (
  echo PHP Playground runtime not detected at C:\xampp\php\php.exe.
  echo You can set ACADEMIC_HUB_PHP_EXECUTABLE to your php.exe location.
)
echo Starting local API, SQLite, inline PHP Playground, deterministic reasoning, and local AI gateway...
echo Preview URL: http://127.0.0.1:8903/index.html
echo Keep this window open while using Academic Hub.
echo Ollama must be running separately for AI Tutor chat.
Press Ctrl+C to stop the server.
echo.
python start_preview.py
if errorlevel 1 (
  echo.
  echo Server stopped with an error. Check the message above.
)
pause
endlocal
