"""從 ../power.json 產生「三個發現」的 inline SVG（lab/figs/*.svg），頁面直接嵌入。
用法：python3 -I lab/figs.py ep-007-taipower"""
import json, sys, pathlib, collections, statistics
ep = pathlib.Path(sys.argv[1]); out = ep / "lab" / "figs"; out.mkdir(exist_ok=True)
P = json.loads((ep / "power.json").read_text("utf-8")); O = P["order"]
days = [dict(zip(P["cols"] + O, r)) for r in P["days"]]
G = [("nuc", ["nuclear"], "核能"), ("coal", ["coal"], "燃煤"), ("gas", ["gas"], "燃氣"), ("hyd", ["hydro", "pumped"], "水力"),
     ("misc", ["cogen", "oil"], "汽電共生・燃油"), ("wind", ["wind"], "風力"), ("sun", ["solar"], "太陽能"), ("oth", ["other"], "差額")]
mon = collections.defaultdict(list)
for d in days: mon[d["date"][:6]].append(d)
months = sorted(mon)

# 圖 A：每月平均「尖峰那一刻」的發電組成（堆疊長條）
W, H, L, B = 660, 300, 44, 34; bw = (W - L - 8) / len(months); ymax = 4000
y = lambda v: H - B - v / ymax * (H - B - 12)
s = [f'<svg class="fx-svg" viewBox="0 0 {W} {H}" role="img" aria-label="2025 年 1 月到 2026 年 10 月，每個月平均尖峰時刻的發電組成。核能在 2025 年 5 月之後消失，燃氣最大塊，夏天太陽能變厚">']
for t in (0, 1000, 2000, 3000, 4000):
    s.append(f'<line class="fx-grid" x1="{L}" x2="{W-4}" y1="{y(t):.1f}" y2="{y(t):.1f}"/><text class="fx-tk" x="{L-6}" y="{y(t)+4:.1f}" text-anchor="end">{t:,}</text>')
s.append(f'<text class="fx-tk" x="{L+4}" y="12">萬瓩</text>')
for i, m in enumerate(months):
    ds = mon[m]; base = 0; x = L + i * bw + 1.5
    for key, cols, _ in G:
        v = max(0.0, statistics.mean(sum(d[c] for c in cols) for d in ds))
        if v <= 0: continue
        s.append(f'<rect class="fx-{key}" x="{x:.1f}" y="{y(base+v):.1f}" width="{bw-3:.1f}" height="{y(base)-y(base+v):.1f}"/>'); base += v
    if m.endswith("01") or m.endswith("07"):
        s.append(f'<text class="fx-tk" x="{x+bw/2-1.5:.1f}" y="{H-B+18}" text-anchor="middle">{m[:4] if m.endswith("01") else ""}{"" if m.endswith("01") else "7 月"}</text>')
i5 = months.index("202505"); xm = L + (i5 + 1) * bw - 1
s.append(f'<text class="fx-lab fx-halo" x="{L+4:.1f}" y="{y(0)-14:.1f}" style="fill:var(--pal-1-ink)!important">核能</text>')
s.append(f'<line class="fx-mark" x1="{xm:.1f}" x2="{xm:.1f}" y1="{y(3900):.1f}" y2="{y(0):.1f}"/><text class="fx-lab fx-halo" x="{xm+6:.1f}" y="{y(3800):.1f}">核三停機 77.7→0</text>')
s.append("</svg>")
(out / "mix.svg").write_text("".join(s), "utf-8")

# 圖 B：每月尖峰時刻的太陽能（長條）＋「尖峰時太陽能是 0」的天數（方格）
W, H = 660, 330; top = 150; ymax = 700
y = lambda v: top - v / ymax * (top - 14)
s = [f'<svg class="fx-svg" viewBox="0 0 {W} {H}" role="img" aria-label="上半：每月平均尖峰那一刻太陽能的出力，冬天一兩百萬瓩，夏天五六百萬瓩。下半：每月有幾天尖峰那一刻太陽能是 0，2025 年 1 月有 26 天">']
for t in (0, 300, 600):
    s.append(f'<line class="fx-grid" x1="{L}" x2="{W-4}" y1="{y(t):.1f}" y2="{y(t):.1f}"/><text class="fx-tk" x="{L-6}" y="{y(t)+4:.1f}" text-anchor="end">{t}</text>')
s.append(f'<text class="fx-tk" x="{L+4}" y="12">萬瓩</text>')
for i, m in enumerate(months):
    ds = mon[m]; x = L + i * bw + 1.5; v = statistics.mean(d["solar"] for d in ds); z = sum(1 for d in ds if d["solar"] < 1)
    s.append(f'<rect class="fx-sun" x="{x:.1f}" y="{y(v):.1f}" width="{bw-3:.1f}" height="{y(0)-y(v):.1f}"/>')
    for k in range(z):  # 每一天一格，往下疊
        r, c = divmod(k, 3); s.append(f'<rect class="fx-night" x="{x + c*(bw-3)/3:.1f}" y="{top+12+r*((bw-3)/3):.1f}" width="{(bw-3)/3-1:.1f}" height="{(bw-3)/3-1:.1f}"/>')
    if m.endswith("01") or m.endswith("07"):
        s.append(f'<text class="fx-tk" x="{x+bw/2-1.5:.1f}" y="{H-6}" text-anchor="middle">{m[:4] if m.endswith("01") else "7 月"}</text>')
