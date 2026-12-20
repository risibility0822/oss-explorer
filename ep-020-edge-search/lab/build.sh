#!/usr/bin/env bash
# 重跑：先把 edge-search clone 到 $ES（預設 /home/claude/work/ep-020/src/edge-search，commit 見 README），
# 再在 $B（有 esbuild 0.25.12、stemmer 2.0.1 的 node_modules）打包。
set -euo pipefail
ES=${ES:-/home/claude/work/ep-020/src/edge-search}
B=${B:-/home/claude/work/ep-020/build}
HERE=$(cd "$(dirname "$0")" && pwd)
AL="--alias:@edge-search/core=$ES/packages/core/src/index.ts --alias:@edge-search/memory=$ES/packages/backend-memory/src/index.ts"
cd "$B"
NODE_PATH=$B/node_modules npx esbuild "$HERE/src/experiment.ts" --bundle --platform=node --format=esm $AL --outfile="$HERE/out/experiment.mjs" --log-level=warning
NODE_PATH=$B/node_modules npx esbuild "$HERE/src/packer.ts" --bundle --minify --format=iife $AL --outfile="$HERE/../packer.bundle.js" --log-level=warning
NODE_PATH=$B/node_modules npx esbuild "$HERE/src/widget.ts" --bundle --minify --format=iife $AL --outfile="$HERE/../es-widget.js" --log-level=warning
