#!/usr/bin/env bash
# 重跑作者的驗證測試：先用 Ubuntu 的 ngspice 42（apt install libngspice0），再用自己編的 ngspice 47
set -euo pipefail
W=${W:-/home/claude/work/ep012}; OUT=${OUT:-$(dirname "$0")/out}
cd "$W/src/BetterSPICE"
# 實際執行時是 (time bspice verify … --json verify_suite.json) > verify.log，事後改名成 verify_ngspice42.*，所以 log 結尾有 "wrote …/verify_suite.json" 與 real 0m28s
( time ./target/release/bspice verify verification/circuits --json "$OUT/verify_ngspice42.json" --threads 2 ) > "$OUT/verify_ngspice42.log" 2>&1 || true   # 有 FAIL 時 exit 1
for i in 1 2 3; do
  s=$(date +%s.%N)
  BSPICE_NGSPICE="$W/ng47/inst/lib/libngspice.so" ./target/release/bspice verify verification/circuits --json "$OUT/verify_ngspice47.json" --threads 2 > "$OUT/verify_ngspice47.log" 2>&1
  echo "exit=$? $(echo "$(date +%s.%N) - $s" | bc) s"     # 實測輸出存在 out/verify_ngspice47_timing.txt
done
# 原始 JSON 每個 76 MB，repo 只留 summary（verify_*.summary.json）與 gzip 過的 log
