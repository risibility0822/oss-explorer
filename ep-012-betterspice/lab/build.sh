#!/usr/bin/env bash
# 本集實際執行過的建置步驟（2026-12-09，雲端工作區 Linux x86_64，2 核）
set -euo pipefail
W=${W:-/home/claude/work/ep012}
mkdir -p "$W/src" && cd "$W/src"
git clone https://github.com/arwidcool/BetterSPICE && cd BetterSPICE
git checkout e686b4e93a0a4a87e4699831ebde288489e3642a          # 1.1.0 之後的 main（2026-12-06）
# 1) 網頁引擎（rust-toolchain.toml 指定 Rust 1.98.1，rustup 會自動安裝）
cargo build --release -p bs-wasm --target wasm32-unknown-unknown   # 1 分 22 秒
cargo install wasm-bindgen-cli --version 0.2.129 --locked
wasm-bindgen target/wasm32-unknown-unknown/release/bs_wasm.wasm --out-dir "$W/pkg" --target web
cd "$W" && npm install --ignore-scripts   # lab/package.json：binaryen、esbuild
node node_modules/binaryen/bin/wasm-opt -O3 --enable-bulk-memory --enable-nontrapping-float-to-int --enable-sign-ext \
  --enable-mutable-globals --enable-reference-types --enable-multivalue pkg/bs_wasm_bg.wasm -o pkg/bs_wasm_bg.opt.wasm   # 9.1 MB → 7.5 MB
node node_modules/esbuild/bin/esbuild entry.js --bundle --minify --format=iife \
  --banner:js="var __u=document.currentScript.src;" --define:import.meta.url=__u --outfile=bspice.bundle.js
# 2) 命令列（bspice verify 用）
cd "$W/src/BetterSPICE" && cargo build --release -p bs-cli
# 3) ngspice 47（Ubuntu 套件只有 42）
cd "$W" && mkdir -p ng47 && cd ng47
curl -sL -o ngspice-47.tar.gz https://downloads.sourceforge.net/project/ngspice/ng-spice-rework/47/ngspice-47.tar.gz
echo "894e649651f1838a14095e5a5439e7d3aa63e87ede14d283173fda4fcdef675f  ngspice-47.tar.gz" | sha256sum -c
tar xzf ngspice-47.tar.gz && cd ngspice-47
mkdir -p build-shared build-exe
(cd build-shared && ../configure --prefix="$W/ng47/inst" --with-ngshared --enable-xspice --enable-cider --disable-debug --without-x CFLAGS=-O2 && make -j2 && make install)
(cd build-exe && ../configure --prefix="$W/ng47/inst" --enable-xspice --enable-cider --disable-debug --without-x CFLAGS=-O2 && make -j2 && make install)
