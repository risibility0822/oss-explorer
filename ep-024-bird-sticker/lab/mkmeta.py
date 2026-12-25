"""寫 meta.json（保留 oss.py palette 寫入的 palette）。"""
import json
from pathlib import Path
P = Path(__file__).resolve().parent.parent / "meta.json"; m = json.loads(P.read_text()); G = "https://github.com/"; R = G + "alchaincyf/huashu-bird-sticker"
E = lambda i, t, u, d, ti, s: {"id": i, "type": t, "url": u, "date": d, "title": ti, "signal": s}
D = "2026-12-25"
m.update({"title": "貼上鳥單，印出一張張剪得下來的鳥貼紙（huashu-bird-sticker）", "oneliner": "貼上看過的鳥，瀏覽器從開源貼紙庫找圖（收錄 948 種）、描好切線、排滿 A4，下載就能印、能剪。",
 "domain": "開放資料集", "format": "組合技", "tier": "新星", "lens": "商業潛力",
 "resources": [
  {"name": "alchaincyf/huashu-bird-sticker", "url": R, "license": "CC BY 4.0（貼紙）／MIT（資料）", "stars": "873（2026-12-25）", "lang": "資料集", "role": "main", "title": "huashu-bird-sticker", "what": "全球 1.1 萬種鳥的 AI 貼紙與鳥名資料", "commercial": "可商用，要署名；參考照有爭議"},
  {"name": "d3/d3-contour", "url": G + "d3/d3-contour", "license": "ISC", "stars": "525（2026-12-25）", "lang": "JavaScript", "role": "support", "title": "d3-contour", "what": "描出貼紙的切線"},
  {"name": "Hopding/pdf-lib", "url": G + "Hopding/pdf-lib", "license": "MIT", "stars": "8.7k（2026-12-25）", "lang": "TypeScript", "role": "support", "title": "pdf-lib", "what": "在瀏覽器裡做出 PDF"}],
 "demo": "鳥單貼紙機：貼上鳥單、eBird 的 CSV 或自己的圖，自動描切線、照外形排滿紙，下載 PDF 或切割機檔。",
 "highlights": ["照外形排，一張 A4 平均放 31 張 4 公分貼紙；用長方形框排是 24 張，總頁數省 8%", "貼紙本身都可商用，但 11,011 種裡只有 58% 的參考照片全部公開授權", "948 種鳥的切線都是一條封閉的線，貼紙之間最近 1.6 公釐"],
 "tags": ["鳥", "貼紙", "開放資料", "PDF", "切割機", "授權"],
 "ideas": [{"title": "國家公園限定貼紙", "pitch": "每個園區一張「這裡看得到的鳥」，賣給遊客中心和民宿。", "effort": "一個週末", "value": "按張賣；換名單就是新商品，鳥圖先請當地鳥會看過"}, {"title": "賣家的貼紙拼版服務", "pitch": "手作賣家丟進自己的圖，拿到省紙、附切線的印刷檔。", "effort": "一個月", "value": "月費；TraceDraw 免費做到大半，要贏在不用學軟體"}, {"title": "賞鳥活動集點本", "pitch": "帶團老師貼上路線鳥單，印集點本和貼紙，看到一種貼一張。", "effort": "一個週末", "value": "按場次賣給活動公司和學校"}],
 "sources": [R, "https://api.github.com/search/repositories?q=repo:alchaincyf/huashu-bird-sticker", R + "/issues/21", R + "/issues/24", R + "/issues/18", G + "tracedraw/tracedraw/issues/5850", G + "tracedraw/tracedraw/issues/4460", G + "AdaFPC/inkcutter/issues/35", G + "TimmDay/tim-birds/issues/6", G + "Sajmani/birdsync/blob/main/ebird/ebird.go", "https://everybird.yusuftaleb.com/", "https://mybirdwall.com/life-list-poster", "https://help.cricut.com/hc/en-us/articles/360009387274", "https://slidehelper.com"],
 "poolAdd": [{"name": "marselnenaj/tachyon", "url": G + "marselnenaj/tachyon", "domain": "地圖與地理空間", "why": "單一 Rust 執行檔的全球地址查詢（MIT，458★，2026-12-09 建立）"}, {"name": "boraiks/circuitplan.com", "url": G + "boraiks/circuitplan.com", "domain": "硬體・IoT・嵌入式・機器人", "why": "拍下電路圖，一步步教你插麵包板（AGPL-3.0，404★，2026-12-02 建立）"}, {"name": "PopaSpinka/PopkaStudio", "url": G + "PopaSpinka/PopkaStudio", "domain": "硬體・IoT・嵌入式・機器人", "why": "在瀏覽器設計 ESP32 手錶畫面，一鍵送到真錶（MIT，399★，2026-11-05 建立）"}],
 "wish": None, "nextHint": "第 025 集：從地圖或硬體領域挑一個近期誕生的專案，做成能帶走結果的原型",
 "layout": {"kind": "product", "why": "最強的是一整張排滿鳥的紙，原型佔第一屏，圖都是原型真的算出來的"},
 "novelty": {"kind": "new-project", "date": "2026-10-30", "evidence": "https://api.github.com/search/repositories?q=repo:alchaincyf/huashu-bird-sticker", "why": "不到兩個月前公開，全球每一種鳥都有一張貼紙，也引發 AI 圖與授權的爭論", "version": "資料 2.3.17"},
 "prototype": {"name": "鳥單貼紙機", "pitch": "給想把看過的鳥做成貼紙的人：貼上鳥單，下載能印能剪的 PDF", "who": "有賞鳥紀錄的人，以及要做貼紙的小賣家", "job": "把一份名單變成印得出來、剪得下來的貼紙頁",
  "flow": ["輸入：鳥單、eBird 的 CSV，或自己的透明背景圖", "結果：附切線、照外形排好的紙，沒印出來的鳥會說原因", "帶走：PDF，或切割機用的 PNG＋SVG"], "output": ["download"], "notDone": ["切割機的對位標記", "旋轉貼紙來省紙", "CMYK 色彩轉換", "線上下單", "帳號"], "gaps": ["切割機要用的對位標記", "旋轉貼紙省紙", "印刷廠的色彩轉換"],
  "why": "拼圖和海報已經有人做；切線和省紙排版有 TraceDraw，但要會用軟體、自己找圖。沒查到能從一份鳥單直接做到貼紙頁的工具。",
  "evidence": [E("E1", "issue", R + "/issues/24", "2026-11-29", "Are the bird stickers intended to face the same direction?", "有人正拿這些貼紙拼鳥海報，在意排在一起好不好看"),
   E("E2", "issue", R + "/issues/21", "2026-11-26", "Everybird 作者的合作提案", "用這套貼紙的拼圖網站，不到三週有約 13.5 萬次造訪、做出 2.1 萬張拼圖"),
   E("E3", "issue", G + "tracedraw/tracedraw/issues/5850", "2026-12-11", "Advanced Sticker Production and Print Workflow", "想要自動白邊、切線、省料排版；回覆說 TraceDraw 都已經有，12-14 結案。需求是真的，但會用軟體的人已有解"),
   E("E4", "issue", G + "tracedraw/tracedraw/issues/4460", "2026-11-26", "Smart Automatic Nesting", "想要把不規則形狀自動排緊；回覆說 Shape Nesting 已存在"),
   E("E5", "issue", G + "AdaFPC/inkcutter/issues/35", "2026-12-03", "Sticker sheet generator", "切割機使用者想不靠官方軟體，做出有白邊、排好版的貼紙頁"),
   E("E6", "issue", G + "TimmDay/tim-birds/issues/6", "2026-11-09", "Export eBird data into inbox/", "賞鳥的人手上有 eBird 匯出的 CSV，可以直接當輸入"),
   E("E7", "issue", R + "/issues/18", "2026-11-25", "希望花叔能够回应两点争议", "使用者在意圖的正確性和照片授權，工具要說清楚哪些圖有疑慮"),
   E("E8", "competitor", "https://everybird.yusuftaleb.com/", D, "Everybird（搜尋摘要）", "同一套貼紙做成拼圖和 A4 到 A1 海報，匯入 eBird；沒查到切線"),
   E("E9", "competitor", "https://mybirdwall.com/life-list-poster", D, "My Bird Wall（搜尋摘要）", "訂做個人鳥單海報賣 39 到 199 美元，代表有人願意付錢"),
   E("E10", "other", "https://help.cricut.com/hc/en-us/articles/360009387274", D, "Cricut Print Then Cut 說明（搜尋摘要）", "現有做法：先印再切，紙張大小要設對，不然切不準"),
   E("E11", "search", "https://www.etsy.com/listing/1540150479", D, "Etsy 鳥貼紙（搜尋摘要）", "現成的鳥貼紙組賣幾美元到 28 美元，沒查到能照個人鳥單訂做的")],
  "candidates": [{"name": "鳥單貼紙機", "pitch": "給有鳥單的人：貼上名單，拿到能印能剪的貼紙頁", "evidence": ["E1", "E2", "E3", "E4", "E5", "E6"], "score": {"need": 4, "feasible": 5, "wow": 5}, "picked": True},
   {"name": "真實比例的鳥牆", "pitch": "給老師和家長：所有鳥照真實大小比例排在一起", "evidence": ["E2", "E8"], "score": {"need": 2, "feasible": 4, "wow": 4}, "picked": False},
   {"name": "參考照片授權查詢器", "pitch": "給想賣鳥商品的人：查每張貼紙參考了誰的照片", "evidence": ["E7", "E9"], "score": {"need": 3, "feasible": 5, "wow": 2}, "picked": False}]}})
