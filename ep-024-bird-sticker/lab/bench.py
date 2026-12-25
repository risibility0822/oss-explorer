"""量三件事，結果寫進 lab/out/bench.json。用法：python3 lab/bench.py <網址，例如 http://localhost:8124/ep-024-bird-sticker/>
1. 948 種都做一次 4 公分貼紙：切線是不是一條封閉線；用原圖的像素獨立量白邊有多寬。
2. 固定亂數抽 20 份名單（每份 100 種）：照外形排 vs 用長方形框一排一排放，各要幾頁；用 shapely 量貼紙之間的距離。
3. 948 種 × 各語言名字，輸入後有沒有對回同一種鳥。"""
import json, random, statistics as st, sys, time
from pathlib import Path
import numpy as np
from PIL import Image
from shapely import points, distance, contains
from shapely.geometry import Polygon
from shapely.affinity import translate
from playwright.sync_api import sync_playwright
H = Path(__file__).resolve().parent.parent; t0 = time.time()
BUILD = """async ids => { const o = {size: 40, lang: 'zh-Hant', border: 1.6}, r = {}; for (const id of ids) { const a = await SM.build(id, o); SM.art.set(id, a); r[id] = {ring: a.ring, at: a.at, pieces: a.pieces, w: a.w, h: a.h, area: a.area}; } return r; }"""
NEST = """ids => { const W = 190, H = 277, items = ids.map(i => { const a = SM.art.get(i); return {key: i, n: 1, mask: a.mask, area: a.area, w: a.w, h: a.h}; }); const t = performance.now(), r = SM.nest(items, W, H), ms = performance.now() - t; return {pages: r.pages, ms, shelf: SM.shelf(items, W, H, 1.5)}; }"""
NAMES = """langs => { const out = {}; langs.forEach((l, k) => { let ok = 0, n = 0; const bad = []; for (const b of SM.DB().values()) { const v = k < 0 ? b.sci : b.names[k]; if (!v) continue; n++; const r = SM.match(SM.parse(v)); if (r.ids.length === 1 && r.ids[0] === b.id) ok++; else bad.push(v); } out[l] = {n, ok, bad: bad.slice(0, 12)}; }); return out; }"""
with sync_playwright() as p:
    b = p.chromium.launch(); pg = b.new_page(); pg.goto(sys.argv[1]); pg.evaluate("() => window.__qaReady")
    ids = pg.evaluate("[...SM.DB().keys()]"); A = {}
    for i in range(0, len(ids), 80): A.update(pg.evaluate(BUILD, ids[i:i + 80]))
    langs = json.loads((H / "app/birds.json").read_text())["langs"]; names = pg.evaluate(NAMES, langs)
    rnd = random.Random(24); runs = []
    for _ in range(20):
        s = rnd.sample(ids, 100); r = pg.evaluate(NEST, s); gap = 99; out = 0
        for page in r["pages"]:
            P = [translate(Polygon(A[i["key"]]["ring"]), i["x"], i["y"]) for i in page]
            for a in range(len(P)):
                x0, y0, x1, y1 = P[a].bounds; out += x0 < -.01 or y0 < -.01 or x1 > 190.01 or y1 > 277.01
                for c in range(a): gap = min(gap, P[a].distance(P[c]))
        runs.append({"shape": len(r["pages"]), "box": r["shelf"]["pages"], "shapeFull": [len(q) for q in r["pages"][:-1]], "boxFull": r["shelf"]["per"][:-1], "minGap": round(gap, 3), "outside": out, "ms": round(r["ms"])})
    b.close()
lo, hi, bad = [], [], []
for i, a in A.items():
    im = Image.open(H / f"app/birds/{i}.webp").convert("RGBA"); al = np.asarray(im)[:, :, 3] > 100; al = np.pad(al, 1)
    edge = al & ~(np.roll(al, 1, 0) & np.roll(al, -1, 0) & np.roll(al, 1, 1) & np.roll(al, -1, 1)); y, x = np.nonzero(edge); k = 40 / max(im.size)
    pol = Polygon(a["ring"]); pt = points((x - .5) * k + a["at"][0], (y - .5) * k + a["at"][1]); d = distance(pt, pol.exterior); d = np.where(contains(pol, pt), d, -d); lo.append(float(d.min()))
    if a["pieces"] != 1 or not pol.is_valid: bad.append(i)
R = {"date": "2026-12-25", "birds": len(A), "badOutline": bad, "minBorder": {"min": round(min(lo), 3), "median": round(st.median(lo), 3), "max": round(max(lo), 3), "worst": sorted(zip(lo, A))[:5]},
     "runs": runs, "pagesShape": sum(r["shape"] for r in runs), "pagesBox": sum(r["box"] for r in runs), "perPageShape": st.mean(n for r in runs for n in r["shapeFull"]), "perPageBox": st.mean(n for r in runs for n in r["boxFull"]), "minGap": min(r["minGap"] for r in runs), "outside": sum(r["outside"] for r in runs), "names": names, "seconds": round(time.time() - t0)}
(H / "lab/out").mkdir(exist_ok=True); (H / "lab/out/bench.json").write_text(json.dumps(R, ensure_ascii=False, indent=1))
print(json.dumps({k: v for k, v in R.items() if k not in ("runs", "names")}, ensure_ascii=False)); print([(r["shape"], r["box"], r["ms"]) for r in runs]); print({k: (v["ok"], v["n"], v["bad"][:4]) for k, v in names.items()})
