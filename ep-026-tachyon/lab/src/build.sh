set -e
# sh build.sh <本集/app>：打包介面、Worker，放好引擎與索引
A=$1; mkdir -p $A; cp tachyon_web.wasm $A/tachyon.wasm; cp world.idx.gz names.bin sample.json $A/
S="{\"wasm\":$(stat -c %s $A/tachyon.wasm),\"idx\":$(stat -c %s $A/world.idx.gz)}"
npx esbuild app.src.mjs --bundle --minify --format=iife --define:__SIZES__="$S" --outfile=$A/app.js
npx esbuild worker.src.mjs --bundle --minify --format=iife --outfile=$A/worker.js
