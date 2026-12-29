#!/usr/bin/env python3
"""把 page.html＋page.css＋out/*.json 組成 ../index.html（保留 palette 與主角卡區塊）。"""
import json, re, html
from pathlib import Path
L = Path(__file__).parent; P = L.parent; I = P / 'index.html'; old = I.read_text(); m = json.loads((P / 'meta.json').read_text())

S = json.loads((L / 'out/bench-summary.json').read_text()); B = json.loads((L / 'out/bench.json').read_text()); n = S['both']; f = lambda v: f'{v:,}'
ty = {}
for r in B:
    if 'mErr' not in r: ty.setdefault(r['type'], []).append(r['w'])
bar = lambda c, t, v: f'<div class="{c}"><p>{t}</p><div class="row"><span class="t"><i style="width:{100 * v / n:.1f}%"></i></span><span>{n} 張裡 {v} 張太小</span></div></div>'
bars = '<div class="pt3">' + bar('', 'Mermaid 原本的圖，縮到紙的寬度', S['small7']['m']) + bar('me', '原型：請 Pele 照紙重排', S['fit7']) + '</div>'
R = {'DEMO': (L / 'demo.html').read_text(), 'BARS': bars, 'BOTH': n, 'LAND': S['land'], 'M7': S['small7']['m'], 'F7': S['fit7'], 'P7': S['small7']['p'], 'PN7': S['small7']['pn'], 'MMED': f'{S["smallM"]["mMed"]:.1f}', 'FMED': f'{S["smallM"]["fMed"]:.1f}', 'ALL': S['all'], 'MOK': S['mermaid'], 'ZEN': S['all'] - S['mermaid'], 'POK': S['pele'], 'WOK': S['weavon'], 'TYPES': S['types'], 'W0': sum(not any(v) for v in ty.values()), 'MMS': S['mMs'], 'PMS': S['pMs'], 'NEV': len(m['prototype']['evidence']), 'START': html.escape((L / 'start.sh').read_text().strip()), 'STARTOUT': html.escape((L / 'out/start.txt').read_text().strip())}
page = (L / 'page.html').read_text()
for k, v in R.items(): page = page.replace(f'@@{k}@@', str(v))
assert '@@' not in page, re.findall('@@.*?@@', page)
pal = re.search(r'/\* palette:start.*?palette:end \*/', old, re.S).group(0); sub = re.search(r'<!-- subject:start -->.*?<!-- subject:end -->', old, re.S); sub = sub.group(0) if sub else ''
url = f'https://risibility0822.github.io/oss-explorer/{m["slug"]}/'; T = f'開源探索誌 #027｜{m["title"]}'; D = m['oneliner']
fonts = re.search(r'<link href="https://fonts.googleapis.com/css2[^>]+>', old).group(0)
I.write_text(f'''<!DOCTYPE html>
<html lang="zh-Hant">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>{T}</title>
<meta name="description" content="{D}">
<meta property="og:title" content="{T}">
<meta property="og:description" content="{D}">
<meta property="og:image" content="{url}og.jpg">
<meta property="og:url" content="{url}">
<meta property="og:type" content="article">
<link rel="alternate" type="application/atom+xml" title="開源探索誌" href="../feed.xml">
<link rel="preconnect" href="https://fonts.googleapis.com">
{fonts}
<link rel="stylesheet" href="../assets/series.css">
<style>
{pal}
{(L / 'page.css').read_text()}</style>
</head>
<body>
<header class="wrap mast-wrap" data-section="header" style="padding-top:clamp(24px,4vw,48px)">
  <p class="spine">開源探索誌｜每集打開一個黑盒子</p>
  <div class="mast"><p class="logo"><a href="../" aria-label="開源探索誌首頁"><small>開源探索誌</small>OSS <br>EXPLORER</a></p><p class="no">027</p><p class="meta">2026-12-30　<br>開發者工具　<br><a class="home" href="../">回首頁</a></p></div>
  <div class="cover">
    <div><h1>AI 寫的流程圖，<wbr>直接畫進 Word</h1>
    <p class="dek">印出來字太小，它會換個排法；常見的語法錯，按一下就修。</p>
    </div>
    {sub}
  </div>
</header>

{page}<script src="app/app.js"></script>
<script>
{{
document.querySelectorAll("[data-copy]").forEach(b=>b.addEventListener("click",async()=>{{
  const t=document.getElementById(b.dataset.copy);if(!t)return;
  try{{await navigator.clipboard.writeText(t.textContent);b.textContent="已複製"}}catch(e){{b.textContent="請手動選取"}}
  setTimeout(()=>b.textContent="複製",1600)}}));
const openHash=()=>{{const d=document.getElementById(location.hash.slice(1));if(d&&d.tagName==="DETAILS")d.open=true}};
addEventListener("hashchange",openHash);openHash();
}}
</script>
</body>
</html>
''')
print('ok')
