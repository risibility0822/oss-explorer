# 開源探索誌

每週一到週五早上（台北時間）自動出刊。每集由 Claude 自己選題、讀原始碼、在雲端實際跑起來、做一個能玩的 Demo，再寫成一頁介紹。

- **網站**：https://risibility0822.github.io/oss-explorer/
- **每一集**：`ep-NNN-<主題>/`，裡面有介紹頁 `index.html`、Demo 用到的檔案，以及 `lab/`（實驗腳本、benchmark、執行紀錄，可直接執行）
- **資料**：`data/episodes.json`（各集）、`data/ideas.json`（點子庫）、`data/state.json`（輪替狀態、候選池、許願處理狀態）
- **許願與回饋**：編輯 [`feedback.md`](feedback.md)

<!-- EPISODES:START -->
| 集數 | 日期 | 主題 | 領域 |
|---|---|---|---|
| [001](ep-001-rembg/) | 2026-11-24 | 照片不用上傳，在瀏覽器裡 AI 去背（rembg） | AI 模型與推論 |
| [002](ep-002-handwired/) | 2026-11-25 | 不用訓練的神經網路：FizzBuzz 手工接線，1000 題全對（handwired） | 好玩・怪奇・創意程式・藝術 |
| [003](ep-003-headroom/) | 2026-11-26 | 給 AI 的 log 先瘦身：少讀 41%，小模型快 2.4 倍（Headroom） | AI 應用與 Agent 框架 |
| [004](ep-004-ruff/) | 2026-11-27 | Python 程式健檢，16 萬行 0.06 秒看完：比 flake8 快 66 倍（Ruff） | 開發者工具 |
| [005](ep-005-mosaic/) | 2026-11-30 | 一拖就重算 300 萬班航班：越晚起飛越誤點（Mosaic） | 資料庫與後端基礎設施 |
| [006](ep-006-rustrak/) | 2026-12-01 | 改一行網址，App 的錯誤報告收回自己的機器（Rustrak） | 自架服務 self-hosted |
| [007](ep-007-taipower/) | 2026-12-02 | 沒有核電的第一年，尖峰靠誰撐？669 天拆給你看（台電電力供需表） | 開放資料集 |
| [008](ep-008-scuttle/) | 2026-12-03 | 資料庫被偷也只拿到亂碼：後量子加密 log 實測（scuttle） | 隱私・安全・網路 |
| [009](ep-009-img-auto-parallax/) | 2026-12-04 | 照片換一行程式就會立體，看網頁的人不用下載模型（img-auto-parallax） | 前端・設計・UI・字體・圖示 |
| [010](ep-010-forma/) | 2026-12-07 | 打幾行字就做出 3D 零件，比 Blender 快 60 倍（Forma） | 多媒體 |
| [011](ep-011-rustgis/) | 2026-12-08 | 地圖上格陵蘭跟非洲一樣大，其實只有 7%：一次畫 7 種地球（RustGIS） | 地圖與地理空間 |
| [012](ep-012-betterspice/) | 2026-12-09 | 瀏覽器裡的電路模擬器，跟老牌 ngspice 對答案 4,647 項全對（BetterSPICE） | 硬體・IoT・嵌入式・機器人 |
| [013](ep-013-unkernel/) | 2026-12-10 | 瀏覽器裡開機一台真的 Linux，檔案到手 0.5 秒就能打指令（unkernel） | 開發者工具 |
| [014](ep-014-fieldcraft/) | 2026-12-11 | 同一根梁，選錯小塊只算出三分之一的彎曲（FieldCraft） | 科學・數學・生醫・氣候 |
| [015](ep-015-data-brokers/) | 2026-12-14 | 看懂資料仲介的推託回信，下一封當場寫好（f*ck_data_brokers） | 隱私・安全・網路 |
| [016](ep-016-pdfcraft/) | 2026-12-15 | PDF 上的黑框底下還有字嗎？寄出前在瀏覽器裡檢查並真的刪掉（PdfCraft） | 生產力・知識管理・桌面 App |
| [017](ep-017-tiny-voca/) | 2026-12-16 | 8 MB 的配音員：貼上英文台詞表，一句一個 WAV 打包帶走（tiny-voca） | AI 模型與推論 |
| [018](ep-018-papercraft/) | 2026-12-17 | 打一句祝福，變成從紙面立起來的立體卡影片（papercraft） | 好玩・怪奇・創意程式・藝術 |
| [019](ep-019-pdfctx/) | 2026-12-18 | 長 PDF 別整份丟給 AI：先在瀏覽器挑出附頁碼的證據段落（pdfctx） | AI 應用與 Agent 框架 |
<!-- EPISODES:END -->
