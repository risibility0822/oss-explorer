#!/bin/sh
# 重建 app/（esbuild 打包；AAC 編碼器拆成另一個檔，按下載時才載入）
set -e
cd "$(dirname "$0")"
[ -d node_modules ] || npm ci --ignore-scripts
rm -rf ../app
npx esbuild src/app.js --bundle --minify --format=esm --splitting --outdir=../app --chunk-names=[name]-[hash]
sh -c 'cp node_modules/mediabunny/LICENSE ../app/LICENSE-mediabunny.txt; cp -r node_modules/@mediabunny/aac-encoder/licenses/ffmpeg ../app/LICENSE-ffmpeg'
