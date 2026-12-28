"""產生 meta.json 與 lab/research/prototype.md（保留 oss.py palette 寫的 palette）。用法：python3 lab/mkmeta.py"""
import json
from pathlib import Path
H = Path(__file__).resolve().parent.parent; old = json.loads((H / "meta.json").read_text()); D = "2026-12-28"; G = "https://github.com/"
E = [
 ("issue", G + "cardonabits/haxo-hw/issues/3", "2021-09-02", "Design an enclosure", "電子薩克斯風作者的板子沒有外殼。志工手工建模，KiCad 匯出的 3D 檔只有部分零件，近三年後才有人印出一版確認開口和尺寸"),
 ("issue", G + "xmejkal/spark/issues/1911", "2026-11-27", "spark cannot make a 3D case for a board", "做電路板工具的團隊寫：現在只能手畫外殼或買盒子，想要從板子直接產生；候選的 YAPP_Box、TurboCase 都要另裝 OpenSCAD"),
 ("issue", G + "hew3d/hew/issues/36", "2026-10-04", "UX Collapses when exact measurements are required", "使用者拿尺量一塊 RP2350-Zero 小板，想做有幾個開口的簡單外殼，在 3D 軟體裡卡在尺寸和 LED 開孔位置"),
 ("issue", G + "tscircuit/tscircuit/issues/5262", "2026-09-30", "Cutout aperture alignment", "外殼的旋鈕、USB-C、開關開口跟零件對不上；而且電路檢查全過，也不代表裝得進去"),
 ("issue", G + "mrWheel/YAPP_Box/issues/118", "2025-01-19", "Fit adjustment for Lid/Base", "上下蓋太緊，每次都要銼或磨，希望間隙可以調"),
 ("issue", G + "mrWheel/YAPP_Box/issues/13", "2023-01-16", "Advice about STP exporting/KiCad?", "用 KiCad 的人想把盒子和板子放在一起核對，卡在檔案格式互轉"),
 ("competitor", G + "mrWheel/YAPP_Box", D, "YAPP_Box（README）", "544 顆星的外殼產生器；板子長寬、每根柱子、每個開口都要自己打數字"),
 ("competitor", "https://pypi.org/project/turbocase/", D, "TurboCase 1.8.0（實際安裝執行）", "讀 KiCad 檔產生 OpenSCAD 範本；要裝 Python，接頭開口要先在板子檔補高度欄位"),
 ("competitor", G + "easyeda/eext-pcb-enclosure-generator", D, "嘉立創 EDA 外殼擴充（README）", "上個月才出的同類工具：要用嘉立創 EDA；AI 模式要自備模型金鑰，也有本機參數模式"),
 ("search", "https://www.fiverr.com/hsayedhaikel/design-enclosure-or-casing-for-your-pcb-and-product", D, "Fiverr 外殼設計（搜尋摘要）", "很多人接案替電路板畫外殼，代表有人願意花錢解決（沒查到可靠的價格）"),
]
ev = [{"id": f"E{i}", "type": t, "url": u, "date": d, "title": n, "signal": s} for i, (t, u, d, n, s) in enumerate(E, 1)]
C = [("板子外殼機", "給自己畫電路板的人：放板子檔，下載能列印的外殼", ["E1", "E2", "E3", "E4", "E5", "E6", "E7", "E8", "E9", "E10"], (5, 4, 5), True),
     ("外殼對位檢查器", "給已經有外殼的人：疊上板子，看開口有沒有對準", ["E1", "E4", "E6"], (3, 3, 3), False),
     ("板子量尺卡", "給要手畫外殼的人：印一張標好孔位和接頭尺寸的紙", ["E3", "E7"], (3, 5, 2), False)]