P.write_text(json.dumps(m, ensure_ascii=False, indent=1) + "\n")
r = m["prototype"]; L = ["# 原型調查：鳥單貼紙機", "", f"調查日期：{D}。E1–E7 用 GitHub API 讀了原文；E8–E11 的網站在這個環境連不到，只讀了搜尋結果的摘要。", "", "## 來源", ""]
L += [f'- **{e["id"]}**（{e["type"]}，{e["date"]}）[{e["title"]}]({e["url"]})：{e["signal"]}' for e in r["evidence"]]
L += ["", "## 需求", "", "1. **把自己的鳥單變成看得到、摸得到的東西**（E1、E2、E6、E8、E9）：現在有拼圖和海報，沒查到能剪下來的。", "2. **做貼紙時不想手動描切線、手動排版**（E3、E4、E5、E10、E11）：白邊、切線、省紙三件事常常一起被提到。會用繪圖軟體的人已經有 TraceDraw（免費、開源，E3、E4 的回覆都這樣說）；缺的是不用學軟體、從名單直接做到貼紙的路。", "3. **想知道這些 AI 圖能不能放心用**（E7）：正確性和參考照片授權都有人質疑。", "", "提醒：E3、E4 出自同一套繪圖軟體的 issue，而且回覆說功能已經有了；E5 是作者自己的開發計畫，都不是賞鳥的人。「賞鳥的人想要貼紙」是由 E1、E2、E9 推測的，沒有找到有人直接這樣要求。", "", "## 三個構想", "", "| 構想 | 給誰做什麼 | 依據 | 需求 | 做得出來 | 好玩 |", "|---|---|---|---|---|---|"]
L += [f'| {"**" + c["name"] + "**（選這個）" if c["picked"] else c["name"]} | {c["pitch"]} | {"、".join(c["evidence"])} | {c["score"]["need"]} | {c["score"]["feasible"]} | {c["score"]["wow"]} |' for c in r["candidates"]]
L += ["", "## 為什麼選它", "", r["why"], "", "## 原型不做", "", *[f"- {x}" for x in r["notDone"]], ""]
(P.parent / "lab/research/prototype.md").write_text("\n".join(L))
