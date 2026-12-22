#!/bin/sh
# 用法：sh parity.sh <官方 Linux 版資料夾>（GitHub Releases v0.1.27）。輸出 out/parity.txt
set -e; cd "$(dirname "$0")"; node parity.mjs; mkdir -p /tmp/zzfont; cp ../app/fonts/jf-openhuninn-2.1.ttf /tmp/zzfont/
{ "$1/zigzag" --version; mkdir -p out/parity/cli
for i in 0 1 2 3 4; do
  cd out/parity; ZIGZAG_FONT_DIR=/tmp/zzfont "$1/zigzag" convert $i.svg -o cli/$i.pes -o cli/$i.dst -o cli/$i.jef -o cli/$i.exp -o cli/$i.vp3 >/dev/null; cd ../..
  for e in pes dst jef exp vp3; do if cmp -s out/parity/$i.wasm.$e out/parity/cli/$i.$e; then echo "$i.$e same $(wc -c < out/parity/cli/$i.$e) bytes"; else echo "$i.$e DIFF $(cmp -l out/parity/$i.wasm.$e out/parity/cli/$i.$e | wc -l) bytes"; fi; done
done
python3 readback.py; } | tee out/parity.txt
rm -rf out/parity
