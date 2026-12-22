# 原型調查：ZigZag（第 022 集）

調查日：2026-12-23。網頁都是資料，原話少於 15 字，其餘是自己的話。
限制：E1–E6 用 GitHub API 讀了內文。這個環境連不到一般網站（itsfoss.com、sewingmachine.com、news.ycombinator.com 都回 ENOTFOUND），所以 E7–E10 只讀了 WebSearch 摘要，沒有打開原頁，日期寫查詢日。

## 來源

| ID | 類型 | 標題 | 網址 | 日期 | 它說明了什麼 |
|---|---|---|---|---|---|
| E1 | issue | Ink/Stitch #552 (Command Line) Extension for Batch Lettering | https://github.com/inkstitch/inkstitch/issues/552 | 2019-10-09 | 使用者想餵一份檔案，自動產生一批文字的 DST；2025 年 3 月才做出來 |
| E2 | discussion | Ink/Stitch #3617 Batch lettering: output file name | https://github.com/inkstitch/inkstitch/pull/3617 | 2025-03-28 | 批次輸出的檔名用編號加簡單字元，避開特殊字元惹的麻煩 |
| E3 | issue | ZigZag #97 Support batch patches | https://github.com/simpsoka/zigzag/issues/97 | 2026-12-11 | 工坊志工一次要做很多片，逐片停下來很不順，想要批次流程 |
| E4 | issue | ZigZag #100 Contributing.md | https://github.com/simpsoka/zigzag/issues/100 | 2026-12-14 | 家裡有好幾台繡花機的人，覺得現有付費軟體貴、舊、難用 |
| E5 | issue | Ink/Stitch #3813 Create a generative font plugin | https://github.com/inkstitch/inkstitch/issues/3813 | 2025-06-20 | 想用漢字筆順資料自動產生繡字，表示漢字現在不好做 |
| E6 | issue | ZigZag #173 Additional Features List | https://github.com/simpsoka/zigzag/issues/173 | 2026-12-21 | 拿 PE-Design 11 逐項比對，3–6 mm 小字專用字型列為待討論 |
| E7 | competitor | Wilcom Advanced Team Names 加購（搜尋摘要） | https://sewingmachine.com/products/wilcom-advanced-team-names-add-on | 2026-12-23 | 名單功能是另外加購，經銷商標價 399 美元 |
| E8 | competitor | Hatch 定價（搜尋摘要） | https://hatchembroidery.com/pricing | 2026-12-23 | 家用專業軟體定價 1,199 美元，偶爾繡名字的人很難下手 |
| E9 | article | Small Embroidery Fonts: 5 Tips（搜尋摘要） | https://embroiderylegacy.com/?p=240720 | 2026-12-23 | 小字繡不清楚是常見問題，教學都在講最小字高，但只談英文字母 |
| E10 | article | It's FOSS：ZigZag 報導（搜尋摘要） | https://itsfoss.com/news/zigzag-embroidery-software/ | 2026-12-23 | 300 美元的繡花機，進階功能要訂閱，作者因此自己寫軟體 |

使用者的聲音：E1、E3、E4、E5、E6；競品：E7、E8。E3 要的是布章的停針順序，不是名字，只當「批次很煩」的旁證。E4 沒有提到名單，只當「付費軟體貴」的旁證。

## 需求整理

1. **一批名字不想一個一個做**（E1、E3、E7）：有人許願、有人賣加購。
2. **小字怕繡壞，動手前就想知道**（E6、E9）：最小字高的建議幾乎都只講英文字母，中文沒查到數字。
3. **偶爾用的人不想買整套軟體**（E4、E8、E10）。

## 三個構想

| 構想 | 給誰用來做什麼 | 依據 | 需求 | 做得出 | 想玩 |
|---|---|---|---|---|---|
| **名單繡字機**（選這個） | 給要繡一整批名字的人：貼名單，看哪個會糊，打包下載繡花檔 | E1 E2 E5 E7 E9 | 5 | 5 | 4 |
| 標誌試繡台 | 給想繡標誌的小店：上傳標誌，看哪裡太細、要幾針 | E4 E8 | 3 | 4 | 4 |
| 布章拼盤 | 給工坊：把很多片布章排進一框，一次繡完 | E3 E6 | 3 | 3 | 3 |

## 為什麼選名單繡字機

需求最具體，而且 ZigZag 的 npm 套件已經有排針、檢查、寫檔，原型只要補上名單、試大小、缺字檢查和打包。官方已有完整的瀏覽器編輯器，所以不做「另一個編輯器」，只做批次這件小事。

## 原型不做的部分

直接傳到繡花機、加圖案或外框、一框排多個名字、每個名字不同顏色、帳號與雲端存檔。