s.append(f'<text x="{L+4:.1f}" y="{top+142}" class="fx-lab fx-halo">■ 每格＝一天：尖峰那刻太陽能是 0</text>')
s.append("</svg>")
(out / "solar.svg").write_text("".join(s), "utf-8")

# 圖 C：每天的備轉容量率（點），10% 與 6% 兩條線
W, H = 660, 320; ymax = 45; x0 = L; dx = (W - L - 8) / len(days)
y = lambda v: H - 30 - v / ymax * (H - 44)
s = [f'<svg class="fx-svg" viewBox="0 0 {W} {H}" role="img" aria-label="669 天每天尖峰那一刻的備轉容量率。大多數在 10% 以上；35 天落在 6% 到 10% 之間（黃燈），沒有一天低於 6%。但 2025 年 9 月 17 日表上是 10.61%，當晚夜尖峰其實掉到約 4%，亮了橘燈">']
s.append(f'<rect class="fx-band-y" x="{L}" y="{y(10):.1f}" width="{W-4-L}" height="{y(6)-y(10):.1f}"/><rect class="fx-band-o" x="{L}" y="{y(6):.1f}" width="{W-4-L}" height="{y(0)-y(6):.1f}"/>')
s.append(f'<text class="fx-tk fx-halo" x="{L+8}" y="{y(10)+15:.1f}">黃燈區</text><text class="fx-tk fx-halo" x="{L+8}" y="{y(0)-3:.1f}">橘燈區：表上 0 天</text><text class="fx-tk fx-halo" x="{L+8}" y="{y(42):.1f}">綠燈區</text>')
for t, cls, lab in ((10, "fx-ten", "10%：綠／黃"), (6, "fx-six", "6%：黃／橘")):
    s.append(f'<line class="{cls}" x1="{L}" x2="{W-4}" y1="{y(t):.1f}" y2="{y(t):.1f}"/><text class="fx-tk" x="{L-6}" y="{y(t)+4:.1f}" text-anchor="end">{t}%</text>')
for t in (20, 30, 40):
    s.append(f'<text class="fx-tk" x="{L-6}" y="{y(t)+4:.1f}" text-anchor="end">{t}%</text>')
for i, d in enumerate(days):
    cls = "fx-dy" if d["pct"] < 10 else "fx-dg"
    s.append(f'<circle class="{cls}" cx="{x0+i*dx:.1f}" cy="{y(min(d["pct"],ymax)):.1f}" r="{2.6 if cls=="fx-dy" else 1.5}"/>')
i17 = next(i for i, d in enumerate(days) if d["date"] == "20250917")
s.append(f'<circle class="fx-d17" cx="{x0+i17*dx:.1f}" cy="{y(days[i17]["pct"]):.1f}" r="6"/><text class="fx-lab fx-halo" x="{x0+i17*dx-10:.1f}" y="{y(30):.1f}" text-anchor="end">9/17 表上 {days[i17]["pct"]}%</text><text class="fx-lab fx-halo" x="{x0+i17*dx-10:.1f}" y="{y(30)+20:.1f}" text-anchor="end">傍晚起掉到約 4%（新聞）</text><circle class="fx-d4" cx="{x0+i17*dx:.1f}" cy="{y(4):.1f}" r="6"/><line class="fx-drop" x1="{x0+i17*dx:.1f}" x2="{x0+i17*dx:.1f}" y1="{y(days[i17]["pct"])+7:.1f}" y2="{y(4)-7:.1f}"/><line class="fx-grid" x1="{x0+i17*dx:.1f}" x2="{x0+i17*dx:.1f}" y1="{y(28):.1f}" y2="{y(days[i17]["pct"])-7:.1f}"/>')
lo = min(range(len(days)), key=lambda i: days[i]["pct"])
s.append(f'<text x="{x0+lo*dx-8:.1f}" y="{y(3.3):.1f}" text-anchor="end" class="fx-lab fx-halo">最低 {days[lo]["pct"]}%（{days[lo]["date"][:4]}/{int(days[lo]["date"][4:6])}/{int(days[lo]["date"][6:])}）</text>')
for i, d in enumerate(days):
    if d["date"].endswith("0101"): s.append(f'<text class="fx-tk" x="{x0+i*dx:.1f}" y="{H-8}" text-anchor="start">{d["date"][:4]}</text>')
s.append("</svg>")
(out / "reserve.svg").write_text("".join(s), "utf-8")
print("wrote", [p.name for p in out.iterdir()])
