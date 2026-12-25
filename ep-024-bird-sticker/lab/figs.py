"""頁面上的圖，全部用原型自己的程式和資料產生。用法：python3 lab/figs.py <網址>
fig-box.webp／fig-shape.webp：同 32 張貼紙，長方形框 vs 照外形；steps.html：四步驟小圖（SVG）。"""
import json, sys, base64, io
from pathlib import Path
from PIL import Image
from playwright.sync_api import sync_playwright
H = Path(__file__).resolve().parent.parent
SHEET = """([mode]) => { const W = 210, HH = 297, k = 4.2, m = 10, c = Object.assign(document.createElement('canvas'), {width: W * k, height: HH * k}), x = c.getContext('2d'); x.fillStyle = '#fff'; x.fillRect(0, 0, c.width, c.height);
 const L = SM.layout, items = L.items, pos = []; let pages = 1;
 if (mode === 'shape') pos.push(...L.pages[0]); else { let X = 0, Y = 0, row = 0; for (const it of [...items].sort((a, b) => b.h - a.h)) { if (X && X + it.w > 190) { X = 0; Y += row + 1.5; row = 0; } if (Y + it.h > 277) { pages++; break; } const a = SM.art.get(it.key); pos.push({key: it.key, x: X - a.box[0], y: Y - a.box[1], X, Y, w: it.w, h: it.h}); X += it.w + 1.5; row = Math.max(row, it.h); } }
 for (const p of pos) { const a = SM.art.get(p.key), dx = m + p.x, dy = m + p.y, path = () => { x.beginPath(); a.ring.forEach(([u, v], i) => x[i ? 'lineTo' : 'moveTo']((u + dx) * k, (v + dy) * k)); x.closePath(); };
  x.save(); path(); x.clip(); x.drawImage(a.view, dx * k, dy * k, a.W * k, a.H * k); x.restore(); x.lineWidth = 2; x.strokeStyle = '#c4530a'; if (mode === 'shape') { path(); x.stroke(); } else x.strokeRect((m + p.X) * k, (m + p.Y) * k, p.w * k, p.h * k); }
 return [c.toDataURL('image/png'), pos.length, pages]; }"""
STEP = """async () => { const id = 'Sagittarius_serpentarius', a = await SM.build(id, {size: 40, lang: 'zh-Hant', border: 1.6}); const im = new Image(); im.src = 'app/birds/' + id + '.webp'; await im.decode();
 const ppm = 8, w = Math.ceil(a.W * ppm), h = Math.ceil(a.H * ppm), c = Object.assign(document.createElement('canvas'), {width: w, height: h}), x = c.getContext('2d'); x.drawImage(im, ...a.at.map(v => v * ppm)); const d = x.getImageData(0, 0, w, h).data, on = new Uint8Array(w * h).map((_, i) => d[i * 4 + 3] > 100 ? 1 : 0);
 return {id, at: a.at, W: a.W, H: a.H, raw: SM.cutPath(on, w, h, ppm, 1.6, .05).ring, ring: a.ring}; }"""
NEAR = """() => { const L = SM.layout; return L.pages[0].map(p => { const a = SM.art.get(p.key); return {key: p.key, x: p.x, y: p.y, ring: a.ring, at: a.at}; }); }"""
with sync_playwright() as p:
    b = p.chromium.launch(); pg = b.new_page(); pg.goto(sys.argv[1]); pg.evaluate("() => window.__qaReady"); n = {}
    for mode in ("box", "shape"):
        u, cnt, pages = pg.evaluate(SHEET, [mode]); n[mode] = cnt; Image.open(io.BytesIO(base64.b64decode(u.split(",")[1]))).convert("RGB").save(H / f"fig-{mode}.webp", quality=80, method=6)
    s = pg.evaluate(STEP); near = pg.evaluate(NEAR); n["boxPages"] = pg.evaluate("SM.layout.shelf.pages"); b.close()
d = lambda r, dx=0, dy=0: "M" + "L".join(f"{q[0]+dx:.1f} {q[1]+dy:.1f}" for q in r) + "Z"
x0, y0 = s["W"] / 2 - 26, s["H"] / 2 - 26; vb = f'viewBox="{x0:.1f} {y0:.1f} 52 52"'; X, Y, W, Hh = s["at"]
img = f'<image href="app/birds/{s["id"]}.webp" x="{X:.2f}" y="{Y:.2f}" width="{W:.2f}" height="{Hh:.2f}"/>'; W0 = 'fill="#fff" stroke="#fff" stroke-width=".1"'; CUT = 'stroke="#fe7f2d" stroke-width=".7" fill="none"'
pill = min(s["ring"], key=lambda q: -q[1])[1]
label = f'<text x="{s["W"]/2:.1f}" y="{pill-2.35:.1f}" text-anchor="middle" font-size="3" font-weight="700" fill="#16181b" font-family="var(--font)">蛇鷲</text>'
# 第 4 格：預設那張紙上，蛇鷲周圍 52 mm 見方
me = next(q for q in near if q["key"] == s["id"]); cx, cy = me["x"] + s["W"] / 2, me["y"] + s["H"] / 2; cell = []
for q in near:
    xs = [r[0] + q["x"] for r in q["ring"]]; ys = [r[1] + q["y"] for r in q["ring"]]
    if max(xs) < cx - 37 or min(xs) > cx + 37 or max(ys) < cy - 37 or min(ys) > cy + 37: continue
    a = q["at"]; cell.append(f'<path d="{d(q["ring"], q["x"], q["y"])}" fill="#fff" stroke="#fe7f2d" stroke-width=".8"/><image href="app/birds/{q["key"]}.webp" x="{q["x"]+a[0]:.2f}" y="{q["y"]+a[1]:.2f}" width="{a[2]:.2f}" height="{a[3]:.2f}"/>')
T = [("原圖背景透明，只有很細的白邊。", f'<svg {vb} role="img" aria-label="蛇鷲的圖，背景透明">{img}</svg>'),
     ("往外長約 1.6 公釐的白邊。羽冠、兩腿之間還是細縫，剪不進去。", f'<svg {vb} role="img" aria-label="白邊緊貼外形，有很多細縫"><path d="{d(s["raw"])}" {W0}/><path d="{d(s["raw"])}" {CUT}/>{img}</svg>'),
     ("把細縫填圓，名牌黏上去，變成一條剪得動的線。", f'<svg {vb} role="img" aria-label="切線變平滑，並包住名牌"><path d="{d(s["ring"])}" {W0}/><path d="{d(s["ring"])}" {CUT}/>{img}{label}</svg>'),
     ("別隻鳥卡進空出來的地方，至少隔 1.5 公釐。", f'<svg viewBox="{cx-37:.1f} {cy-37:.1f} 74 74" role="img" aria-label="周圍的鳥貼著蛇鷲的外形排">{"".join(cell)}</svg>')]
(H / "lab/out/steps.html").write_text("".join(f"<div>{v}<p>{t}</p></div>" for t, v in T)); (H / "lab/out/figs.json").write_text(json.dumps(n)); print(n)
