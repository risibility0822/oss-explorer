#!/usr/bin/env python3
"""meta.json 與 research/prototype.md（保留 oss.py palette 寫入的 palette）。"""
import json
from pathlib import Path
L = Path(__file__).parent; F = L.parent / 'meta.json'; old = json.loads(F.read_text())
G = 'https://github.com/'; D = '2026-12-30'
ev = [
 ('issue', G+'unidoc/isms/issues/566', '2026-12-01', 'Render Mermaid diagrams in PDF/DOCX export instead of printing their source', '匯出 Word 時組織圖變成原始碼，稽核員和主管看不懂；希望畫成簡單清楚的圖，畫不出來要說明。已於 12-17 做好結案'),
 ('issue', G+'unidoc/isms/issues/587', '2026-12-16', 'Very wide Mermaid diagrams print too small to read', '36 格的組織圖縮進頁寬後字看不清；提議橫放一頁、旋轉或改排法。專案協作者提的，仍開著'),
 ('issue', G+'obsidianmd/pele/issues/169', '2026-12-05', 'Add copy and download image option', 'Pele 使用者：AI 產生 Mermaid，貼進試玩頁，截圖或複製 SVG，再到別的網站轉 PNG，才能放進文件和簡報'),
 ('issue', G+'jupyter-book/mystmd/issues/2006', '2025-05-07', 'Support export mermaid diagrams to docx as images', '寫作工具的使用者要 Word 裡的 Mermaid 變成圖片，仍開著'),
 ('issue', G+'quarto-dev/quarto-cli/issues/13842', '2026-01-05', 'Chromium crashes when rendering Mermaid diagram to PDF/DOCX', '現有做法靠一個隱藏的瀏覽器畫圖，轉 Word 或 PDF 時會當掉，網頁卻正常。已結案'),
 ('issue', G+'pandoc-ext/diagram/issues/27', '2024-08-13', 'Mermaid diagrams mangled in docx/odt', '用 Pandoc 的畫圖外掛轉 Word，圖是壞的。已結案'),
 ('issue', G+'mermaid-js/mermaid-cli/issues/202', '2021-12-08', 'Top and bottom white margin issue in a generated png', '用 Pandoc 加外掛產生 Word，循序圖上下多出一大塊白邊。已結案'),
 ('competitor', G+'raghur/mermaid-filter/issues/12', '2017-05-30', 'mermaid-filter：Image quality enhance', '最常見的現有做法是 Pandoc 加 mermaid-filter；使用者嫌圖不清楚、大小不成比例，仍開著'),
 ('competitor', 'https://cdn.jsdelivr.net/gh/knsv/mermaid@11.0.0/docs/ecosystem/mermaid-chart.md', D, 'Mermaid Chart（Mermaid 11.0.0 官方文件）', 'Mermaid 團隊的付費服務有 Word 外掛，免費版五張圖，不限張數要付費；文件較舊，現價沒查到'),
 ('competitor', G+'zhao-kun/markdocx', D, 'marktodocx（README）', 'Markdown 轉 Word，Mermaid 會變成 PNG，要裝外掛；README 自己寫很大的圖還是可能被縮小'),
 ('search', 'https://github.com/search?q=mermaid+docx+in%3Atitle+is%3Aissue+created%3A%3E2026-01-01&type=issues', D, 'GitHub issue 搜尋：標題同時有 mermaid 和 docx，2026 年', '今年 25 筆，分散在 19 個不同專案（含少數不相關的），多半是在要「匯出 Word 時把圖畫出來」'),
]
E = [dict(id=f'E{i+1}', type=t, url=u, date=d, title=n, signal=s) for i, (t, u, d, n, s) in enumerate(ev)]
C = [
 dict(name='帶圖交件', pitch='給要交 Word 的人：貼上 AI 寫的 Markdown，流程圖變成真的圖', evidence=['E1','E2','E3','E4','E5','E6','E8','E9','E10','E11'], score=dict(need=5, feasible=5, wow=4), picked=True),
 dict(name='Mermaid 變圖片', pitch='給寫文章和簡報的人：貼一張圖的原始碼，存成 PNG', evidence=['E3','E7'], score=dict(need=4, feasible=5, wow=2), picked=False),
 dict(name='圖的健檢', pitch='給管文件的人：掃整個資料夾，列出畫不出來和太小的圖', evidence=['E1','E2'], score=dict(need=3, feasible=4, wow=3), picked=False),
]
why = '多數來源卡在同一件事：文件要交 Word，圖卻變成原始碼、壞掉或太小。Pele 能照紙的寬度重排，weavon 能在瀏覽器裡做 Word 檔，接起來就能一次解決。'
notdone = ['在 Word 裡直接改圖', '上傳文件引用的照片', '接上 Google 文件', '帳號', '雲端存檔']
gaps = ['在 Word 裡直接更新圖', '把文件引用的照片一起放進去', '一次轉一整個資料夾']
S = json.loads((L / 'out/bench-summary.json').read_text())
m = {
 'no': 27, 'id': 'ep-027', 'slug': 'ep-027-pele-word', 'date': D,
 'title': 'AI 寫的流程圖，直接畫進 Word（Pele）',
 'oneliner': '貼上 AI 寫的 Markdown，Pele 在瀏覽器裡把流程圖畫好，weavon 做成 Word 檔；圖印出來太小會自動換排法，常見語法錯按一下就修。',
 'domain': '開發者工具', 'format': '組合技', 'tier': '新星', 'lens': '商業潛力',
 'resources': [
  dict(name='obsidianmd/pele', url=G+'obsidianmd/pele', license='MIT', stars=f'5.2k（{D}）', lang='TypeScript', role='main', title='Pele', what='把 Mermaid（用文字寫的圖）畫成圖的套件', commercial='可免費商用'),
  dict(name='weavon/weavon', url=G+'weavon/weavon', license='MIT OR Apache-2.0', stars=f'1.4k（{D}）', lang='Rust', role='support', title='weavon', what='把 Markdown 做成 Word 檔'),
 ],
 'demo': '帶圖交件：貼上 Markdown，在瀏覽器裡把 Mermaid 圖畫好、量印出來的字多大、修常見語法錯，下載 Word 檔或圖片。',
 'highlights': [f"{S['both']} 個官方範例放進 A4，字小於 7 pt 的從 {S['small7']['m']} 張減到 {S['fit7']} 張", f"Mermaid 畫得出來的 {S['mermaid']} 個官方範例，Pele 每一個都畫得出來", '兩個工具直接接起來，流程圖在 Word 檔裡會變成一片黑塊'],
 'tags': ['Mermaid', 'Markdown', 'Word', '流程圖', '文件', 'WebAssembly'],
 'ideas': [
  dict(title='公司文件出口', pitch='接在團隊的筆記系統後面，一鍵套公司範本匯出成 Word。', effort='一個月', value='賣給要過稽核的公司；Mermaid Chart 就靠超過五張圖要付費'),
  dict(title='聊天視窗外掛', pitch='在 AI 的回答旁邊放一顆「存成 Word」，圖和表格一起帶走。', effort='一個月', value='免費版限張數，付費版可以套公司範本'),
  dict(title='文件發布前檢查', pitch='每次更新文件就檢查圖畫不畫得出來、印出來字夠不夠大。', effort='一個週末', value='賣給維護大量技術文件的團隊'),
 ],
 'sources': [G+'obsidianmd/pele', G+'weavon/weavon', 'https://api.github.com/search/repositories?q=repo:obsidianmd/pele', G+'mermaid-js/mermaid', G+'unidoc/isms/issues/566', G+'unidoc/isms/issues/587', G+'obsidianmd/pele/issues/169', G+'raghur/mermaid-filter/issues/12', G+'quarto-dev/quarto-cli/issues/13842', G+'zhao-kun/markdocx', G+'Stuk/jszip', 'https://slidehelper.com'],
 'poolAdd': [
  dict(name='MailCraft', url=G+'UCSLabs/mailcraft', domain='生產力・知識管理・桌面 App', why='純 Rust 的信箱與行事曆程式，也能在瀏覽器跑（MIT/Apache，1.4k★，2026-10-12 建立）'),
  dict(name='wasmdroid', url=G+'Aditya1404Sal/wasmdroid', domain='好玩・怪奇・創意程式・藝術', why='在瀏覽器分頁裡開 Android（MIT，2.8k★，2026-12-06 建立）；先確認下載量'),
 ],
 'wish': None, 'nextHint': '第 028 集：熱門話題日，從開發者圈最近最紅的新專案挑一個',
 'palette': old.get('palette'),
 'layout': dict(kind='product', why='最強的是貼上就拿到有圖的 Word，原型佔第一屏，文章只補為什麼會變黑、變小'),
 'novelty': dict(kind='new-project', date='2026-10-05', evidence='https://api.github.com/search/repositories?q=repo:obsidianmd/pele', why='Obsidian 團隊 10 月 5 日建立的新專案，不到三個月 5 千顆星', version='1.13.0'),
 'prototype': dict(name='帶圖交件', pitch=C[0]['pitch'], who='用 AI 或 Markdown 寫文件、但要交 Word 給主管、客戶或稽核的人', job='把含有 Mermaid 圖的 Markdown 變成印得清楚的 Word 檔', flow=['輸入：貼上 Markdown 或開 .md 檔，可套公司範本', '結果：紙張預覽、每張圖印出來的字級、畫不出來的指出哪一行', '帶走：Word 檔、全部圖片、單張 PNG'], output=['download', 'copy'], notDone=notdone, gaps=gaps, why=why, evidence=E, candidates=C),
}
F.write_text(json.dumps(m, ensure_ascii=False, indent=1) + '\n')
R = ['# 原型調查：帶圖交件', '', f'調查日期：{D}。E1–E8 用 GitHub API 讀了 issue 原文，E9、E10 讀了官方文件和 README，E11 是同一天的 GitHub 搜尋結果。', '論壇和產品官網（Obsidian 論壇、OpenAI 社群、peerlist、dev.to、Mermaid Chart 價目頁）在這個環境連不到，只看到搜尋摘要，所以沒有當證據。', '', '## 來源', '']
R += [f"- **{e['id']}**（{e['type']}，{e['date']}）[{e['title']}]({e['url']})：{e['signal']}" for e in E]
R += ['', '## 需求', '', '1. **交出去的檔案裡要是圖，不是原始碼**（E1、E3、E4、E9、E11）。', '2. **圖在紙上要看得清楚**（E2、E7、E8、E10）：太寬、太糊、留白太多都有人反映。', '3. **不要為了畫圖裝一堆東西**（E5、E6、E8）：現有做法要一個隱藏的瀏覽器，常在轉 Word 時出錯。', '', '提醒：E2 是專案協作者自己提的；「用 AI 寫文件」的情境直接說出來的只有 E3，其他人沒有說文件是不是 AI 寫的。「幫我修」語法錯是我們自己加的，調查裡沒有人這樣要求。', '', '## 三個構想', '', '| 構想 | 給誰做什麼 | 依據 | 需求 | 做得出來 | 好玩 |', '|---|---|---|---|---|---|']
R += [f"| {'**'+c['name']+'**（選這個）' if c['picked'] else c['name']} | {c['pitch']} | {'、'.join(c['evidence'])} | {c['score']['need']} | {c['score']['feasible']} | {c['score']['wow']} |" for c in C]
R += ['', '## 為什麼選它', '', why, '', '## 原型不做', ''] + [f'- {x}' for x in notdone] + ['']
(L / 'research').mkdir(exist_ok=True); (L / 'research/prototype.md').write_text('\n'.join(R)); print('meta ok')
