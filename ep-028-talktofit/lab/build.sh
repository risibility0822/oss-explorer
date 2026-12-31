#!/usr/bin/env bash
# 打包原型。BUILD＝裝好 three、esbuild 的資料夾（版本見 package.json）；TTF＝clone 下來的 talktofit-3d-exercises
set -euo pipefail; cd "$(dirname "$0")"; : "${BUILD:?}" "${TTF:?}"
export NODE_PATH=$BUILD/node_modules; ES="$BUILD/node_modules/.bin/esbuild --alias:talktofit-player=$TTF/web/src/player --log-level=warning"
$ES src/app.js --bundle --minify --format=iife --target=es2022 --outfile=../app/app.js --banner:js='/* 動作小抄：TalktoFit 3D Exercises 2.4.1 播放器（MIT）、three.js（MIT）。授權全文見同資料夾 LICENSE-*.txt */'
$ES src/measure.mjs --bundle --platform=node --format=esm --outfile="$BUILD/measure.mjs"
cp "$TTF/LICENSE" ../app/LICENSE-talktofit.txt; cp "$TTF/data/equipment/gym3d-LICENSE.txt" ../app/LICENSE-gym3d.txt; cp "$BUILD/node_modules/three/LICENSE" ../app/LICENSE-three.txt
