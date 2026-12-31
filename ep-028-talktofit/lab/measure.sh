#!/usr/bin/env bash
# 分四份同時量，再合併成 out/measure.json。需要 BUILD、TTF（見 build.sh）
set -euo pipefail; cd "$(dirname "$0")"
for i in 0 1 2 3; do node "$BUILD/measure.mjs" "$TTF/data" ../data $i 4 "$BUILD/m$i.json" & done; wait
python3 - "$BUILD" <<'P'
import json, sys, statistics as s
r = sorted(sum((json.load(open(f'{sys.argv[1]}/m{i}.json')) for i in range(4)), []), key=lambda x: x['id'])
json.dump(r, open('out/measure.json', 'w'), separators=(',', ':'))
e = [x['errMm'] for x in r]; g = [v for x in r for v in x['gaps'].values()]
o = {'exercises': len(r), 'errMaxMm': max(e), 'errMedianMm': s.median(e), 'worst': max(r, key=lambda x: x['errMm'])['id'], 'mistakes': len(g), 'gapMedianCm': s.median(g), 'under5cm': sum(v < 5 for v in g), 'under10cm': sum(v < 10 for v in g), 'over30cm': sum(v >= 30 for v in g), 'hold': sum(x['moveCm'] <= 5 for x in r)}
json.dump(o, open('out/measure-summary.json', 'w'), indent=1); print(o)
P
