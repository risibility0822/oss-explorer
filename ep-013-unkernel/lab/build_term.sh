#!/bin/sh
# 把 xterm.js 打包成頁面用的 IIFE（window.XTerm），輸出到本集資料夾
set -e
EP=$(cd "$(dirname "$0")/.." && pwd)
D=$(mktemp -d); cd "$D"
npm init -y >/dev/null
npm install --ignore-scripts @xterm/xterm@5.5.0 @xterm/addon-fit@0.10.0 esbuild@0.25.0
printf "import { Terminal } from '@xterm/xterm';\nimport { FitAddon } from '@xterm/addon-fit';\nwindow.XTerm = { Terminal, FitAddon };\n" > entry.js
npx esbuild entry.js --bundle --minify --format=iife --outfile="$EP/term.bundle.js"
cp node_modules/@xterm/xterm/css/xterm.css "$EP/xterm.css"
