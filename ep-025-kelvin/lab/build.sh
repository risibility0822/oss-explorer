#!/bin/sh
# 打包原型。用法：sh lab/build.sh <裝好依賴的資料夾（npm i 過 lab/package.json）>
D=$(cd "$1" && pwd); cd "$(dirname "$0")/.." || exit 1
export NODE_PATH="$D/node_modules"
"$D/node_modules/.bin/esbuild" lab/src/app.js --bundle --minify --format=iife --charset=utf8 --outfile=app/app.js
"$D/node_modules/.bin/esbuild" lab/src/worker.js --bundle --minify --format=iife --charset=utf8 --outfile=app/worker.js
