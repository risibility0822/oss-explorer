#!/usr/bin/env python3
"""把 page.html＋page.css＋out/*.json 組成 ../index.html（保留 palette 與主角卡區塊）。"""
import json, re, html
from pathlib import Path
L = Path(__file__).parent; P = L.parent; I = P / 'index.html'; old = I.read_text(); m = json.loads((P / 'meta.json').read_text())
E = json.loads((L / 'out/eval.json').read_text()); X = json.loads((L / 'out/exact.json').read_text()); A = E['cityCountry']; n = A['n']; B = A['by']; f = lambda v: f'{v:,}'; pct = lambda a, b: round(100 * a / b)
rows = [('ok', '●', '可以直接用'), ('look', '▲', '請看一眼'), ('bad', '■', '可能不對'), ('none', '○', '找不到')]; mx = B['ok']['n']; lam = '<dl class="lamps">'
for k, s, t in rows:
    b = B[k]; w = max(1.2, 50 * b['n'] / mx); h = 100 * b['hit'] / b['n']
    lam += f'<dt data-k="{k}"><i>{s}</i>{t}</dt><dd data-k="{k}"><span class="b" style="width:{w:.1f}%"><i style="width:{h:.1f}%"></i></span><span>{f(b["n"])} 題' + (f'，{pct(b["hit"], b["n"])}% 對' if k != 'none' else '') + '</span></dd>'
lam += '</dl>'; tn = X['tachyon']['n']; bar = lambda c, name, v: f'<div class="{c}"><span>{name}</span><span class="t"><i style="width:{100 * v / tn:.1f}%"></i></span><span>{100 * v / tn:.1f}% 對</span></div>'
pair = f'<div class="pair"><div><p>寫對的時候</p>{bar("", "一字不差", X["clean"]["hit"])}{bar("me", "Tachyon", X["tachyon"]["clean"])}</div><div><p>兩個字母對調</p>{bar("", "一字不差", X["typo"]["hit"])}{bar("me", "Tachyon", X["tachyon"]["typo"])}</div></div>'
V = json.loads((L / 'out/facts.json').read_text())
R = {'LAMPS': lam, 'PAIR': pair, 'LOOK10': pct(B['look']['inTen'], B['look']['n']), 'OKPCT': pct(B['ok']['hit'], B['ok']['n']), 'NONEPCT': pct(B['none']['n'], n), 'TN': f(tn), 'DROP': round(100 * (X['tachyon']['clean'] - X['tachyon']['typo']) / tn), 'SAME': f(E['parity']['same']), 'MS': f'{A["msEach"]:.1f}', 'HIT': f(A['hit']), 'PHIT': f(E['plainCityCountry']['hit']), 'NONE': f(B['none']['n']), 'PNONE': f(E['plainCityCountry']['by']['none']['n']), 'BAD': f(B['bad']['n']), 'PBAD': f(E['plainCityCountry']['by']['bad']['n']), 'START': html.escape((L / 'start.sh').read_text().strip()), 'STARTOUT': html.escape(V['start_out']), **{k: str(v) for k, v in V.items() if k.isupper()}}
page = (L / 'page.html').read_text()
for k, v in R.items(): page = page.replace(f'@@{k}@@', str(v))
assert '@@' not in page, re.findall('@@.*?@@', page)
pal = re.search(r'/\* palette:start.*?palette:end \*/', old, re.S).group(0); sub = re.search(r'<!-- subject:start -->.*?<!-- subject:end -->', old, re.S); sub = sub.group(0) if sub else ''
url = f'https://risibility0822.github.io/oss-explorer/{m["slug"]}/'; T = f'開源探索誌 #026｜{m["title"]}'; D = m['oneliner']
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
  <div class="mast"><p class="logo"><a href="../" aria-label="開源探索誌首頁"><small>開源探索誌</small>OSS <br>EXPLORER</a></p><p class="no">026</p><p class="meta">2026-12-29　<br>地圖與地理空間　<br><a class="home" href="../">回首頁</a></p></div>
  <div class="cover">
    <div><h1>貼上一欄地名，<wbr>拿回座標<wbr>和地圖</h1>
    <p class="dek">打錯字也認得；拿不準的，會先問你。</p>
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
