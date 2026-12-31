import statistics as _s
MM = json.loads((L / 'out/measure.json').read_text()); CC = {x['id']: x for x in json.loads((P / 'data/catalog.json').read_text())}
G = {}
for x in MM:
    lab = {a[0]: a[2] for a in CC[x['id']]['x']}
    for k, v in x['gaps'].items(): G.setdefault(lab[k], []).append(v)
med = lambda k: _s.median(G[k])
rows = ['肩膀聳到耳朵', '膝蓋往內夾', '手肘外開', '背圓起來（駝背）', '上背垮掉']
R['BARS'] = '<div class="gap-bars">' + ''.join(f'<div class="{"me" if i == 0 else ""}"><p>{k}</p><div class="row"><span class="t"><i style="width:{med(k) / 40 * 100:.1f}%"></i></span><span>{int(med(k) + .5)} 公分</span></div></div>' for i, k in enumerate(rows)) + '</div>'
allv = [v for q in G.values() for v in q]
before = sum(K[k]['before'] for k in K) + 740690; after = sum(q.stat().st_size for q in (P / 'data').rglob('*') if q.is_file())
A = json.loads((L / 'out/match-test-first.json').read_text())['summary']; B2 = json.loads((L / 'out/match-test.json').read_text())['summary']
R |= {'NMORE': json.loads((L / 'out/match-more.json').read_text())['summary']['n'], 'N30': sum(len(q) >= 30 for q in G.values()), 'TALL': sum(json.loads((L / f'out/match-{k}.json').read_text())['summary']['ok'] for k in ('dev', 'test', 'more')), 'SIZE': f'<div class="gap-bars"><div><p>原始檔</p><div class="row"><span class="t"><i style="width:100%"></i></span><span>{before / 1e6:.0f} MB</span></div></div><div class="me"><p>原型用的</p><div class="row"><span class="t"><i style="width:{after / before * 100:.1f}%"></i></span><span>{after / 1e6:.0f} MB</span></div></div></div>',
      'BEF': f'{before / 1e6:.0f}', 'AFT': f'{after / 1e6:.0f}', 'NM': f(len(allv)), 'NG': f(sum(v < 10 for v in allv)), 'PG': f'{100 * sum(v < 10 for v in allv) / len(allv):.0f}', 'SHN': len(G['肩膀聳到耳朵']), 'SH': f"{med('肩膀聳到耳朵'):.0f}", 'EMED': f"{S['errMedianMm']:.2f}", 'E1': sum(x['errMm'] < 1 for x in MM), 'E9': sum(x['errMm'] >= 1 for x in MM), 'EMAX': f"{S['errMaxMm'] / 10:.0f}", 'T1': A['ok'], 'TN': A['n'], 'T2': B2['ok'], 'HOLD': S['hold'],
      'START': html.escape((L / 'start.sh').read_text().strip()), 'STARTOUT': 'VITE v8.4.5  ready in 438 ms\n  ➜  Local:   http://localhost:5180/'}
