"""把內容寫進 index.html（保留 oss.py 產生的配色區塊與主角卡），圖表與數字從 lab/out 讀。用法：python3 lab/build_page.py"""
import html, json, re, statistics
from pathlib import Path
H = Path(__file__).resolve().parent.parent
old = (H / "index.html").read_text()
pal = re.search(r"/\* palette:start.*?palette:end \*/", old, re.S).group(0)
card = re.search(r"<!-- subject:start -->.*?<!-- subject:end -->", old, re.S)
links = re.search(r'<link rel="alternate".*?<link rel="stylesheet" href="../assets/series.css">', old, re.S).group(0)
cat, txt = (json.loads((H / f"lab/out/bench-{n}.json").read_text()) for n in ("cat", "text"))
CAP = 128000
def stat(rows):
    over = sum(r["rawBytes"] > CAP or r["rawFrames"] > 50 for r in rows)
    return len(rows), over, sum(r["slack"]["ok"] for r in rows), round(statistics.median(r["rawBytes"] for r in rows) / 1000), round(statistics.median(r["slack"]["bytes"] for r in rows) / 1000), round(max(r["rawBytes"] for r in rows) / 1000)
assert stat(cat) == (61, 50, 61, 238, 119, 606), stat(cat)
assert stat(txt)[:3] == (61, 41, 61), stat(txt)
top = max(r["rawBytes"] for r in cat)
cols = "".join(f'<i style="--r:{r["rawBytes"]/top*100:.1f};--f:{min(100, r["slack"]["bytes"]/r["rawBytes"]*100):.1f}"></i>' for r in sorted(cat, key=lambda r: -r["rawBytes"]))
KEYS = re.findall(r'key: "(\w+)", zh: "(\S+?)"', (H / "lab/src/set.js").read_text()); assert len(KEYS) == 16
wall = "".join(f'<button type="button" data-key="{k}" aria-pressed="false"><img src="app/blank.gif" alt="" width="128" height="128"><b>{z}</b><small>－</small></button>' for k, z in KEYS)
T = "放一張照片，變成 16 張會動的表情貼（pixelfx）"
D = "放一張照片或打幾個字，瀏覽器做出 16 張會動的 GIF 表情貼，每張都壓到 Slack、Discord 的大小上限以內。"
body = (H / "lab/page.html").read_text()
for k, v in {"COLS": cols, "CAP": f"{CAP/top*100:.1f}%", "WALL": wall, "START": html.escape((H / "lab/start.mjs").read_text().strip(), quote=False), "CARD": card.group(0) if card else "<!-- subject:start --><!-- subject:end -->"}.items(): body = body.replace("{{" + k + "}}", v)
U = "https://risibility0822.github.io/oss-explorer/"
(H / "index.html").write_text(f'''<!DOCTYPE html>
<html lang="zh-Hant">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>開源探索誌 #023｜{T}</title>
<meta name="description" content="{D}">
<meta property="og:title" content="開源探索誌 #023｜{T}">
<meta property="og:description" content="{D}">
<meta property="og:image" content="{U}ep-023-pixelfx/og.jpg">
<meta property="og:url" content="{U}ep-023-pixelfx/">
<meta property="og:type" content="article">
{links}
<style>
{pal}
{(H / "lab/page.css").read_text()}</style>
</head>
{body}</html>
''')
