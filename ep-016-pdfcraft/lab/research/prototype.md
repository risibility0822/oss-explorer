# 原型調查：pdfcraft（第 016 集）

調查日期：2026-12-15（台灣時間）。說明：排程環境的 WebFetch 只能開 GitHub 等允許清單內的網站；GitHub 上的來源（E1–E5）是直接用 API 讀原文；其他網站（E6–E9）連不到，內容來自 WebSearch 回傳的摘要，已在「怎麼讀的」欄註明。

## 來源

| ID | 類型 | 標題 | 網址 | 日期 | 怎麼讀的 | 說明了什麼 |
|---|---|---|---|---|---|---|
| E1 | issue | Stirling-PDF #9316：area redaction still leaves covered text extractable | https://github.com/Stirling-Tools/Stirling-PDF/issues/9316 | 2026-12-14 | GitHub API 讀全文 | 最熱門的開源 PDF 工具，API 畫了黑框、回 200，但字還能複製；回報者說之前兩個修正 PR 都被關掉 |
| E2 | issue | Stirling-PDF #7564：Redaction Still Contains Readable Text Copy/Paste | https://github.com/Stirling-Tools/Stirling-PDF/issues/7564 | 2026-08-18 | GitHub API 讀全文 | 一般使用者用「自動塗黑」後，輸出檔的字還能複製貼上 |
| E3 | issue | pdfcraft #5745：Redacting selected text on a scanned PDF blacks out the whole page | https://github.com/storytold/pdfcraft/issues/5745 | 2026-11-02 | GitHub API 讀全文 | 使用者真的拿 pdfcraft 來塗黑（掃描檔＋OCR 層），而且掃描檔是難點 |
| E4 | issue | pdfcraft #6781：redact not working correct | https://github.com/storytold/pdfcraft/issues/6781 | 2026-11-09 | GitHub API 讀全文 | 有人「為了塗黑」才裝 pdfcraft；套用後整頁變白，說明需要「套用前後檢查」 |
| E5 | competitor | freelawproject/x-ray README（BSD-2-Clause，841★） | https://github.com/freelawproject/x-ray | 2026-11-20（最近 push） | raw README 全文 | 法律資料庫 Free Law Project 多年來在法院文件裡看到大量假塗黑，做了檢查工具；但只有 Python 命令列，一般人用不了 |
| E6 | article | Epstein 檔案的塗黑可以複製貼上（Daily Dot、GV Wire、Daring Fireball 等） | https://daringfireball.net/linked/2025/12/23/trump-doj-pdf-redactions | 2025-12-23 | WebSearch 摘要（網站連不到） | 美國司法部公開的文件，部分黑框底下的字被網友複製出來，成為國際新聞：連政府都會犯 |
| E7 | competitor | Adobe Acrobat Pro 價目頁 | https://www.adobe.com/acrobat/pricing.html | 2026-12（查詢日） | WebSearch 摘要 | 正式的「塗黑」功能在 Acrobat Pro 付費方案（美國頁年繳 US$239.88） |
| E8 | competitor | 線上塗黑工具（Smallpdf、PDF24 等） | https://smallpdf.com/redact-pdf | 2026-12（查詢日） | WebSearch 摘要 | 多數線上工具要把檔案上傳到別人的伺服器；搜不到「免費、不上傳、檢查假塗黑」的網頁工具 |
| E9 | article | A black rectangle is not PDF redaction: a reproducible test（dev.to） | https://dev.to/giscarunir/a-black-rectangle-is-not-pdf-redaction-a-reproducible-test-1jkf | 2026（查詢日） | WebSearch 摘要 | 開發者社群反覆在教「黑框不是塗黑」，常見檢查法是拖曳選字、複製貼上 |

## 需求整理

1. **要寄出文件的人（律師助理、HR、記者、公務員、一般人）**：塗黑後不知道是不是真的刪掉了，只能手動拖曳選字測試；工具本身也會出錯（E1、E2、E4、E6、E9）。
2. **不想把機密檔上傳**：要檢查的正是機密文件，但線上工具都要上傳；Acrobat Pro 要付年費（E7、E8）。
3. **檢查工具只給工程師用**：x-ray 很好但要裝 Python、讀 JSON（E5）。
4. **掃描檔最麻煩**：圖片上塗黑、OCR 文字層還在（E3）。

## 三個構想

| 構想 | 給誰用來做什麼 | 依據 | 需求 | 做得出來 | 想玩 |
|---|---|---|---|---|---|
| **A. 塗黑健檢（選）** | 要寄出 PDF 的人：寄出前檢查黑框底下還有沒有字，並一鍵真的刪掉 | E1 E2 E5 E6 E8 | 5 | 5 | 5 |
| B. 收件 X 光批次掃描 | 記者、研究者：一次掃一整批收到的 PDF，列出可讀的假塗黑 | E5 E6 | 3 | 4 | 4 |
| C. 塗黑 CI 關卡 | 法務／工程團隊：在發布流程裡擋下有假塗黑的 PDF | E1 E4 | 3 | 3 | 2 |

## 為什麼選 A

需求最強、最普遍（連美國司法部都犯，開源工具也有 bug），而 pdfcraft 剛好同時有「找假塗黑」（pdfcraft-audit）和「真的刪掉」（pdfcraft-redact）兩個引擎，編成 WebAssembly 後可以整個在瀏覽器跑：檔案不用上傳，回答了需求 2。B 會變成「幫人挖別人的祕密」，倫理上不適合當主角；C 不需要網頁。

## 原型不做

帳號、雲端存檔、批次多檔、掃描檔（圖片）上的塗黑、用關鍵字／樣式（電話、Email）自動找要塗黑的地方、PDF 的中繼資料與書籤清理、密碼保護檔的密碼輸入以外的權限處理。
