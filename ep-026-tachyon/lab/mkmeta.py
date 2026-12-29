#!/usr/bin/env python3
"""meta.json 與 research/prototype.md（保留 oss.py palette 寫入的 palette）。"""
import json
from pathlib import Path
L = Path(__file__).parent; F = L.parent / 'meta.json'; old = json.loads(F.read_text())
G = 'https://github.com/'; D = '2026-12-29'
ev = [
 ('issue', G+'komoot/photon/issues/893', '2025-05-15', 'Mixed structured and unstructured queries', '用 Photon 批次把資料庫的地址補上座標，常配到完全不同的城市；想用城市、國家欄位限制範圍'),
 ('issue', G+'komoot/photon/issues/859', '2025-01-09', 'Feature: Batch Requests', '希望一次送很多筆查詢，不要一筆一筆問；這個許願隔天就結案'),
 ('issue', G+'Limes-Labs/limes-axis/issues/653', '2026-09-14', 'Geocoding: provider-neutral … offline adapters', '開發團隊的規格：地址不能悄悄送到外面；有多個候選時交給人看，不能默默變成精確座標'),
 ('issue', G+'sydevs/SahajCloud/issues/828', '2026-09-21', 'bulk-import events into a region from CSV', '活動管理員要一次匯入幾百場活動的 CSV，實體活動用地址＋城市＋國家查座標，線上活動只用城市＋國家；查不到的列為錯誤，先看過再送出'),
 ('issue', G+'LibrePhotos/librephotos/issues/2302', '2026-10-11', "Offline reverse geocoding with ExifTool's Geolocation database", '公共服務約 1.1 秒才能查一筆，一萬張照片要等三小時以上，而且每個位置都送給第三方；想改成離線的 GeoNames 資料'),
 ('issue', G+'marselnenaj/tachyon/issues/60', '2026-12-16', 'FR: very low matching rate', 'Tachyon 的使用者拿 1,000 個法國地址批次測，721 個沒對到門牌；大量查詢的人在意的是命中率'),
 ('competitor', G+'sanand0/geocode-excel', '2024-12-25', 'geocode-excel（README）', '用 Excel 巨集每格查一次，教學範例就是「城市＋國家」清單；只能在 Windows 用，每格只回一組座標'),
 ('other', G+'openstreetmap/owg-website/blob/gh-pages/policies/nominatim.md', D, 'Nominatim Usage Policy', '免費公共服務每秒最多一次；小量、一次性的批次可以，禁止拿整份城鎮或郵遞區號清單去查，也請人不要送個人資料'),
]
E = [dict(id=f'E{i+1}', type=t, url=u, date=d, title=n, signal=s) for i, (t, u, d, n, s) in enumerate(ev)]
C = [
 dict(name='地名上圖', pitch='給手上只有一欄城市名、想放上地圖的人', evidence=['E1','E2','E3','E4','E6','E7','E8'], score=dict(need=5, feasible=5, wow=4), picked=True),
 dict(name='照片補地名', pitch='給整理相簿的人：丟照片，離線補上拍攝的城鎮', evidence=['E5','E8'], score=dict(need=4, feasible=3, wow=3), picked=False),
 dict(name='地址欄自動完成', pitch='給做表單的人：下載一個不連外的地名輸入框', evidence=['E3','E8'], score=dict(need=3, feasible=4, wow=2), picked=False),
]
why = '五個來源都是「一整份清單要座標」。卡住的不只是查詢，而是配錯了沒人說，還有清單不想外流。Tachyon 小到能放進瀏覽器，三件事可以一起解決。'
notdone = ['街道門牌', '直接讀 Excel 檔', '接上試算表', '記住上次怎麼選', '帳號', '雲端存檔']
m = {
 'no': 26, 'id': 'ep-026', 'slug': 'ep-026-tachyon', 'date': D,
 'title': '貼上一欄地名，拿回座標和地圖（Tachyon）',
 'oneliner': '把城市清單貼進網頁，Tachyon 在瀏覽器裡查出座標，錯字也認得；拿不準的會標出來讓你選，再下載 CSV 或地圖。',
 'domain': '地圖與地理空間', 'format': '單品', 'tier': '新星', 'lens': '好玩',
 'resources': [
  dict(name='marselnenaj/tachyon', url=G+'marselnenaj/tachyon', license='MIT', stars=f'469（{D}）', lang='Rust', role='main', title='Tachyon', what='把地名和地址換成座標的程式', commercial='程式可免費商用，地圖資料另計'),
  dict(name='GeoNames', url='https://www.geonames.org/', license='CC-BY-4.0', stars='—', lang='資料', role='support', title='GeoNames', what='全球地名與座標資料'),
 ],
 'demo': '地名上圖：貼上城市清單或 CSV，在瀏覽器裡查出座標，用燈號標出要確認的列，下載 CSV、GeoJSON 或地圖圖片。',
 'highlights': json.loads((L / 'out/facts.json').read_text())['highlights'], 'tags': ['地理編碼', '座標', '地圖', 'CSV', 'Rust', 'WebAssembly'],
 'ideas': [
  dict(title='試算表外掛', pitch='選一欄地名，旁邊長出座標欄和燈號。', effort='一個月', value='同類外掛有人裝；清單不外流可以當賣點'),
  dict(title='活動報名表清洗', pitch='報名的人亂填城市，匯出前自動統一成同一個寫法和座標。', effort='一個週末', value='賣給常辦活動的團隊，按場次收費'),
  dict(title='自家地點查詢引擎', pitch='把門市或倉庫名單建成索引，錯字也找得到，放在自己網站上。', effort='一個週末', value='省下每次查詢付費的地圖服務'),
 ],
 'sources': [G+'marselnenaj/tachyon', 'https://api.github.com/search/repositories?q=repo:marselnenaj/tachyon', 'https://www.geonames.org/', 'https://huggingface.co/datasets/yuiseki/geonames', G+'jpatokal/openflights/blob/master/data/airports.dat', G+'openstreetmap/owg-website/blob/gh-pages/policies/nominatim.md', G+'komoot/photon/issues/893', G+'komoot/photon/issues/859', G+'marselnenaj/tachyon/issues/60', G+'topojson/world-atlas', 'https://slidehelper.com'],
 'poolAdd': [
  dict(name='claymation', url=G+'fournarin/claymation', domain='前端・設計・UI・字體・圖示', why='用 three.js 做黏土定格動畫（MIT，828★，2026-12-11 建立，12/28 上 HN 首頁）'),
  dict(name='homelab-diagram', url=G+'Goblinmine/homelab-diagram', domain='自架服務 self-hosted', why='瀏覽器裡畫家用機房網路圖，懂交換器埠和 VLAN（MIT，4k★，2026-11 建立）'),
 ],
 'wish': None, 'nextHint': '第 027 集：從自架服務或開發者工具挑一個近期誕生的專案',
 'palette': old.get('palette'),
 'layout': dict(kind='product', why='最強的是貼上清單就變成地圖，原型佔第一屏，文章只補為什麼要有燈號'),
 'novelty': dict(kind='new-project', date='2026-12-09', evidence='https://api.github.com/search/repositories?q=repo:marselnenaj/tachyon', why='12 月 9 日公開，三週內發了 53 個版本標籤', version='0.2.20'),
 'prototype': dict(name='地名上圖', pitch=C[0]['pitch'], who='要把客戶、門市、活動清單放上地圖的人', job='把一欄城市名換成可以信的座標', flow=['輸入：貼上清單、貼整張表格或開 CSV', '結果：地圖、座標、每列的燈號；拿不準的自己選', '帶走：CSV、GeoJSON、座標兩欄、地圖圖片'], output=['download', 'copy'], notDone=notdone, gaps=['門牌等級的資料', '直接接上試算表', '記住上次怎麼選'], why=why, evidence=E, candidates=C),
}
F.write_text(json.dumps(m, ensure_ascii=False, indent=1) + '\n')
R = ['# 原型調查：地名上圖', '', f'調查日期：{D}。E1–E6 用 GitHub API 讀了 issue 原文，E7、E8 讀了 GitHub 上的檔案。', '商業服務的官網（Geocodio、csv2geo、G2、OSMF 官網）在這個環境連不到，所以沒有把它們當證據；搜尋摘要裡看到的價格也沒有寫進頁面。', '', '## 來源', '']
R += [f"- **{e['id']}**（{e['type']}，{e['date']}）[{e['title']}]({e['url']})：{e['signal']}" for e in E]
R += ['', '## 需求', '', '1. **一整份清單要一次換成座標**（E1、E2、E4、E6、E7）：免費公共服務只容許小量、一次性的批次（E8），自己架又要會管伺服器。', '2. **配錯了要說**（E1、E3、E4）：同名城市、打錯字、欄位混在一起，都會得到看起來很正常的錯座標。', '3. **清單不想交給別人**（E3、E5、E8）：客戶、活動、照片的位置都算敏感資料。', '', '提醒：E3、E4、E5 是開發團隊自己的規格或提案，不是一般使用者的許願；「貼上清單」的網頁做法是我們從 E4、E7 推出來的，沒有人直接這樣要求。', '', '## 三個構想', '', '| 構想 | 給誰做什麼 | 依據 | 需求 | 做得出來 | 好玩 |', '|---|---|---|---|---|---|']
R += [f"| {'**'+c['name']+'**（選這個）' if c['picked'] else c['name']} | {c['pitch']} | {'、'.join(c['evidence'])} | {c['score']['need']} | {c['score']['feasible']} | {c['score']['wow']} |" for c in C]
R += ['', '## 為什麼選它', '', why, '', '## 原型不做', ''] + [f'- {x}' for x in notdone] + ['']
(L / 'research').mkdir(exist_ok=True); (L / 'research/prototype.md').write_text('\n'.join(R)); print('meta ok')
