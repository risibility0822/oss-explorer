#!/usr/bin/env bash
# 從 FieldCraft 0.10.1 原始碼編出頁面用的 WebAssembly（2026-12-11 實際執行過）。
# 需要：rustup（會依 rust-toolchain.toml 裝 1.99.1 與 wasm32 target）、cargo install wasm-bindgen-cli --version 0.2.130
set -euo pipefail
WORK=${WORK:-/home/claude/work/ep-014}
mkdir -p "$WORK/src" && cd "$WORK/src"
[ -d fieldcraft ] || git clone --filter=blob:none https://github.com/tangency-labs/fieldcraft.git
git -C fieldcraft checkout v0.10.1
rm -rf "$WORK/wrap" && cp -r "$(dirname "$0")/wrap" "$WORK/wrap" && cp fieldcraft/Cargo.lock "$WORK/wrap/"
cd "$WORK/wrap"
cargo build --release --bin fcmini-native        # 原生版，先跟官方 CLI 對答案
cargo build --release --lib --target wasm32-unknown-unknown -j 3
wasm-bindgen --target no-modules --no-typescript --remove-name-section --remove-producers-section --out-dir out target/wasm32-unknown-unknown/release/fcmini.wasm
ls -l out
