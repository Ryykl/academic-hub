#!/usr/bin/env sh
set -eu
cd "$(dirname "$0")"

PYTHON_BIN="${PYTHON:-python3}"
if ! command -v "$PYTHON_BIN" >/dev/null 2>&1; then
  echo "Python 3 is required. Install Python 3.10 or newer." >&2
  exit 1
fi

if ! "$PYTHON_BIN" -c 'import sys; print("Detected Python:", sys.version.split()[0]); raise SystemExit(0 if sys.version_info >= (3, 10) else 1)'; then
  echo "Academic Hub requires Python 3.10 or newer." >&2
  exit 1
fi

export ACADEMIC_HUB_PORT="${ACADEMIC_HUB_PORT:-8903}"
echo "Academic Hub v0.9.13 preview: http://127.0.0.1:${ACADEMIC_HUB_PORT}/index.html"
exec "$PYTHON_BIN" start_preview.py
