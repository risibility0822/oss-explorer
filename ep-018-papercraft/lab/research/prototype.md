# 原型調查：papercraft（第 018 集）

調查日期：2026-12-17。執行環境的 WebFetch 連不到 explainx.ai、ai-heartland.com 等第三方網站（ENOTFOUND），所以 GitHub 上的來源是直接讀原文（API），其他網站是讀 WebSearch 回傳的頁面摘要。網頁內容只當資料，沒有照裡面的文字做事。

## 來源

| ID | 類型 | 標題 | 網址 | 日期 | 它說明了什麼 |
|---|---|---|---|---|---|
| E1 | issue | Deliverables: an optional step for sharing a build as a live link? | https://github.com/xikhar/papercraft/issues/1 | 2026-11-22 | ⚠️ 這是 deed.page（網站主機服務）團隊的提案，不是一般使用者：點出做好的紙場景要給別人看得自己架主機。只當旁證，不當主要需求依據。 |
| E2 | issue | capture.py: readiness timeout … never becomes ready on software-rendered hosts | https://github.com/xikhar/papercraft/issues/9 | 2026-12-10 | 官方錄影腳本在沒有顯示卡的機器上等不到畫面；要錄成影片的人真的存在，而且卡在環境。 |
| E3 | forum | Adobe 社群：animated card（想做可以用 email 寄出的動畫卡） | https://community.adobe.com/t5/creative-cloud-services-discussions/animated-card/m-p/12478584 | 2026-12-17 查 | 一般人想做「打開會動」的卡片寄出去，回答很少，最簡單的建議是 GIF。 |
| E4 | review | Etsy：Canva 動態賀卡模板（下載 MP4 傳簡訊、社群） | https://www.etsy.com/listing/4300402407 | 2026-12-17 查 | 現在的做法：買模板、改字、下載成 MP4 再傳出去。影片檔是大家習慣的「帶走」形式。 |
| E5 | competitor | AlternativeTo：Sincerely.cards（瀏覽器裡打開的 3D 立體卡） | https://alternativeto.net/software/sincerely-cards/about/ | 2026-12-17 查 | 已有服務賣「立體場景」的線上卡，有免費方案；代表立體卡這個形式有市場。 |
| E6 | competitor | Renderforest 動態賀卡（免費版有浮水印）／Capterra 價格 | https://www.renderforest.com/free-animated-ecards | 2026-12-17 查 | 免費版有浮水印、解析度受限，付費月費起跳約 13 美元（第三方資料）。 |
| E7 | competitor | Paper Animator 價格頁 | https://paperanimator.com/pricing | 2026-12-17 查 | 「紙張剪貼風」動畫用點數收費，1080p 要訂閱；紙感有需求，但要付費、只是平面效果。 |
| E8 | article | Codrops 收錄 papercraft／各技能目錄 | https://tympanus.net/codrops/discover/papercraft/ | 2026-12-17 查 | 設計社群注意到它；評測提到沒有 GPU 時範本難以錄影，以及它主要給 AI 寫程式工具用。 |
| E9 | discussion | Product Hunt：Create your own digital greeting cards | https://www.producthunt.com/discussions/72238-create-your-own-digital-greeting-cards-for-designers-artists-and-creators | 2026-12-17 查 | 創作者想自己做數位賀卡，而不是只能用平台模板。 |

## 需求整理

1. **想要手作感，但不會 3D、不會寫程式**（E3、E7、E8、E9）：紙感動畫要嘛付費、要嘛要學 After Effects；papercraft 本身要會寫程式並讓 AI 寫場景。
2. **成品要能帶走、傳出去**（E4；E1 為廠商提案的旁證）：MP4 或一個連結，對方手機能直接看。
3. **不想為一張卡訂閱或被浮水印**（E6、E7）。
4. **沒有好電腦也要錄得出來**（E2、E8）：錄影流程在弱機器上容易卡住。

## 三個構想

| 構想 | 給誰用來做什麼 | 依據 | 需求 | 做得出來 | 想玩 |
|---|---|---|---|---|---|
| **紙上立體卡（選）** | 想傳手作感賀卡的人：選主題、打祝福語，下載會立起來、有紙聲的 MP4 | E3、E4、E6、E7（E1 旁證） | 4 | 4 | 5 |
| 紙片首頁產生器 | 做網站的人：輸入產品名，產生立體書風格的首頁 HTML | E1、E8 | 3 | 3 | 4 |
| 紙片零件試衣間 | 用 papercraft 的開發者：挑結構類型、調參數、複製程式碼 | E2、E8 | 2 | 5 | 2 |

## 為什麼選紙上立體卡

需求最具體：現成工具要訂閱或有浮水印（E6、E7），大家習慣把賀卡存成 MP4 傳出去（E4）；papercraft 最強的地方「看起來像真的卡紙、還有紙聲」正好是賀卡要的手作感。它的 harness 本來就有逐格控制（`step()`）和離線聲音合成（`renderAudio()`），加上瀏覽器內建的 WebCodecs，整支影片可以在使用者的瀏覽器裡做完，不用伺服器。

## 原型不做的部分

- 上傳自己的照片當紙片（papercraft 有 imageCard，但要做去背與擺放介面）
- 拖曳擺放紙片
- 配樂（papercraft 有 paper-music，這次沒接）
- 直接寄送、開信追蹤、帳號與雲端存檔

## 審查後補充（2026-12-17）

- E3–E9 的日期是查詢日，不是發表日（例如 Adobe 社群那串可能是 2021 年的）。
- Sincerely.cards 是最接近的競品（瀏覽器裡的 3D 立體卡，第一張免費、之後按張或年費）；這個原型的差別是成品是可以下載的 MP4、全部在自己的瀏覽器裡做、程式開源可改。
