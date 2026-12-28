#!/usr/bin/env bash
# Prepares the local backend environment: Python packages, PostgreSQL 18 and Tesseract.
# It uses apt-get download (no sudo) and unpacks tools inside backend/.tools.
set -euo pipefail
cd "$(dirname "$0")"
mkdir -p .tools/pg .tools/tesseract
python3 -m venv .venv
.venv/bin/pip install --upgrade pip
.venv/bin/pip install -r requirements.txt
if [ ! -x .tools/pg/usr/lib/postgresql/18/bin/postgres ]; then
  tmp=$(mktemp -d)
  (cd "$tmp" && apt-get download postgresql-18 libpq5)
  for deb in "$tmp"/postgresql-18_*.deb "$tmp"/libpq5_*.deb; do dpkg-deb -x "$deb" .tools/pg; done
  rm -rf "$tmp"
fi
if [ ! -x .tools/tesseract/usr/bin/tesseract ]; then
  tmp=$(mktemp -d)
  (cd "$tmp" && apt-get download tesseract-ocr libtesseract5 libleptonica6 tesseract-ocr-eng)
  for deb in "$tmp"/*.deb; do dpkg-deb -x "$deb" .tools/tesseract; done
  rm -rf "$tmp"
fi
echo "Backend setup complete. Run: backend/.venv/bin/python backend/serve.py"
