#!/bin/sh
# 重跑本集全部實驗：python3 -m venv venv && ./venv/bin/pip install -r requirements.txt && sh run.sh ./venv/bin/python
PY=${1:-python3}
set -e
cd "$(dirname "$0")"
$PY render.py out | tee out/render_stdout.txt 2>/dev/null || $PY render.py out
$PY -W ignore measure.py out | tee out/measure_stdout.txt
$PY to_webp.py out ..
