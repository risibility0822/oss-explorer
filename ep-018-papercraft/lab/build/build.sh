#!/bin/sh
# 重建 stage.bundle.js 與 mediabunny.bundle.js。PC 指向 xikhar/papercraft 的 clone（commit 見 README）。
set -e
PC=${PC:-/home/claude/work/ep-018/cand/papercraft/skills/papercraft/assets}
cd "$(dirname "$0")"
npx esbuild card-scene.js --bundle --minify --format=esm --alias:papercraft="$PC" --alias:three=./node_modules/three/build/three.module.js --outfile=../../stage.bundle.js
echo "export * from 'mediabunny';" > mb-entry.js
npx esbuild mb-entry.js --bundle --minify --format=iife --global-name=Mediabunny --outfile=../../mediabunny.bundle.js
