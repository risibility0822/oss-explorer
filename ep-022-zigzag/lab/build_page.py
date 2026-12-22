"""把內容寫進 index.html（保留 oss.py 產生的配色區塊與主角卡），數字從 lab/out 讀。"""
import json, re, statistics
from pathlib import Path
H = Path(__file__).resolve().parent.parent
old = (H / "index.html").read_text()
pal = re.search(r"/\* palette:start.*?palette:end \*/", old, re.S).group(0)
card = re.search(r"<!-- subject:start -->.*?<!-- subject:end -->", old, re.S)
head_links = re.search(r'<link rel="alternate".*?<link rel="stylesheet" href="../assets/series.css">', old, re.S).group(0)
ms = {x["char"]: x for i in range(4) for x in json.loads((H / f"lab/out/minsize_{i}.json").read_text())}
sur = [x["height_mm"] for x in ms.values() if x["group"] == "surname"]
assert len(sur) == 50 and statistics.median(sur) == 13.6 and sum(v <= 16 for v in sur) == 47 and (min(sur), max(sur)) == (10.8, 17.8)
sy = [(x["strokes"], x["height_mm"]) for x in ms.values() if x["group"] == "surname"]
assert round(statistics.correlation(*map(list, zip(*sy))), 2) == 0.72 and ms["詹"]["strokes"] == 13 and ms["蘇"]["strokes"] == 20
chars = "".join(f'<span><i lang="zh-Hant" style="font-size:calc({ms[c]["height_mm"]} * var(--mm))">{c}</i><b>{ms[c]["height_mm"]}</b><small>{ms[c]["strokes"]} 劃</small></span>' for c in "王李蘇詹")
T = "名字繡成多大才不會糊，貼上名單就知道（ZigZag）"
D = "貼一份名單，瀏覽器把每個名字變成繡花機讀得懂的檔案，太小會糊的先告訴你，再一次打包下載。"
css = (H / "lab/page.css").read_text(); body = (H / "lab/page.html").read_text().replace("{{CHARS}}", chars).replace("{{START}}", __import__("html").escape((H / "lab/start.sh").read_text().strip(), quote=False)).replace("{{MATURITY}}", "repo 建立不到兩個月，已有 304 筆提交、20 個作者信箱（2026-12-22）。提交紀錄裡有 Claude、Codex，程式有 AI 參與。" ).replace("{{CARD}}", card.group(0) if card else "<!-- subject:start --><!-- subject:end -->")
(H / "index.html").write_text(f'''<!DOCTYPE html>
<html lang="zh-Hant">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>開源探索誌 #022｜{T}</title>
<meta name="description" content="{D}">
<meta property="og:title" content="開源探索誌 #022｜{T}">
<meta property="og:description" content="{D}">
<meta property="og:image" content="https://risibility0822.github.io/oss-explorer/ep-022-zigzag/og.jpg">
<meta property="og:url" content="https://risibility0822.github.io/oss-explorer/ep-022-zigzag/">
<meta property="og:type" content="article">
{head_links}
<style>
{pal}
{css}</style>
<script>new MutationObserver(()=>{{for(const c of document.querySelectorAll('.stack td:not([data-l])')){{let i=0,p=c;while(p=p.previousElementSibling)i+=p.colSpan;c.dataset.l=c.closest('table').rows[0].cells[i]?.textContent||''}}}}).observe(document,{{childList:true,subtree:true}})</script>
</head>
{body}</html>
''')
