#!/usr/bin/env python3
"""GeoNames → Photon 傾印格式（JSONL），給 `tachyon build --dump … --world` 用。
用法：python3 -I make_dump.py sel.tsv alt.json countryInfo.txt admin1CodesASCII.txt out.jsonl [人口下限]"""
import json, sys, collections
from opencc import OpenCC
TW = OpenCC('s2tw')
sel, altf, cif, a1f, outf = sys.argv[1:6]
MINPOP = int(sys.argv[6]) if len(sys.argv) > 6 else 1000
alt = {int(k): v for k, v in json.load(open(altf, encoding='utf-8')).items()}
def zh(d):
    v = d.get('zh-TW') or d.get('zh-Hant') or d.get('zh')
    return TW.convert(v) if v else None  # GeoNames 的 zh 常是簡體，轉成繁體顯示；原字仍留在別名裡
countries, cid = {}, {}
for l in open(cif, encoding='utf-8'):
    if l.startswith('#'): continue
    p = l.rstrip('\n').split('\t')
    if p[16]: countries[p[0]] = p[4]; cid[p[0]] = int(p[16])
a1 = {}
for l in open(a1f, encoding='utf-8'):
    c, n, _, i = l.rstrip('\n').split('\t'); a1[c] = (n, int(i))
def names(n, i, extra=''):
    d = alt.get(i, {}); o = {'name': n}
    for k in ('en', 'de', 'fr', 'it', 'es', 'ja', 'ko', 'ru'):
        if d.get(k): o['name:' + k] = d[k]
    if zh(d): o['name:zh'] = zh(d)
    more = []
    for k in ('zh-TW', 'zh-Hant', 'zh'):
        if d.get(k) and d[k] != o.get('name:zh') and d[k] not in more: more.append(d[k])
    if extra: more += [x for x in extra if x and x not in more]
    if more: o['alt_name'] = ';'.join(m.replace(';', ' ') for m in more[:2])
    return o
# 台灣：第一層行政區在 GeoNames 是「臺灣省」，對使用者沒有意義，改用縣市
tw = {}
for l in open(sel, encoding='utf-8'):
    p = l.split('\t')
    if p[8] == 'TW' and p[7] == 'ADM2': d = alt.get(int(p[0]), {}); tw[p[11]] = (zh(d) or p[1], d.get('en') or p[1])
rows = collections.defaultdict(list)
for l in open(sel, encoding='utf-8'):
    p = l.rstrip('\n').split('\t')
    i, n, asc, lat, lon, fc, code, cc, adm1, pop = int(p[0]), p[1], p[2], float(p[4]), float(p[5]), p[6], p[7], p[8], p[10], int(p[14] or 0)
    if not cc: continue
    if fc == 'P' and pop < MINPOP and code not in ('PPLC', 'PPLA', 'PPLA2', 'PPLG'): continue
    o = {'object_type': 'N', 'object_id': i, 'importance': 0.0, 'name': names(n, i, [asc] if asc != n else []),
         'country_code': cc.lower(), 'centroid': [lon, lat], 'extra': {'population': str(pop)}}
    st = a1.get(cc + '.' + adm1); ad = {}
    if st and (fc == 'P' or code in ('ADM2', 'ADM3')):
        ad['state'] = st[0]; d = alt.get(st[1], {})
        for k in ('en', 'de', 'fr', 'it'):
            if d.get(k): ad['state:' + k] = d[k]
    if cc == 'TW' and p[11] in tw and code != 'ADM2':
        z, e = tw[p[11]]; ad = {'state': z, 'state:en': e}
        if '臺' in z: ad['county'] = z.replace('臺', '台')
    if fc == 'P':
        o['osm_key'] = 'place'; o['osm_value'] = 'city' if pop >= 100000 or code == 'PPLC' else 'town' if pop >= 10000 else 'village'
        if code == 'PPLX': o['osm_value'] = 'suburb'
        o['address_type'] = 'district' if code == 'PPLX' else 'city'
    elif code in ('ADM2', 'ADM3'): o['osm_key'], o['osm_value'], o['address_type'] = 'place', 'county' if code == 'ADM2' else 'town', 'county' if code == 'ADM2' else 'city'
    elif code == 'ADM1': o['osm_key'], o['osm_value'], o['address_type'] = 'place', 'state', 'state'
    else:
        if cid.get(cc) != i: continue
        o['osm_key'], o['osm_value'], o['address_type'] = 'place', 'country', 'country'; o['name']['name'] = countries[cc]
    if ad: o['address'] = ad
    rows[cc].append(o)
n = 0
with open(outf, 'w', encoding='utf-8') as f:
    J = lambda t, c: f.write(json.dumps({'type': t, 'content': c}, ensure_ascii=False, separators=(',', ':')) + '\n')
    J('NominatimDumpFile', {'version': '0.1.0', 'data_timestamp': '2026-10-01T02:08:51Z'})
    J('CountryInfo', [{'country_code': c.lower(), 'name': names(countries[c], cid[c])} for c in sorted(countries)])
    for c in sorted(rows):
        for o in rows[c]: J('Place', o); n += 1
print(n, 'places')
