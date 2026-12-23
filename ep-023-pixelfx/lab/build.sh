#!/bin/sh
# 打包到本集 app/：需要先 npm ci --ignore-scripts
set -e; cd "$(dirname "$0")"; OUT=${1:-../app}; mkdir -p "$OUT"
npx esbuild src/app.js src/worker.js --bundle --minify --format=iife --target=es2022 --outdir="$OUT" --legal-comments=none
