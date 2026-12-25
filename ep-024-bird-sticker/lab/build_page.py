"""把內容寫進 index.html（保留 oss.py 產生的配色區塊與主角卡），數字從 lab/out 讀。用法：python3 lab/build_page.py"""
import html, json, re
from pathlib import Path
H = Path(__file__).resolve().parent.parent
old = (H / "index.html").read_text(); O = H / "lab/out"
pal = re.search(r"/\* palette:start.*?palette:end \*/", old, re.S).group(0)
card = re.search(r"<!-- subject:start -->.*?<!-- subject:end -->", old, re.S)
links = re.search(r'<link rel="alternate".*?<link rel="stylesheet" href="../assets/series.css">', old, re.S).group(0)
B, F, S = (json.loads((O / f"{n}.json").read_text()) for n in ("bench", "figs", "selection"))
assert (round(B["perPageShape"]), B["perPageBox"].__round__(), sum(r["shape"] < r["box"] for r in B["runs"]), B["birds"], F["shape"], F["boxPages"]) == (31, 24, 7, 948, 32, 2) and not B["badOutline"] and not B["outside"]
assert sum(v["ok"] == v["n"] for v in B["names"].values()) == 9
s = S["stat"]; n = sum(s.values()); assert n == 11011
G = [("公開授權", s["open"], "var(--pal-5)"), ("禁止商用或禁止改作", s["ncnd"], "color-mix(in srgb,var(--ink) 78%,var(--bg))"), ("好幾張照片，至少一張不公開", s["mixed"], "color-mix(in srgb,var(--ink) 62%,var(--bg))"), ("沒記錄授權", s["unrecorded"], "color-mix(in srgb,var(--ink) 48%,var(--bg))"), ("保留所有權利", s["reserved"], "color-mix(in srgb,var(--ink) 36%,var(--bg))"), ("沒有照片，只照文字畫，或其他", s["none"] + s["other"], "color-mix(in srgb,var(--ink) 24%,var(--bg))")]
v = {"DEMO": (H / "lab/demo.html").read_text().strip(), "CARD": card.group(0) if card else "<!-- subject:start --><!-- subject:end -->", "STEPS": (O / "steps.html").read_text(), "NBOX": F["box"], "BMIN": f'{B["minBorder"]["min"]:.2f}', "BMED": f'{B["minBorder"]["median"]:.2f}', "PS": B["pagesShape"], "PB": B["pagesBox"], "NS": f'{B["perPageShape"]:.1f}', "NB": f'{B["perPageBox"]:.1f}', "GAP": f'{B["minGap"]:.1f}', "RU": f'{B["names"]["ru"]["ok"]}／{B["names"]["ru"]["n"]}',
     "SHARE": "".join(f'<i style="width:{c/n*100:.2f}%;background:{k}"></i>' for _, c, k in G), "SHAREL": "".join(f'<li><b style="background:{k}"></b><span>{t}</span><span>{c:,} 種，{c/n*100:.0f}%</span></li>' for t, c, k in G), "START": html.escape((H / "lab/start.py").read_text().strip(), quote=False), **{f"P{i}": f"{g[1]/n*100:.0f}" for i, g in enumerate(G)}}
T = "貼上鳥單，印出一張張剪得下來的鳥貼紙（huashu-bird-sticker）"
D = "貼上看過的鳥，瀏覽器從開源貼紙庫找圖（收錄 948 種）、描好切線、排滿 A4，下載就能印、能剪。"
body = (H / "lab/page.html").read_text()
for k, x in v.items(): body = body.replace("{{" + k + "}}", str(x))
assert "{{" not in body
U = "https://risibility0822.github.io/oss-explorer/"
(H / "index.html").write_text(f'''<!DOCTYPE html>
<html lang="zh-Hant">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>開源探索誌 #024｜{T}</title>
<meta name="description" content="{D}">
<meta property="og:title" content="開源探索誌 #024｜{T}">
<meta property="og:description" content="{D}">
<meta property="og:image" content="{U}ep-024-bird-sticker/og.jpg">
<meta property="og:url" content="{U}ep-024-bird-sticker/">
<meta property="og:type" content="article">
{links}
<style>
{pal}
{(H / "lab/page.css").read_text()}</style>
</head>
{body}</html>
''')
