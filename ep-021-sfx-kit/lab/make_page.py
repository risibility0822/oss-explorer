"""把量測結果畫成頁面上的三張圖（輸出 HTML 片段）。用法：python3 make_page.py <輸出資料夾>"""
import json, sys
from pathlib import Path
L = Path(__file__).resolve().parent; O = Path(sys.argv[1])
snd = {s["id"]: s for s in json.loads((L.parent / "sounds.json").read_text())["sounds"]}
sync = json.loads((L / "out/sync.json").read_text()); m = json.loads((L / "out/measure.json").read_text())
# 圖 1：同一個音放兩次
s = snd["reverse-whoosh-medium-soft"]; PX = 200; CUT = 180
def row(y, start, ok):
    x0 = CUT + start * PX; bw = s["dur"] * PX / 28; r = []
    for k, q in enumerate(s["w"]):
        h = max(3, q / 9 * 50); x = x0 + k * bw
        c = "lead" if x + bw <= CUT + 1 else ("late" if not ok else "after")
        r.append(f'<rect class="w-{c}" x="{x:.1f}" y="{y - h / 2:.1f}" width="{bw - 1.2:.1f}" height="{h:.1f}"/>')
    return "".join(r)
hit = CUT + s["at"] * PX
svg = f'''<svg viewBox="0 0 360 292" role="img" aria-label="同一個倒吸呼嘯：從音檔開頭直接放，最響處晚 0.68 秒；提早 0.68 秒播，最響處正好落在換畫面的時候">
<rect class="pic-a" x="4" y="4" width="{CUT-4}" height="28"/><rect class="pic-b" x="{CUT}" y="4" width="176" height="28"/><text class="f-t" x="92" y="24" text-anchor="middle">前一個畫面</text><text class="f-t on" x="268" y="24" text-anchor="middle">後一個畫面</text>
<text class="f-l" x="4" y="62">從開頭直接放</text>{row(94,0,False)}<path class="dim" d="M{CUT} 128H{hit:.0f}M{CUT} 122v12M{hit:.0f} 122v12"/><text class="f-late" x="{CUT+8}" y="152">最響處晚 0.68 秒</text>
<text class="f-l" x="4" y="196">照對點提早放</text>{row(230,-s["at"],True)}<text class="f-ok" x="{CUT+8}" y="280">最響處剛好</text>
<path class="cut" d="M{CUT} 0V288"/></svg>'''
(O / "fig1.html").write_text(svg)
# 圖 2：每一類晚多少
cats = json.loads((L.parent / "sounds.json").read_text())["cats"]; med = sync["summary"]["median_by_category_ms"]
pick = ["reverse-whooshes", "logo-stings", "risers-and-fallers", "whooshes", "swishes-and-zips", "interface", "pops", "keyboard"]
nm = {"reverse-whooshes": "倒吸呼嘯", "logo-stings": "標誌片頭", "risers-and-fallers": "上升下降", "whooshes": "呼嘯", "swishes-and-zips": "咻與拉鍊", "interface": "按鈕開關", "pops": "啵", "keyboard": "鍵盤"}
(O / "fig2.html").write_text('<div class="late">' + "".join(f'<span>{nm[c]}</span><span class="t"><i class="{"bad" if med[c] > 33 else "good"}" style="width:{max(.6, med[c] / 7):.1f}%"></i></span><span class="v">{med[c] / 1000:.2f} 秒</span>' for c in pick) + "</div>")
# 圖 3：偵測對答案
T = {"A": "記帳 App（調整規則用）", "B": "旅行 App（沒看過的）", "C": "報表，加上顆粒雜訊（沒看過的）"}; DUR = {"A": 9.6, "B": 9, "C": 9}; h = ""
for i in "ABC":
    r = m[i]; g = ""
    for q in r["rows"]:
        g += f'<i class="{"hit" if q["found"] is not None else "miss"}" style="left:{q["t"] / DUR[i] * 100:.1f}%"></i>'
    for e in r["extra"]: g += f'<i class="extra" style="left:{e["t"] / DUR[i] * 100:.1f}%"></i>'
    h += f'<p>{T[i]}<b>{r["found"]}／{r["total"]}</b></p><div class="tl">{g}</div>'
(O / "fig3.html").write_text('<div class="truth">' + h + '</div><p class="key"><span><i class="hit"></i>抓到</span><span><i class="miss"></i>漏掉或差太多</span><span><i class="extra"></i>多抓的</span></p>')
print({i: (m[i]["found"], m[i]["total"], m[i]["maxOffMs"], m[i]["scanMs"]) for i in "ABC"})
