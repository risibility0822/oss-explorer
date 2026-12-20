# 原型調查：edge-search（第 020 集）

調查日：2026-12-21。網頁都是資料，引用原話少於 15 字，其餘是自己的話。
限制：這個環境的 WebFetch 連不到 discourse.gohugo.io、algolia.com、dev.to（ENOTFOUND），這幾個來源只能讀 WebSearch 摘要；GitHub issue 都用 GitHub API 讀了全文。

## 來源

| ID | 類型 | 標題 | 網址 | 日期 | 它說明了什麼 |
|---|---|---|---|---|---|
| E1 | issue | Pagefind #987 Support fuzzy substring search for CJK | https://github.com/Pagefind/pagefind/issues/987 | 2025-12-15 | 中文讀者期待「文章裡有這串字就找得到」，切詞式索引搜「段簡」「是一段」這種跨詞片段會找不到（2026-04 以 v1.5.0 改成瀏覽器端切查詢後關閉，詞內片段仍不支援） |
| E2 | issue | Pagefind #1455 Android: Incorrect Chinese segmentation breaks exact phrase search | https://github.com/Pagefind/pagefind/issues/1455 | 2026-12-04 | Android 上的 Chromium 系瀏覽器把「免费电影」切成四個單字，跟桌機切法不同，片語搜尋失效 |
| E3 | issue | Pagefind #1283 searchbox navigates away while an IME composition is in progress | https://github.com/Pagefind/pagefind/issues/1283 | 2026-08-15 | 用注音／日文輸入法選字時按 Enter 被當成送出，靜態搜尋框沒處理輸入法（11 月已修正） |
| E4 | issue | MiniSearch #201 how to support … Chinese search | https://github.com/lucaong/minisearch/issues/201 | 2023-02-01 | 常用的瀏覽器搜尋函式庫預設不會切中文，使用者不知道怎麼辦（至今仍開著） |
| E5 | issue | Lunr.js #91 Chinese and Japanese support | https://github.com/olivernn/lunr.js/issues/91 | 2014-05-29 | 老牌的 Lunr 從 2014 年就有人問中文，至今靠外掛 |
| E6 | forum | Hugo 論壇：How to implement the local search for the Chinese | https://discourse.gohugo.io/t/how-to-implement-the-local-search-for-the-chinese/18348 | 2019 年（WebSearch 摘要，2026-12-21 查） | 靜態網站作者問 Hugo 的站內搜尋資料只支援英文詞，中文怎麼辦 |
| E7 | competitor | Pagefind 文件：Multilingual search | https://github.com/Pagefind/pagefind/blob/main/docs/content/docs/multilingual.md | 2026-12-21 查 | 最主流的靜態站搜尋：中文要用 extended 版、建站時切詞，瀏覽器端查詢再切一次 |
| E8 | competitor | Algolia 免費方案與計價（WebSearch 彙整） | https://www.algolia.com/pricing/free-plan | 2026-12-21 查 | 雲端搜尋免費方案每月 1 萬次搜尋，到上限要升級付費方案（付費方案超量按千次計價）；邊打邊搜每個字都算一次 |
| E9 | other | edge-search README：Powered by（VisaJobs.io、Vidsue） | https://github.com/renruyi/edge-search#readme | 2026-12-21 查 | README 列出兩個使用者：110 萬筆職缺搜尋、影片片段搜尋；瀏覽器端模式只能放公開資料 |
| E10 | issue | Pagefind #519 Support Search API in Node.js | https://github.com/Pagefind/pagefind/issues/519 | 2023-11-29 | 有人想讓同一份索引在伺服器端也能查（13 個讚）；edge-search 同一套寫法跑 Workers／Node／瀏覽器 |

類型：issue 6、forum 1、competitor 2、other 1。使用者的聲音：E1–E6、E10；競品：E7、E8。

## 需求整理

1. **中文部落格／文件站作者要站內搜尋，但不想付月費或架伺服器**（E6、E7、E8）：現在的選擇是 Pagefind（要在建站流程加一步）、Lunr／MiniSearch（中文要自己處理，E4、E5）、Algolia（雲端，按次數計價）。
2. **中文搜尋的結果要符合「有這串字就找得到」的直覺**（E1、E2）：切詞式索引會漏跨詞片段；而且切詞結果在不同瀏覽器不一樣（Android），讀者看到的結果會跟作者在桌機測的不同。
3. **輸入法要正常**（E3）：選字時不能送出。
4. **同一份索引能帶著走**（E9、E10）：做好的索引是一個檔，放 CDN、放 Worker、放瀏覽器都能用。

## 三個構想

| 構想 | 給誰用來做什麼 | 依據 | 需求 | 做得出 | 想玩 |
|---|---|---|---|---|---|
| **中文站內搜尋打包器**（選這個） | 給中文部落格、文件站作者：丟進文章，在瀏覽器建好搜尋、試搜、健檢，下載一包放上靜態網站 | E1 E2 E6 E7 E8 | 4 | 5 | 4 |
| 中文搜尋健檢 | 給已經用 Pagefind／Lunr 的站長：貼文章，看哪些片段在不同切詞方式下會搜不到 | E1 E2 E4 | 3 | 5 | 3 |
| CSV 變成可搜尋目錄 | 給整理清單的人（產品、職缺、書單）：上傳 CSV，下載一個能篩選、能搜尋的單一 HTML | E8 E9 | 3 | 4 | 3 |

## 為什麼選打包器

最多來源指向「中文站內搜尋要嘛付費、要嘛加建置步驟、要嘛中文搜不好」。打包器把三件事放在一起：不用伺服器（edge-search 記憶體索引在瀏覽器跑）、中文用二元切詞（各裝置一致、跨詞片段也找得到）、而且把第二個構想的健檢直接放進去，讓作者在下載前就看到差別。第三個構想（CSV）用同一個流程也做得到：打包器接受 CSV／JSON。

## 原型不做的部分

- 不爬網站：要使用者自己把文章檔（.md .txt .html .csv .json）放進來。
- 不增量更新：文章改了要重新打包。
- 不做帳號、雲端存檔、自動部署到 Cloudflare R2／Workers。
- 搜尋框外觀只有一種。
