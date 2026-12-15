#!/usr/bin/env bash
# 重新打包原型：clone tiny-voca（固定 commit）、下載模型檔、用 esbuild 打包 worker 與 ZIP 工具。
set -euo pipefail
LAB="$(cd "$(dirname "$0")" && pwd)"; EP="$(dirname "$LAB")"; WORK="${WORK:-/tmp/ep017-build}"
mkdir -p "$WORK" && cd "$WORK"
[ -d tiny-voca ] || git clone https://github.com/n4ze3m/tiny-voca.git
(cd tiny-voca && git checkout -q 8ecb8f250ef9a7fea00a885662b80053e9de81ed)
cp "$LAB/package.json" . && npm install --ignore-scripts
ln -sfn "$WORK/tiny-voca/js" "$LAB/src/tv"     # worker.js 從 ./tv/ 匯入原專案的 js/（不進 git）
NODE_PATH="$WORK/node_modules" npx esbuild "$LAB/src/worker.js" --bundle --minify --format=iife --outfile="$EP/voca-worker.js"
NODE_PATH="$WORK/node_modules" npx esbuild "$LAB/src/zip.js" --bundle --minify --format=iife --outfile="$EP/vopack.js"
curl -sL -o "$EP/tiny-voca.gguf" https://huggingface.co/n4ze3m/tiny-voca/resolve/main/gguf/tiny-voca-js.gguf
sha256sum "$EP/tiny-voca.gguf"   # 應為 8436ad1c9b57c3533c925588a1b3563f906079a89c081ac0bec9f31ad6e28653
rm -f "$LAB/src/tv"
