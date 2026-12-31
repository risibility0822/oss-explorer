#!/usr/bin/env python3
"""meta.json 與 research/prototype.md（保留 oss.py palette 寫入的 palette）。"""
import json
from pathlib import Path
L = Path(__file__).parent; F = L.parent / 'meta.json'; old = json.loads(F.read_text())
G = 'https://github.com/'; D = '2026-12-31'; T = G + 'cihataykas/talktofit-3d-exercises'
ev = [
 ('issue', G+'wger-project/wger/issues/261', '2016-01-25', 'wger：More flexible PDFs', '開源健身程式的作者自己開的需求：課表 PDF 應該能連動作圖片和備註一起印，而不只有表格。2016-02 結案'),
 ('issue', G+'DuarteSantos8/openGym/issues/2266', '2026-12-23', 'openGym：Optional 3D view for exercises', '使用者說現有動作影片只有一個固定角度，想轉過去看手肘和腳的位置，也想放慢；點名要用 TalktoFit。仍開著'),
 ('issue', T+'/issues/22', '2026-12-28', 'Request: 11 exercises we use that are not in the library yet', '做教練與學員 app 的團隊，把整套影片換成這些 3D 動作，還缺 11 個；教練把課表連示範交給學員是真實用法'),
 ('issue', G+'kit-g/heart-of-yours/issues/913', '2026-12-24', 'A photo of a handwritten session becomes a workout', '有人用紙本記錄，或教練把課表寫在白板上，之後得重打一次；比對動作名稱時不確定的要標出來'),
 ('issue', G+'kit-g/heart-of-yours/issues/926', '2026-12-25', 'Handwritten session: text reading plus our own parser', '列出大家實際怎麼寫課表：Bench 3x8 60、Squat 5/5/4 @100、RDL 3×10 40kg；原型的解析照這些寫法做'),
 ('issue', G+'carlheinmostert/TrainMe/issues/585', '2026-05-29', 'Printable workout guide', '教練工具要印出來的動作圖被橫向拉扁，開發者自己回報。仍開著'),
 ('issue', T+'/issues/20', '2026-12-27', 'Thanks, and an idea to make the data much smaller', '自己做家用健身程式的人，嫌原始檔太大，把 159 個動作從 84 MB 壓到 3.3 MB；可見直接拿來用會卡在檔案大小'),
 ('issue', T+'/issues/12', '2026-12-26', 'Provenance and commercial use rights', '想商用的人追問動作和人體模型的來源；作者回覆自己做的、沒用參考影片，但沒有第三方查證'),
 ('competitor', 'https://workoutlabs.com/train/pricing/', D, 'WorkoutLabs Train 價目頁', '給教練排課、印圖文講義的付費服務。搜尋摘要寫每月 29 美元起；官網在這個環境打不開，金額沒有親自核對'),
 ('article', 'https://pmc.ncbi.nlm.nih.gov/articles/PMC5046969', D, '肩部運動教學的隨機試驗（搜尋摘要）', '用「錯誤示範加修正」的影片教動作，一週後的準確度和物理治療師當面教差不多（13.66 對 13.46，p=0.64）；只看到摘要'),
]
E = [dict(id=f'E{i+1}', type=t, url=u, date=d, title=n, signal=s) for i, (t, u, d, n, s) in enumerate(ev)]
C = [
 dict(name='動作小抄', pitch='給照課表練、但記不住姿勢的人：貼上課表，印出每個動作的樣子', evidence=['E1','E2','E3','E4','E5','E6','E9','E10'], score=dict(need=4, feasible=5, wow=5), picked=True),
 dict(name='教練的示範連結', pitch='給教練：挑一個動作和角度，傳一段會動的示範給學員', evidence=['E2','E3'], score=dict(need=4, feasible=4, wow=3), picked=False),
 dict(name='動作瘦身包', pitch='給做健身 app 的人：勾選動作，下載壓縮好的 3D 檔', evidence=['E7','E8'], score=dict(need=3, feasible=5, wow=2), picked=False),
]
why = '想把動作圖跟課表印在一起的需求，開源健身程式十年前就有人提；付費服務靠這個收月費。這個專案剛好同時有正確和錯誤示範，角度又能轉，一張紙就能講完。'
notdone = ['女生身體', '拍照讀手寫課表', '記錄重量', '帳號', '雲端存檔']
gaps = ['缺的動作補不進來（例如健腹輪）', '女生身體', '請教練或物理治療師逐一審過動作']
S = json.loads((L / 'out/measure-summary.json').read_text())
m = {
 'no': 28, 'id': 'ep-028', 'slug': 'ep-028-talktofit', 'date': D,
 'title': '貼上健身課表，印出每個動作的對錯示範（TalktoFit 3D Exercises）',
 'oneliner': '課表一行一個動作貼上來，684 個 3D 動作在瀏覽器裡擺姿勢拍照，排成一張能印、能存手機的小抄，連常見錯誤都畫給你看。',
 'domain': '科學・數學・生醫・氣候', 'format': '單品', 'tier': '新星', 'lens': '厲害',
 'resources': [dict(name='cihataykas/talktofit-3d-exercises', url=T, license='MIT', stars=f'1.7k（{D}）', lang='Python・TypeScript', role='main', title='TalktoFit 3D Exercises', what='684 個會動、可以轉的 3D 健身動作', commercial='可免費商用，但來源有人追問')],
 'demo': '動作小抄：貼上中文或英文課表，自動對到 684 個 3D 動作，拍出開始、動作中、錯誤和正確四張圖，可以轉角度、列印成 A4、下載會動的離線檔。',
 'highlights': ['常見的錯裡，聳肩最難看出來：95 個動作都有，中位數只差 6 公分', '1,758 個錯誤示範裡有 14% 差不到 10 公分，看圖也不容易分', '看得懂「RDL 3x8 80kg」；不確定時會說「我猜的」'],
 'tags': ['健身', '3D', '動作示範', 'three.js', '列印', '新年目標'],
 'ideas': [
  dict(title='教練的講義機', pitch='教練貼上課表、換上自己的標誌和備註，一鍵印給每位學員。', effort='一個月', value='WorkoutLabs 這類服務按月收費，可以做成一次買斷'),
  dict(title='健身房器材牌', pitch='每台器材貼一張 QR 碼，掃了就看這台能做的動作和最常見的錯。', effort='一個週末', value='賣給健身房，按據點收費'),
  dict(title='居家復健單', pitch='物理治療師挑動作、標次數，病人拿到有圖的紙和會動的檔案。', effort='長期', value='診所訂閱；動作要先由專業人員審過'),
 ],
 'sources': [T, T+'/blob/main/PROVENANCE.md', 'https://api.github.com/search/repositories?q=repo:cihataykas/talktofit-3d-exercises', T+'/issues/7', T+'/issues/12', T+'/issues/20', T+'/issues/22', T+'/issues/24', T+'/issues/45', G+'devteamdrew/gym3d', G+'wger-project/wger/issues/261', G+'DuarteSantos8/openGym/issues/2266', G+'kit-g/heart-of-yours/issues/926', 'https://workoutlabs.com/train/pricing/', 'https://pmc.ncbi.nlm.nih.gov/articles/PMC5046969', 'https://slidehelper.com'],
 'poolAdd': [
  dict(name='Humanoit', url=G+'azakhary/humanoit', domain='多媒體', why='瀏覽器裡捏臉、梳頭髮、做衣服的 3D 角色編輯器（程式 MIT，9k★，2026-12-15 建立）；角色素材授權另計'),
  dict(name='homelab-diagram', url=G+'Goblinmine/homelab-diagram', domain='自架服務 self-hosted', why='懂交換器連接埠和 VLAN 的家用機房圖編輯器（MIT，4k★，2026-11-07 建立）'),
  dict(name='Blood', url=G+'anomalyco/blood', domain='開發者工具', why='12 月 12 日建立、2.8 萬星的新程式語言（MIT）；要先想出原型的使用者'),
 ],
 'wish': None, 'nextHint': '第 029 集：新年第一集，從自架服務或隱私工具裡挑一個最近剛誕生的',
 'palette': old.get('palette'),
 'trend': dict(kind='dev', topic='talktofit-3d-exercises', source='GitHub 近 30 天新專案', url='https://api.github.com/search/repositories?q=created:>2026-12-15+stars:>120&sort=stars', date=D, traffic='建立 8 天，1,717 顆星', why='聖誕節前才公開，一週 1.7 千顆星，剛好碰上立新年健身目標的時候'),
 'layout': dict(kind='product', why='最強的是貼上課表就拿到一張能印的紙，原型佔第一屏，文章只補背景和但書'),
 'novelty': dict(kind='new-project', date='2026-12-23', evidence='https://api.github.com/search/repositories?q=repo:cihataykas/talktofit-3d-exercises', why='12 月 23 日才公開，動作全部重做的 2.0 版只有幾天大', version='2.4.1'),
 'prototype': dict(name='動作小抄', pitch=C[0]['pitch'], who='拿著課表進健身房、但不確定動作怎麼做的人，和要發講義的教練', job='把純文字課表變成有對錯示範圖、能印能存手機的小抄', flow=['輸入：貼上課表，中英文都行', '結果：每個動作四張圖，可換動作、換錯誤示範、轉角度', '帶走：列印或 PDF、會動的離線檔、分享連結'], output=['print', 'download', 'share-link'], notDone=notdone, gaps=gaps, why=why, evidence=E, candidates=C),
}
F.write_text(json.dumps(m, ensure_ascii=False, indent=1) + '\n')
R = ['# 原型調查：動作小抄', '', f'調查日期：{D}。E1–E8 是 GitHub issue，內文用 GitHub 搜尋 API 讀；E12 所在的討論串（#7、#12）另外用網頁讀了作者的回覆。'.replace('E12 所在的討論串', 'E8 的討論串'), 'E9、E10 的網站在這個環境打不開，只讀到搜尋摘要，頁面上引用時都有寫明。', '', '## 來源', '']
R += [f"- **{e['id']}**（{e['type']}，{e['date']}）[{e['title']}]({e['url']})：{e['signal']}" for e in E]
R += ['', '## 需求', '', '1. **課表要連動作圖一起印**（E1、E3、E6、E9）。', '2. **一個角度看不清楚，想轉、想放慢，也想知道錯在哪**（E2、E10）。', '3. **課表已經寫好了，不想重打**（E4、E5）：各種縮寫都要看得懂，看不懂要說。', '4. **3D 檔太大、來源要說清楚**（E7、E8）。', '', '提醒：E1、E4、E5、E6 是開發者寫給自己專案的需求，不是一般使用者的抱怨；直接出自使用者的是 E2、E3、E7、E8。沒有找到健身房使用者在論壇上的原話（Reddit 在這個環境連不到）。', '', '## 三個構想', '', '| 構想 | 給誰做什麼 | 依據 | 需求 | 做得出來 | 好玩 |', '|---|---|---|---|---|---|']
R += [f"| {'**'+c['name']+'**（選這個）' if c['picked'] else c['name']} | {c['pitch']} | {'、'.join(c['evidence'])} | {c['score']['need']} | {c['score']['feasible']} | {c['score']['wow']} |" for c in C]
R += ['', '## 為什麼選它', '', why, '', '## 原型不做', ''] + [f'- {x}' for x in notdone] + ['']
(L / 'research').mkdir(exist_ok=True); (L / 'research/prototype.md').write_text('\n'.join(R)); print('meta ok')
