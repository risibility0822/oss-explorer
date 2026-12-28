#!/bin/sh
# 同一塊板子，瀏覽器版（WASM）跟原生版 Kelvin 的 JSON 逐位元組比。用法：sh parity.sh <原生輸出> <WASM 輸出>
ok=0; n=0; for f in "$1"/*.json; do n=$((n+1)); b=$(basename "$f"); cmp -s "$f" "$2/$b" && ok=$((ok+1)) || echo "不同：$b"; done; echo "$ok / $n 份逐位元組相同"
