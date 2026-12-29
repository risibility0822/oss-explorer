#!/usr/bin/env bash
# 打包原型：npm 套件裝在 $BUILD（版本見 package.json），輸出到 ../app/
set -euo pipefail; cd "$(dirname "$0")"; BUILD=${BUILD:?先設定 BUILD＝裝好 npm 套件的資料夾}
NODE_PATH=$BUILD/node_modules "$BUILD/node_modules/.bin/esbuild" src/app.js --bundle --minify "--alias:weavon/core=$BUILD/node_modules/weavon/core.mjs" --format=iife --target=es2022 --external:node:* --banner:js='/* 帶圖交件：Pele 1.13.0（MIT）、weavon 0.3.3（MIT OR Apache-2.0）、JSZip（MIT） */' --outfile=../app/app.js
cp "$BUILD/node_modules/weavon/weavon_wasm.wasm" ../app/; cp "$BUILD/node_modules/pele/LICENSE" ../app/LICENSE-pele.txt; cp "$BUILD/node_modules/weavon/LICENSE-MIT" ../app/LICENSE-weavon.txt; cp "$BUILD/node_modules/weavon/THIRD_PARTY_NOTICES.md" ../app/NOTICES-weavon.md
