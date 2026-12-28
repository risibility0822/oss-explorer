"""把內容寫進 index.html（保留 oss.py 產生的配色區塊與主角卡），數字從 lab/out 讀，順便寫 out/facts.json 給 mkmeta.py。用法：python3 lab/build_page.py"""
import gzip, html, json, re, statistics as st
from pathlib import Path
from PIL import Image
H = Path(__file__).resolve().parent.parent; O = H / "lab/out"; old = (H / "index.html").read_text()
pal = re.search(r"/\* palette:start.*?palette:end \*/", old, re.S).group(0); card = re.search(r"<!-- subject:start -->.*?<!-- subject:end -->", old, re.S)
links = re.search(r'<link rel="alternate".*?<link rel="stylesheet" href="../assets/series.css">', old, re.S).group(0)
B, S, X = (json.loads((O / f"{n}.json").read_text()) for n in ("bench", "slice", "crosscheck")); PAR = (O / "parity.txt").read_text().strip().splitlines()[-1]
ok = [b for b in B if not b.get("error") and all(b[k].get("ok") for k in ("fit", "box"))]; tc = S["turbocase"]; tok = [k for k, v in tc.items() if v == "ok"]
assert len(B) == 15 and len(tok) == 7 and all(S["cases"][b["name"]]["ok"] for b in ok), (len(ok), len(tok)); assert all(v["holesMissing"] == 0 and v["parts"][0] == v["parts"][1] and v["holes"][0] == v["holes"][1] and v["thickness"][0] == v["thickness"][1] and (v["boxDiff"] or 0) < 1e-4 for v in X.values())
def hm(t): d = {k: int(v) for v, k in re.findall(r"(\d+)([hms])", t)}; h, m = d.get("h", 0), d.get("m", 0); return f"{h} 小時 {m} 分" if h else f"{m} 分鐘"
EG = [("usb-c-switch", "USB-C 切換器"), ("protoboard", "手套控制板"), ("esp32-c3", "沒有固定孔的小板")]; C = S["cases"]
hits = [(b["name"], sorted({h.split("/")[0] for h in b["fit"]["hit"]})) for b in ok if b["fit"]["hit"]]
row = lambda t, good, warn=(): f'<div><p><b>{len(good)}</b>／15　{t}</p><ol aria-label="{t}：15 塊做出 {len(good)} 塊">' + "".join(f'<li class="{c}" title="{b["name"]}">{dict(y="✓", w="!", n="×")[c]}</li>' for c, b in sorted((("n" if b["name"] not in good else "w" if b["name"] in warn else "y", b) for b in B), key=lambda t: "ywn".index(t[0]))) + "</ol></div>"
wasm = (H / "app/kelvin.wasm").read_bytes(); g1 = C["usb-c-switch"]["grams"]; im = Image.open(H / "fig-cases.webp") if (H / "fig-cases.webp").exists() else None
ASM = [json.loads("{" + l.split(" ", 1)[1][1:]) for l in (O / "assembly.txt").read_text().splitlines()]; NP = [q for a in ASM for q in a["plugs"]]; assert len(ASM) == len(ok) and all("插得進" in q for q in NP), NP
warnS = [k for k, c in C.items() if c["warn"]]
v = {"NCLEAN": len(ok) - len(hits), "NHIT": len(hits), "NPLUG": len(NP), "SW": len(warnS), "GT": hm(C["protoboard"]["time"]), "NSPEC": sum(any("整塊的開發板" in n or "鍵盤" in n for n in b["fit"]["notes"]) for b in ok), "DEMO": (H / "lab/demo.html").read_text().strip(), "CARD": card.group(0) if card else "<!-- subject:start --><!-- subject:end -->", "STEPS": (O / "steps.html").read_text(), "NOK": len(ok), "GRID": '<div class="duel">' + row("本集原型", [b["name"] for b in ok], [n for n, _ in hits]) + '<p class="demo-small">! 做得出來，但檢查出零件會卡到</p>' + row("TurboCase", tok) + "</div>",
     "PRINTS": "".join(f'<li><b>{t}</b>{hm(C[k]["time"])}，{C[k]["grams"]:.0f} 公克</li>' for k, t in EG), "G1": f"{g1:.0f}", "PSV": re.search(r"PrusaSlicer[- ]([\d.]+)", S["slicer"])[1], "KMB": f"{len(wasm)/1e6:.1f}", "KGZ": f"{len(gzip.compress(wasm, 6))/1e6:.1f}", "PARITY": re.search(r"(\d+) / 15", PAR)[1],
     "NPART": f'{sum(x["parts"][0] for x in X.values()):,}', "NHOLE": f'{sum(x["holes"][0] for x in X.values()):,}', "NCASE": 2 * len(ok), "RMS": round(st.median(b["readMs"] for b in ok)), "BMS": round(st.median(b["fit"]["ms"] for b in ok)),
     "HITTXT": (f"{len(ok)} 塊裡有 {len(hits)} 塊，檢查發現零件會卡到外殼（" + "；".join(f"{n}：{'、'.join(h)}" for n, h in hits) + "）") if hits else "沒有", "START": html.escape((H / "lab/start.sh").read_text().strip(), quote=False), "CASEH": im.height if im else 500}
T = "畫好電路板，丟進來就有能印的外殼（Kelvin）"; D = "把 KiCad 的板子檔丟進網頁，Kelvin 讀出孔位和接頭，Sculta 做出開好口的外殼，下載就能 3D 列印。"
(O / "facts.json").write_text(json.dumps({"H1": f"15 塊別人的板子原封不動丟進去，{len(ok)} 塊做得出外殼，其中 {len(ok) - len(hits)} 塊沒查到零件卡到", "H2": f"Kelvin 的 64 萬行引擎搬進瀏覽器，跟原生版 {v['PARITY']} 份輸出逐位元組相同", "H3": f"USB-C 切換器的外殼約印 {hm(C['usb-c-switch']['time'])}、用 {g1:.0f} 公克塑膠（切片軟體估算）"}, ensure_ascii=False, indent=1))
body = (H / "lab/page.html").read_text()
for k, x in v.items(): body = body.replace("{{" + k + "}}", str(x))
assert "{{" not in body, re.findall(r"{{.*?}}", body)
U = "https://risibility0822.github.io/oss-explorer/"
(H / "index.html").write_text(f'''<!DOCTYPE html>
<html lang="zh-Hant">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>開源探索誌 #025｜{T}</title>
<meta name="description" content="{D}">
<meta property="og:title" content="開源探索誌 #025｜{T}">
<meta property="og:description" content="{D}">
<meta property="og:image" content="{U}ep-025-kelvin/og.jpg">
<meta property="og:url" content="{U}ep-025-kelvin/">
<meta property="og:type" content="article">
{links}
<style>
{pal}
{(H / "lab/page.css").read_text()}</style>
</head>
{body}</html>
'''); print({k: x for k, x in v.items() if len(str(x)) < 200})
