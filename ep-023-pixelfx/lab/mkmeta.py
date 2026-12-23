import json
from pathlib import Path
H=Path(__file__).resolve().parent.parent;p=H/"meta.json";m=json.loads(p.read_text())
G="https://github.com/";ev=lambda i,t,u,d,ti,s:dict(id=i,type=t,url=u,date=d,title=ti,signal=s)
m.update(title="放一張照片，變成 16 張會動的表情貼（pixelfx）",oneliner="放一張照片或打幾個字，瀏覽器做出 16 張會動的 GIF 表情貼，每張都壓到 Slack、Discord 的大小上限以內。",
domain="好玩・怪奇・創意程式・藝術",
resources=[{"name":"patch-gg/pixelfx","url":G+"patch-gg/pixelfx","license":"MIT","stars":"13.9k（2026-12-24）","lang":"JavaScript","role":"main","title":"pixelfx","what":"244 種用程式畫的像素特效","commercial":"可免費商用"},
{"name":"mattdesl/gifenc","url":G+"mattdesl/gifenc","license":"MIT","stars":"724（2026-12-24）","lang":"JavaScript","role":"support","title":"gifenc","what":"在瀏覽器裡把畫面存成 GIF"}],
demo="特效表情貼機：放一張圖或打字，同時看 16 種特效，換顏色，下載能直接上傳 Slack 或 Discord 的 GIF（單張或 ZIP）。",
highlights=["61 種有角色的特效套上貓的照片，照原樣輸出有 50 種超過 Slack 的上限；自動調整後全部放得下","有些特效直接改照片的像素（化成灰、石化、中毒），有些疊在上面（問號、愛心、星星）","55 種特效、3,753 格，和 pixelfx 官方輸出程式逐點相同"],
tags=["像素","表情貼","GIF","特效","Slack","Discord"],
ideas=[{"title":"新人報到表情包","pitch":"人資上傳全公司大頭照，每人自動得到一組表情貼，直接裝進公司的 Slack。","effort":"一個月","value":"Slack 應用程式，依人數收月費"},{"title":"實況主的訂閱表情","pitch":"放一張角色圖，產出各平台尺寸都合規的整套動態表情。","effort":"一個月","value":"按套收費；比委託繪師便宜、當天拿到"},{"title":"活動現場的紀念 GIF","pitch":"展覽、婚禮的來賓掃碼上傳照片，當場拿到一張自己化成光點的動態紀念圖。","effort":"一個週末","value":"賣給活動公司，按場次收費"}],
sources=[G+"patch-gg/pixelfx","https://api.github.com/search/repositories?q=repo:patch-gg/pixelfx",G+"anthropics/skills/issues/116",G+"joshyeom/slack-emo/issues/37",G+"joyn-gg/EmoteManager/issues/11",G+"patch-gg/pixelfx/pull/3",G+"patch-gg/pixelfx/issues/4",G+"patch-gg/pixelfx/issues/6",G+"patch-gg/pixelfx/issues/26","https://slack.com/help/articles/206870177-Add-custom-emoji-and-aliases-to-your-workspace","https://docs.discord.com/developers/resources/emoji","https://support.discord.com/hc/en-us/community/posts/360030679412-Gif-filesize-limits","https://www.makeemoji.com","https://apps.apple.com/us/app/custom-emojis-maker/id1237455461","https://slidehelper.com"],
poolAdd=[{"name":"Goblinmine/homelab-diagram","url":G+"Goblinmine/homelab-diagram","domain":"自架服務 self-hosted","why":"懂交換器埠和 VLAN 的家用機房網路圖（MIT，3.7k★，2026-11-07 建立）"},{"name":"nilres/OpenECraft","url":G+"nilres/OpenECraft","domain":"硬體・IoT・嵌入式・機器人","why":"Rust 寫的開源電氣製圖，有瀏覽器版（Apache-2.0／MIT，246★，2026-10-19 建立）"},{"name":"anthropics/rattle","url":G+"anthropics/rattle","domain":"開發者工具","why":"能證明程式正確的類 Rust 語言（Apache-2.0，32k★，2026-12-17 建立），研究預覽"}],
wish=None,nextHint="第 024 集：從自架服務或硬體領域挑一個近期誕生的專案，做成能帶走結果的原型",
layout={"kind":"product","why":"最強的是 16 張貼圖一起動，原型佔第一屏，圖都用同一隻貓的真實輸出"},
novelty={"kind":"new-project","date":"2026-10-30","evidence":"https://api.github.com/search/repositories?q=repo:patch-gg/pixelfx","why":"不到兩個月前公開，244 種特效全是程式碼、沒有圖檔","version":"0.3.1"},
trend={"kind":"dev","topic":"patch-gg/pixelfx：近兩個月的新專案，13.9k 星","source":"GitHub 新專案搜尋","url":G+"patch-gg/pixelfx","date":"2026-12-24","traffic":"13,858 ★（11 月 27 日是 9,412）","why":"不到兩個月的新專案，一個月內從 9,412 星長到 13,858 星"},
prototype={"name":"特效表情貼機","pitch":"給想在 Slack、Discord 用自己表情貼的人：放圖就變成 16 張","who":"想幫團隊或社群做自訂動態表情的人（調查：Slack 表情工具、Discord 機器人的使用者）","job":"把一張圖變成會動、而且平台收得下的表情貼",
"flow":["輸入：一張圖片或 1 到 4 個字，選 Slack 或 Discord","結果：16 張會動的表情貼，各自的檔案大小與聊天室預覽","帶走：單張 GIF，或 16 張一包的 ZIP"],"output":["download"],"notDone":["自動去背","直接送進 Slack 或 Discord","同時套兩種特效","LINE、WhatsApp 貼圖格式","帳號"],
"gaps":["要自己先去背，或用圓形裁切","不能一鍵送進工作區","不支援 LINE、WhatsApp 的貼圖格式"],"why":"「做得出來卻傳不上去」有兩個工具的 issue 提到，也有人抱怨壓過頭。pixelfx 又剛好能把任何圖當主角，整個流程可以在瀏覽器裡走完。",
"evidence":[ev("E1","issue",G+"anthropics/skills/issues/116","2025-11-19","slack-gif-creator: 7MB emoji marked Slack Ready","工具只檢查長寬，7 MB 的表情貼也說可以上傳，使用者要它守住 128 KB"),
ev("E2","issue",G+"joshyeom/slack-emo/issues/37","2026-03-10","slack-emo #37 超過 128KB","表情工具的作者發現轉出來的檔案會超標，結果無法登錄到 Slack"),
ev("E3","issue",G+"joyn-gg/EmoteManager/issues/11","2020-12-14","Emotes get unnecessarily compressed","沒超過 256 KB 也被壓縮，變得更糊：只該在需要時才壓"),
ev("E4","discussion",G+"patch-gg/pixelfx/pull/3","2026-11-02","pixelfx #3 browser pixel editor","有人把 207 種特效搬進網頁編輯器，讓不寫程式的人也能匯出 GIF"),
ev("E5","issue",G+"patch-gg/pixelfx/issues/6","2026-11-04","pixelfx #6 Isometric FX","遊戲開發者想要斜視角的特效"),
ev("E6","issue",G+"patch-gg/pixelfx/issues/26","2026-12-04","pixelfx #26 YouTube","影片創作者已經把特效放進營利影片"),
ev("E7","forum","https://support.discord.com/hc/en-us/community/posts/360030679412-Gif-filesize-limits","2026-12-24","Discord 社群：Gif filesize limits（搜尋摘要）","使用者抱怨壓進 256 KB 會傷畫質"),
ev("E8","competitor","https://www.makeemoji.com","2026-12-24","MakeEmoji（搜尋摘要）","現有做法：上傳圖片套搖晃、旋轉、派對效果，匯出 GIF"),
ev("E9","competitor","https://apps.apple.com/us/app/custom-emojis-maker/id1237455461","2026-12-24","Custom Emojis Maker（搜尋摘要）","做自訂表情的 App 以每週 3.99 美元收費"),
ev("E10","other","https://slack.com/help/articles/206870177-Add-custom-emoji-and-aliases-to-your-workspace","2026-12-24","Slack 說明：自訂表情（搜尋摘要）","規定：128 KB 以內、動畫最多 50 格，正方形透明底最好"),
ev("E11","other","https://docs.discord.com/developers/resources/emoji","2026-12-24","Discord 開發者文件：Emoji（搜尋摘要）","規定：表情最大 256 KiB，超過會被退回")],
"candidates":[{"name":"特效表情貼機","pitch":"給想用自己表情貼的人：放一張圖，變成 16 張傳得上去的 GIF","evidence":["E1","E2","E3","E7","E8"],"score":{"need":4,"feasible":5,"wow":5},"picked":True},
{"name":"特效調色輸出台","pitch":"給遊戲開發者：挑特效、換色，輸出遊戲引擎讀得懂的圖檔","evidence":["E4","E5"],"score":{"need":3,"feasible":5,"wow":3},"picked":False},
{"name":"影片特效疊圖","pitch":"給剪片的人：選一種特效，輸出透明背景的影片疊上去","evidence":["E4","E6"],"score":{"need":3,"feasible":2,"wow":4},"picked":False}]})
assert len(m["prototype"]["pitch"])<=40 and len(m["prototype"]["why"])<=100,(len(m["prototype"]["pitch"]),len(m["prototype"]["why"]))
p.write_text(json.dumps(m,ensure_ascii=False,indent=1)+"\n")
P=m["prototype"];o=["# 原型調查：特效表情貼機（2026-12-24）","","E1–E6 用 GitHub API 讀了原文；E7–E11 的網站在排程環境連不到，只看了搜尋摘要，沒有打開原頁。","","## 來源",""]
o+=[f"- **{e['id']}**（{e['type']}，{e['date']}）[{e['title']}]({e['url']})：{e['signal']}" for e in P["evidence"]]
o+=["","## 整理出的需求","","1. **傳得上去**：做表情貼的人，做完才發現超過大小或格數（E1、E2、E10、E11）。","2. **不要壓過頭**：已經放得下就別再壓（E3、E7）。","3. **不寫程式也能用這些特效**（E4）。另外，遊戲開發者（E5）和影片創作者（E6）也在用，這是另外兩個構想的來源。","","## 三個構想",""]
o+=[f"- {'✅ ' if c['picked'] else ''}**{c['name']}**：{c['pitch']}（依據 {'、'.join(c['evidence'])}；需求 {c['score']['need']}、做得出來 {c['score']['feasible']}、好玩 {c['score']['wow']}）" for c in P["candidates"]]
o+=["","## 為什麼選這個","",P["why"],"","影片疊圖要輸出透明背景的影片，瀏覽器的支援不一致，所以沒選。","","## 原型不做",""]+[f"- {x}" for x in P["notDone"]]
(H/"lab/research/prototype.md").write_text("\n".join(o)+"\n")