why = "每個來源卡的都是同一段：板子檔裡明明有孔位和接頭位置，還要自己量、自己畫。YAPP_Box 要手打數字，TurboCase 要裝軟體。沒查到放檔案就能直接下載、免安裝的網頁工具。"
proto = {"name": "板子外殼機", "pitch": C[0][1], "who": "用 KiCad 畫電路板的玩家、學生和小團隊", "job": "替剛畫好的板子做一個裝得進去、插得到線的外殼",
 "flow": ["輸入：自己的 .kicad_pcb", "結果：上蓋、底座、開口、螺絲柱，並檢查零件有沒有卡到", "帶走：3MF、STEP、STL 或外殼程式碼"], "output": ["download"],
 "notDone": ["卡扣上蓋", "背面的接頭", "文字刻印", "帳號", "雲端存檔"], "gaps": ["零件高度要查 3D 模型，不能靠估", "卡扣上蓋，不用螺絲", "真的印出來試裝"], "why": why, "evidence": ev,
 "candidates": [{"name": n, "pitch": p, "evidence": e, "score": dict(zip(("need", "feasible", "wow"), s)), "picked": k} for n, p, e, s, k in C]}
m = {"no": 25, "id": "ep-025", "slug": "ep-025-kelvin", "date": D, "title": "畫好電路板，丟進來就有能印的外殼（Kelvin）",
 "oneliner": "把 KiCad 的板子檔丟進網頁，Kelvin 讀出孔位和接頭，Sculta 做出開好口的外殼，下載就能 3D 列印。", "domain": "硬體・IoT・嵌入式・機器人", "format": "單品", "tier": "新星", "lens": "厲害",
 "resources": [
  {"name": "hridaya423/kelvin", "url": G + "hridaya423/kelvin", "license": "GPL-3.0", "stars": f"1.2k（{D}）", "lang": "Rust", "role": "main", "title": "Kelvin", "what": "用 Rust 重寫的電路板設計軟體", "commercial": "可商用；改了再散布要公開原始碼"},
  {"name": "wrong-nebula/sculta", "url": G + "wrong-nebula/sculta", "license": "GPL-3.0", "stars": f"40.4k（{D}）", "lang": "Rust", "role": "support", "title": "Sculta", "what": "做外殼的 3D 引擎，第 010 集的 Forma 改名"},
  {"name": "mrdoob/three.js", "url": G + "mrdoob/three.js", "license": "MIT", "stars": "123k（2026-12-28）", "lang": "JavaScript", "role": "support", "title": "three.js", "what": "在網頁上轉動外殼"}],
 "demo": "板子外殼機：放 KiCad 板子檔，自動開接頭口、立螺絲柱，檢查零件有沒有卡到，下載 3MF 直接列印。",
 "highlights": ["{{H1}}", "{{H2}}", "{{H3}}"], "tags": ["電路板", "KiCad", "3D 列印", "外殼", "Rust", "WebAssembly"],
 "ideas": [
  {"title": "開源硬體順便附外殼", "pitch": "專案每次改板，自動重做外殼檔，放在下載頁。", "effort": "一個週末", "value": "開源硬體常常缺外殼，可以接贊助"},
  {"title": "外殼印好寄來", "pitch": "下載鈕旁邊多一顆「印好寄給我」，接代印廠。", "effort": "一個月", "value": "每單抽成；要先解決零件高度和試裝"},
  {"title": "畫板子時就看到外殼", "pitch": "KiCad 外掛：移動接頭，旁邊的外殼跟著變。", "effort": "一個月", "value": "賣給常改板的小團隊，少一次打樣就回本"}],
 "sources": [G + "hridaya423/kelvin", "https://api.github.com/search/repositories?q=repo:hridaya423/kelvin", G + "hridaya423/kelvin/blob/main/NOTICE", G + "wrong-nebula/sculta"] + [e["url"] for e in ev] + [G + "bobdrzyzgula/USB-C-Switch-Board", G + "ciborg971/ProtoBoard", G + "Ans1S/esp32-c3-iot-sensor-board", "https://slidehelper.com"],
 "poolAdd": [
  {"name": "Bndrwe/bob", "url": G + "Bndrwe/bob", "domain": "多媒體", "why": "1.2 MB 的 3D 建模與寫實算圖引擎（MIT，4.4k★，2026-12-18 建立）"},
  {"name": "jonathanmuller/NoModem", "url": G + "jonathanmuller/NoModem", "domain": "硬體・IoT・嵌入式・機器人", "why": "5 美元的 ESP32-S3 直接連 4G（AGPL-3.0，12k★，2026-12-17 建立）；要想出不用硬體的原型"},
  {"name": "anomalyco/blood", "url": G + "anomalyco/blood", "domain": "開發者工具", "why": "主打很快的新程式語言（MIT，16k★，2026-12-12 建立）"}],
 "wish": None, "nextHint": "第 026 集：從開發者工具或自架服務挑一個近期誕生的專案",
 "palette": old["palette"], "layout": {"kind": "product", "why": "最強的是那顆可以掀開的外殼，原型佔第一屏，文章只補背景和量測"},
 "novelty": {"kind": "new-project", "date": "2026-12-03", "evidence": "https://api.github.com/search/repositories?q=repo:hridaya423/kelvin", "why": "12 月 3 日公開，把 KiCad 10 的核心整套改寫成 Rust", "version": "0.2.6"},
 "trend": {"kind": "dev", "topic": "wrong-nebula/sculta", "source": "GitHub 近 30 天新專案", "url": G + "wrong-nebula/sculta", "date": D, "traffic": "40,349 顆星，雷達第 2 名", "why": "雷達第二名的 3D 引擎 Sculta，在這集負責把電路板變成外殼"},
 "prototype": proto}
