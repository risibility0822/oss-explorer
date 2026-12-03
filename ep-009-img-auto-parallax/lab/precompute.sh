#!/usr/bin/env bash
# 用 img-auto-parallax-build 0.3.2 的 CLI，對同一組照片各跑三個深度模型，每個跑 3 次記牆鐘時間。
# 用法：在裝好 img-auto-parallax-build 的資料夾執行 bash precompute.sh <photos 目錄>
set -u
PHOTOS=${1:-photos}
for m in depth-anything fastdepth midas; do
  for i in 1 2 3; do
    rm -rf out-$m; mkdir -p out-$m; cp "$PHOTOS"/*.jpg out-$m/
    s=$(date +%s.%N)
    npx img-auto-parallax-build precompute "out-$m/*.jpg" --model $m > log-$m-$i.txt 2>&1
    rc=$?
    e=$(date +%s.%N)
    echo "$m run=$i rc=$rc seconds=$(echo "$e - $s" | bc)"
  done
done
