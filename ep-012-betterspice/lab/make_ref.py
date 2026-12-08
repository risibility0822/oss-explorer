"""把 out/compare.json 轉成網頁 Demo 讀的 ref.json：電路檔（拿掉說明圖文）＋每個數值的 ngspice 參考波形（801 點）。"""
import json, sys
src, dst = sys.argv[1], sys.argv[2]
d = json.load(open(src))
files = {'rc': 'rc-charge.bsc', 'rect': 'half-wave-rectifier-filtered.bsc', 'rectfine': 'half-wave-rectifier-filtered.bsc', 'lc': 'lc-tank.bsc'}
circ = {}
for k, f in files.items():
    c = json.load(open(f)); c.pop('graphics', None); c.pop('description', None)
    circ[k] = c
out = {'ngspice': d['ngspice'], 'date': d['date'][:10], 'circuits': circ, 'variants': [
    {k: r[k] for k in ('circuit', 'part', 'param', 'value', 'signal', 'stop', 'maxStep', 'maxErrPct', 'maxErrGridPct', 'bsPoints', 'ngPoints', 'ripple', 'ngGrid')}
    for r in d['results']]}
json.dump(out, open(dst, 'w'), separators=(',', ':'))
print('wrote', dst)