res = H / "lab/out/facts.json"
if res.exists(): t = json.dumps(m, ensure_ascii=False); [t := t.replace("{{" + k + "}}", str(v)) for k, v in json.loads(res.read_text()).items()]; m = json.loads(t)
(H / "meta.json").write_text(json.dumps(m, ensure_ascii=False, indent=1) + "\n")
R = f"""# 原型調查：板子外殼機

調查日期：{D}。E1、E6、E7、E9 讀了網頁，E2–E5 用 GitHub API 讀了原文，E8 實際裝起來跑，E10 只看搜尋摘要。KiCad 論壇、Hackaday、Codeberg、Fiverr 在這個環境連不到。

## 來源

""" + "\n".join(f"- **{e['id']}**（{e['type']}，{e['date']}）[{e['title']}]({e['url']})：{e['signal']}" for e in ev) + f"""

## 需求

1. **板子畫好了，不想再重畫一次外殼**（E1、E2、E6、E10）：孔位、接頭位置都在板子檔裡，現在卻要匯出、轉檔、再建模，或花錢請人畫。
2. **不想用尺量、手打數字**（E3、E7、E8、E9）：現有產生器要輸入每個開口，或要裝軟體、在板子檔補資料。
3. **印之前就想知道裝不裝得進去**（E1、E4、E5）：開口對不上、上下蓋太緊，都是印完才發現。

提醒：E2 是開發團隊的內部規劃，E4 是另一套電路工具自己的回報，不是一般玩家的許願。沒有人直接要求「網頁版、免安裝」，這是我們從 E2、E8 的安裝門檻推測的。

## 三個構想

| 構想 | 給誰做什麼 | 依據 | 需求 | 做得出來 | 好玩 |
|---|---|---|---|---|---|
""" + "\n".join(f"| {'**' + n + '**（選這個）' if k else n} | {p} | {'、'.join(e)} | {s[0]} | {s[1]} | {s[2]} |" for n, p, e, s, k in C) + f"""

## 為什麼選它

{why}

## 原型不做

""" + "\n".join("- " + x for x in proto["notDone"]) + "\n"
(H / "lab/research/prototype.md").write_text(R)
