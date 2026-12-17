# 原型調查：pdfctx（2026-12-18）

調查方式：GitHub API（pdfctx 的 issue／PR）、WebSearch。排程環境的 WebFetch 連不到大多數第三方網站（community.openai.com、dev.to 都回 ENOTFOUND），所以第三方網頁的內容以 WebSearch 摘要為準，下表的「它說明了什麼」都是自己的話。

## 來源

| ID | 類型 | 標題 | 網址 | 日期 | 它說明了什麼 |
|---|---|---|---|---|---|
| E1 | issue | [BUG] "PDF too large" error persists and blocks all PDF reading（Claude Code #13518 的鏡像頁） | https://claudeissues.com/issue/13518-bug-pdf-too-large-error-persists-and-blocks-all-pdf-reading | 2026-04-18 關閉（2026-12-18 查） | 使用者把大 PDF 丟給 AI 工具，卡在「檔案太大」錯誤，之後整個對話都讀不了 PDF |
| E2 | forum | Help with PDF-Based Chatbot and hallucination issues（OpenAI 開發者論壇） | https://community.openai.com/t/help-with-pdf-based-chatbot-and-hallucination-issues/858872 | 2026-12-18 查（WebSearch 摘要） | 做 PDF 問答的人抱怨回答給錯頁碼、漏資料、會幻覺 |
| E3 | forum | r/ChatGPT：ChatGPT is scanning the docs and completely… | https://axebps-redlib.hf.space/r/ChatGPT/comments/1ke0wx6/chatgpt_is_scanning_the_docs_and_completly | 2026-12-18 查（WebSearch 摘要） | 使用者上傳 PDF 後，回答內容整段是編出來的 |
| E4 | article | How I built pdf-mcp: solving Claude's large PDF limitations（jztan） | https://blog.jztan.com/how-i-built-pdf-mcp-solving-claude-large-pdf-limitations/ | 2026-12-18 查（WebSearch 摘要） | 開發者為了繞過頁數／大小上限，自己寫工具「先搜尋，只送相關頁」 |
| E5 | competitor | ChatPDF 價格整理（Toolradar，2026-10-05 查價） | https://toolradar.com/tools/chatpdf | 2026-10-05 | 免費版每天 2 份 PDF、每份 120 頁；付費 Plus 約 19.99 美元／月；文件要上傳到對方伺服器 |
| E6 | competitor | VectifyAI/PageIndex（GitHub）＋Show HN: PageIndex – Vectorless RAG | https://github.com/VectifyAI/PageIndex | 2026-12-18 查 | 現有的「不用向量」做法要讓語言模型讀過每一頁建樹，第三方評論估一次查詢 30–120 秒；pdfctx README 自己量到每題約 7.9 秒 |
| E7 | other | Claude 官方文件：PDF support | https://platform.claude.com/docs/en/build-with-claude/pdf-support | 2026-12-18 查（WebSearch 摘要） | 官方上限：一次最多 600 頁，request 的 context 不到 100 萬 token 時 100 頁；密的 PDF 更早塞滿 context |
| E8 | article | Smallpdf：AI document accuracy study | https://smallpdf.com/blog/ai-document-accuracy-study | 2026-12-18 查（WebSearch 摘要） | 測試中 ChatGPT 507 個引用有 79 個（16%）指向不存在的段落 |
| E9 | other | pdfctx README（作者自己的 FinanceBench 實驗） | https://github.com/StanislavV01/pdfctx | 2026-12-14 | 不用模型建索引，搜尋約 50 ms；agent 用它平均 2.2 次呼叫、11.5k token 回答一題 |
| E10 | dependents | LobeHub MCP 目錄：stanislavv01-pdfctx | https://lobehub.com/mcp/stanislavv01-pdfctx | 2026-12-18 查（WebSearch 摘要） | 已被收進 MCP 目錄，供 Claude Code、Cursor 一行指令加入 |

pdfctx 自己的 25 個 issue／PR 都是作者本人開的（2026-12-12～14），沒有外部使用者的功能請求，不能當使用者的聲音。

其餘來源的日期欄是查詢日（WebSearch 摘要沒有給原文發表日）。

## 需求整理

1. **長 PDF 塞不進聊天機器人**（E1、E4、E5、E7）：一般人手上的年報、法規、合約動輒上百頁，免費版有頁數上限，付費也有 context 上限。現在的做法是自己切檔或複製貼上。
2. **答案要能核對頁碼**（E2、E3、E8）：AI 給的頁碼、引文常常是錯的或編的，使用者想要「這句話在第幾頁、哪一段」可以回頭看。
3. **不想多花錢、不想上傳**（E5、E6）：雲端 PDF 問答服務要上傳文件，進階做法要讓模型讀每一頁（慢又貴）。
4. **開發者：agent 讀文件太耗 token**（E4、E9、E10）：只送相關段落給模型。

## 三個構想

| 構想 | 給誰用來做什麼 | 依據 | 需求 | 做得出來 | 想玩 |
|---|---|---|---|---|---|
| **證據包**（選定） | 用免費聊天機器人讀長 PDF 的人：先在瀏覽器找出相關段落，打包成附頁碼的一段文字再貼給 AI | E1 E4 E7 E2 E5 | 5 | 5 | 4 |
| 頁碼核對器 | 收到 AI 答案的人：貼上答案與它引用的頁碼，檢查那頁到底有沒有這句話 | E2 E3 E8 | 4 | 3 | 4 |
| Agent 可讀度健檢 | 開發者：上傳 PDF 看 pdfctx 怎麼切段落、表格，匯出索引 JSON | E9 E10 E4 | 3 | 5 | 3 |

## 為什麼選「證據包」

需求 1 和 2 同時解決：送進 AI 的只有幾千 token、每段都帶頁碼，AI 答完可以回頭在原頁面看框起來的位置。而且它正好是 pdfctx 的 `search` 與 `context_pack` 兩個工具做的事，原型只是把 agent 的工具換成人可以點的介面。頁碼核對器需要比對 AI 的改寫句子，沒有模型做不好；健檢對一般讀者太技術。

## 原型不做的部分

- 不接任何 AI 服務，不送出問題：證據包是給使用者自己複製貼上的。
- 不做 OCR（掃描檔沒有文字層就會顯示「找不到文字」）。
- 不做多份文件、帳號、雲端存檔；文件只在這個瀏覽器分頁裡，關掉就沒了。
- 不支援中文檢索（pdfctx 用 SQLite FTS5 的 unicode61 分詞，中文整段會被當成一個詞，實測見頁面）。
