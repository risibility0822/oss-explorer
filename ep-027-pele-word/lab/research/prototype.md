# 原型調查：帶圖交件

調查日期：2026-12-30。E1–E8 用 GitHub API 讀了 issue 原文，E9、E10 讀了官方文件和 README，E11 是同一天的 GitHub 搜尋結果。
論壇和產品官網（Obsidian 論壇、OpenAI 社群、peerlist、dev.to、Mermaid Chart 價目頁）在這個環境連不到，只看到搜尋摘要，所以沒有當證據。

## 來源

- **E1**（issue，2026-12-01）[Render Mermaid diagrams in PDF/DOCX export instead of printing their source](https://github.com/unidoc/isms/issues/566)：匯出 Word 時組織圖變成原始碼，稽核員和主管看不懂；希望畫成簡單清楚的圖，畫不出來要說明。已於 12-17 做好結案
- **E2**（issue，2026-12-16）[Very wide Mermaid diagrams print too small to read](https://github.com/unidoc/isms/issues/587)：36 格的組織圖縮進頁寬後字看不清；提議橫放一頁、旋轉或改排法。專案協作者提的，仍開著
- **E3**（issue，2026-12-05）[Add copy and download image option](https://github.com/obsidianmd/pele/issues/169)：Pele 使用者：AI 產生 Mermaid，貼進試玩頁，截圖或複製 SVG，再到別的網站轉 PNG，才能放進文件和簡報
- **E4**（issue，2025-05-07）[Support export mermaid diagrams to docx as images](https://github.com/jupyter-book/mystmd/issues/2006)：寫作工具的使用者要 Word 裡的 Mermaid 變成圖片，仍開著
- **E5**（issue，2026-01-05）[Chromium crashes when rendering Mermaid diagram to PDF/DOCX](https://github.com/quarto-dev/quarto-cli/issues/13842)：現有做法靠一個隱藏的瀏覽器畫圖，轉 Word 或 PDF 時會當掉，網頁卻正常。已結案
- **E6**（issue，2024-08-13）[Mermaid diagrams mangled in docx/odt](https://github.com/pandoc-ext/diagram/issues/27)：用 Pandoc 的畫圖外掛轉 Word，圖是壞的。已結案
- **E7**（issue，2021-12-08）[Top and bottom white margin issue in a generated png](https://github.com/mermaid-js/mermaid-cli/issues/202)：用 Pandoc 加外掛產生 Word，循序圖上下多出一大塊白邊。已結案
- **E8**（competitor，2017-05-30）[mermaid-filter：Image quality enhance](https://github.com/raghur/mermaid-filter/issues/12)：最常見的現有做法是 Pandoc 加 mermaid-filter；使用者嫌圖不清楚、大小不成比例，仍開著
- **E9**（competitor，2026-12-30）[Mermaid Chart（Mermaid 11.0.0 官方文件）](https://cdn.jsdelivr.net/gh/knsv/mermaid@11.0.0/docs/ecosystem/mermaid-chart.md)：Mermaid 團隊的付費服務有 Word 外掛，免費版五張圖，不限張數要付費；文件較舊，現價沒查到
- **E10**（competitor，2026-12-30）[marktodocx（README）](https://github.com/zhao-kun/markdocx)：Markdown 轉 Word，Mermaid 會變成 PNG，要裝外掛；README 自己寫很大的圖還是可能被縮小
- **E11**（search，2026-12-30）[GitHub issue 搜尋：標題同時有 mermaid 和 docx，2026 年](https://github.com/search?q=mermaid+docx+in%3Atitle+is%3Aissue+created%3A%3E2026-01-01&type=issues)：今年 25 筆，分散在 19 個不同專案（含少數不相關的），多半是在要「匯出 Word 時把圖畫出來」

## 需求

1. **交出去的檔案裡要是圖，不是原始碼**（E1、E3、E4、E9、E11）。
2. **圖在紙上要看得清楚**（E2、E7、E8、E10）：太寬、太糊、留白太多都有人反映。
3. **不要為了畫圖裝一堆東西**（E5、E6、E8）：現有做法要一個隱藏的瀏覽器，常在轉 Word 時出錯。

提醒：E2 是專案協作者自己提的；「用 AI 寫文件」的情境直接說出來的只有 E3，其他人沒有說文件是不是 AI 寫的。「幫我修」語法錯是我們自己加的，調查裡沒有人這樣要求。

## 三個構想

| 構想 | 給誰做什麼 | 依據 | 需求 | 做得出來 | 好玩 |
|---|---|---|---|---|---|
| **帶圖交件**（選這個） | 給要交 Word 的人：貼上 AI 寫的 Markdown，流程圖變成真的圖 | E1、E2、E3、E4、E5、E6、E8、E9、E10、E11 | 5 | 5 | 4 |
| Mermaid 變圖片 | 給寫文章和簡報的人：貼一張圖的原始碼，存成 PNG | E3、E7 | 4 | 5 | 2 |
| 圖的健檢 | 給管文件的人：掃整個資料夾，列出畫不出來和太小的圖 | E1、E2 | 3 | 4 | 3 |

## 為什麼選它

多數來源卡在同一件事：文件要交 Word，圖卻變成原始碼、壞掉或太小。Pele 能照紙的寬度重排，weavon 能在瀏覽器裡做 Word 檔，接起來就能一次解決。

## 原型不做

- 在 Word 裡直接改圖
- 上傳文件引用的照片
- 接上 Google 文件
- 帳號
- 雲端存檔
