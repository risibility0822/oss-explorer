#!/usr/bin/env python3
"""把 page.html＋page.css＋out/*.json 組成 ../index.html（保留 palette 與主角卡區塊）。"""
import json, re, html
from pathlib import Path
L = Path(__file__).parent; P = L.parent; I = P / 'index.html'; old = I.read_text(); m = json.loads((P / 'meta.json').read_text())

S = json.loads((L / 'out/measure-summary.json').read_text()); K = json.loads((L / 'out/pack.json').read_text()); f = lambda v: f'{v:,}'
R = {'DEMO': (L / 'demo.html').read_text(), 'NEV': len(m['prototype']['evidence'])}
if (L / 'values.py').exists(): exec((L / 'values.py').read_text())
page = (L / 'page.html').read_text()
for k, v in R.items(): page = page.replace(f'@@{k}@@', str(v))
assert '@@' not in page, re.findall('@@.*?@@', page)
pal = re.search(r'/\* palette:start.*?palette:end \*/', old, re.S).group(0); sub = re.search(r'<!-- subject:start -->.*?<!-- subject:end -->', old, re.S); sub = sub.group(0) if sub else ''
url = f'https://risibility0822.github.io/oss-explorer/{m["slug"]}/'; T = f'開源探索誌 #028｜{m["title"]}'; D = m['oneliner']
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
  <div class="mast"><p class="logo"><a href="../" aria-label="開源探索誌首頁"><small>開源探索誌</small>OSS <br>EXPLORER</a></p><p class="no">028</p><p class="meta">2026-12-31　<br>科學・健康　<br><a class="home" href="../">回首頁</a></p></div>
  <div class="cover">
    <div><h1>貼上健身課表，<wbr>印出每個動作的<wbr>對錯示範</h1>
    <p class="dek">684 個 3D 動作在你的瀏覽器裡<span class="nb">擺姿勢</span>拍照，連最常見的錯都畫給你看。</p>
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
