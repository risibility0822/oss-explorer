#!/usr/bin/env python3
"""catalog.json＋names-zh.txt＋labels-zh.txt → ../data/catalog.json。用法：python3 -I mkcatalog.py <repo>/data"""
import json, sys
from pathlib import Path
L = Path(__file__).parent; C = json.loads((Path(sys.argv[1]) / 'catalog.json').read_text())
zh = []
for line in (L / 'names-zh.txt').read_text().strip().split('\n'):
    first, names = line.split(': ', 1)
    assert C[len(zh)]['id'] == first, (first, C[len(zh)]['id'], len(zh))
    zh += names.split('|')
assert len(zh) == len(C), (len(zh), len(C))
seen = {}
for x, n in zip(C, zh):
    assert n not in seen, (n, x['id'], seen[n]); seen[n] = x['id']
lab = dict(l.split('=', 1) for l in (L / 'labels-zh.txt').read_text().strip().split('\n'))
mus = {'Glutes': '臀部', 'Core': '核心', 'Quads': '大腿前側', 'Hamstrings': '大腿後側', 'Front Delts': '前三角', 'Upper Back': '上背', 'Triceps': '三頭', 'Traps': '斜方', 'Biceps': '二頭', 'Calves': '小腿', 'Forearms': '前臂', 'Lower Back': '下背', 'Chest': '胸', 'Lats': '闊背', 'Adductors': '大腿內側', 'Rear Delts': '後三角', 'Side Delts': '側三角', 'Hip Flexors': '髖屈肌', 'Obliques': '腹斜肌', 'Abductors': '髖外側', 'Tibialis': '脛前肌', 'Neck': '頸部'}
out = [{'id': x['id'], 'en': x['name'], 'zh': n, 'm': [[mus[m['name']], m['share']] for m in x['muscles']], 'x': [[m['id'], m['region'], lab[m['label']]] for m in x['mistakes']]} for x, n in zip(C, zh)]
(L.parent / 'data/catalog.json').write_text(json.dumps(out, ensure_ascii=False, separators=(',', ':')))
print(len(out), '個動作', len(lab), '種錯誤')
if '-v' in sys.argv: print('\n'.join(f"{x['id']}={x['zh']}" for x in out))
