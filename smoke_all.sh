#!/usr/bin/env bash
set -euo pipefail

cd "$(dirname "$0")"

algorithm-visual-platform/.venv/bin/python algorithm-visual-platform/smoke_test.py
