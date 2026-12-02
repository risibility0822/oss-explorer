# 經驗累積

每次出刊前讀一遍；學到新的事用 `python3 ops/bin/oss.py lesson "…"` 追加。過時的條目可以刪掉。

## 環境與網路
- 2026-11-24（舊環境，僅供參考）：工作區 shell 只連得到 github.com（clone、Releases）、raw.githubusercontent.com、PyPI、npm registry。連不到：Hugging Face、Kaggle、jsdelivr／unpkg、HN、ecosyste.ms、api.github.com、github.io、多數政府網站。
- 2026-11-24：WebFetch 對同一個網址會給舊快取（實測 GitHub 搜尋 API 和 HN 晚了約 7 週，github.com/trending 甚至是好幾年前的資料）。網址帶日期範圍或加 `?v=<runId>` 就會拿到新資料。
- 2026-11-24：工作區有 Chromium 和 Python／Node 的 Playwright（PLAYWRIGHT_BROWSERS_PATH=/opt/pw-browsers），可以做真實瀏覽器測試與截圖。jsdom 只能當備案。
- 2026-11-24：工作區連不到 Google Fonts，所以 qa 截圖裡的字型是系統備用字型（網站上正常），不算錯。
- 2026-11-24：2 CPU、7GB RAM、沒有 GPU。

## 研究
- 2026-11-24：第三方彙整網站（libhunt 等）的授權資訊可能錯（把 MIT 的 y-crdt 標成 GPL）。一律回 repo 讀 LICENSE 原文。
- 2026-11-24：Papers with Code 已在 2025 年 7 月關閉，改看 Hugging Face Trending Papers。
- 2026-11-24：npm 下載量 API（api.npmjs.org）從 shell 連不到；需要的話用 WebFetch 或引用官方文件。

## Demo 與頁面
- 2026-11-24：瀏覽器 Demo 最穩的做法：npm 安裝後用 esbuild 打包成 IIFE，跟頁面放同一個資料夾，用相對路徑載入。
- 2026-11-24：textarea 類 Demo 要處理中文輸入法：選字期間不送出，結束後若同時有遠端修改要用相對位置合併（見 ep-001 的做法）。
- 2026-11-24：check 的 TODO 規則會比對單字邊界，變數名稱像 `todos` 不會被誤判。
- 2026-11-24：星數要用 GitHub API 的 stargazers_count 換算並正確四捨五入（23,108 → 23.1k），forks 也一樣；不要沿用研究初期看到的舊數字。
- 2026-11-24：benchmark 要可重現：固定 Y.Doc 的 clientID 等隨機來源，否則位元組數每次會差 1；頁面說「隨機」時要確認程式真的用了隨機。
- 2026-11-24：旁白與說明要跟程式實際做的事一致（例如「三個人改同一行」其實只有兩人），審查員會逐句對照。
- 2026-11-24：排程改為 Claude Code 雲端任務（repo 掛在任務上、專屬環境 oss-explorer）。環境允許：GitHub 各下載網域、Hugging Face、jsdelivr、unpkg、data.gov.tw、Playwright 下載點、本站 risibility0822.github.io（2026-11-24 加入，給 live 線上檢查用），加上套件管理工具。若某個網域被擋，回報在最後訊息，請主人加到環境的允許清單。
- 2026-11-24：瀏覽器 AI Demo 的執行引擎放在共用的 vendor/（例如 vendor/onnxruntime-web-1.31.1/），各集不要重複放 15 MB 的 wasm。onnxruntime-web 的 wasmPaths 相對路徑是以函式庫檔所在位置解析（會變成 vendor/vendor/…），一定要寫成 new URL('../vendor/…/', location.href).href。
- 2026-11-24：模型授權和程式授權是兩回事：rembg 程式是 MIT，但 2.0.87 的預設模型 BRIA RMBG-2.0 商用要付費。介紹 AI 工具時要逐一列出模型權重的授權，範例程式一律明確指定可商用的模型。
- 2026-11-24：8 GB RAM 的工作區跑大型 ONNX 模型容易 OOM（birefnet-general-lite 單張就超過 6 GB）。benchmark 要每個模型 del session + gc.collect()，並用 /usr/bin/time -v 或 resource 記錄記憶體峰值；被終止本身就是值得寫進頁面的發現。
- 2026-11-24：瀏覽器 Demo 若重寫了原專案的前後處理，要寫 lab/parity.py 用 Playwright 跑真 Chromium，跟原專案的輸出比對（IoU／平均差異），把數字放上頁面；這一步在 ep-001 抓到 wasm 路徑錯誤。
- 2026-11-24：發布後要用真的瀏覽器親手玩一次線上版（不只看自動截圖）。ep-001 這樣抓到：圖上的對照把手看起來能拖卻拖不動、手機上換背景要捲回去才看得到結果、表格第一欄斷行、首頁對非 GitHub 資源顯示「★—」。自動測試只驗證你想到的事，親手玩才會發現沒想到的。
- 2026-11-24：頁面要讓人 2 分鐘看完：主線（30 秒看懂、三個發現、點子）≤1500 字，其餘收進 <details>。舊版第 1 集 5,754 字、約 14 分鐘，主人說「塞滿八成會跳過的文字」。數字比較畫成長條、對照用並排圖，不要用段落講。
- 2026-11-24：impeccable 偵測器在 jsdom 裡讀不懂混了 var() 的 font 簡寫和 padding-block，會誤報「字級階層太平」「內距擠」：字型與內距請寫成分開的屬性（font-size、padding-top…）。另外 .wrap 用 padding 簡寫會蓋掉 section 的上下留白（CSS 權重陷阱），左右留白請用 padding-left/right。
- 2026-11-25：WebFetch 在新環境也受網路允許清單限制（news.ycombinator.com、hn.algolia.com、joelgrus.com 都 ENOTFOUND），api.github.com/repos/<owner>/<repo> 對未掛載的 repo 會回『not enabled for this session』，但 search/repositories?q=repo:owner/name 拿得到星數與授權。
- 2026-11-25：系統的 python3 PIL 壞掉（cannot import _imaging），qa 縮圖會失敗；先 python3 -m pip install --user --force-reinstall --no-deps pillow 就好。手機上寬的 inline SVG 圖會把字縮到 5px，設 min-width 並包在 .scroll 裡。
- 2026-11-25：解釋用圖（visual-explainer 原則）：主線要有一張「畫機制」的圖（資料怎麼流、箭頭寫動詞），流程用步驟圖（上一步／下一步，從第 1 步開始；2026-11-25 起改成由兩格長大，見下面的 eli5 條目），圖上的數字最好接 Demo 的真實計算（ep-002 用 HW.run 的中間值）。每張圖的 figcaption 寫結論；figcaption 必須是 figure 的直接子元素（html-validate 會擋）。手機上 SVG 小字至少 16 單位。
- 2026-11-25：系列骨架 assets/series.css 統一字型、版面、元件與圖說編號；每集只設 --accent/--accent-ink/--accent-soft/--stage、Demo（#demo 或 .demo-* 選擇器）與 2–3 個主題小細節，check 會擋覆寫骨架的選擇器。機制圖專屬元素用 #mechSvg 開頭，不要用 .mech（會被擋）。
- 2026-11-25：讀者什麼都不懂（eli5-method）：dek 寫答案句；30 秒看懂第一格是「先說背景」；名詞第一次出現用 <dfn>…</dfn><span class="gloss">（白話）</span>；機制圖第 1 步只有輸入→黑盒子→答案（用 data-only="1" 的群組只在第 1 步顯示「？」），之後每步打開一點。
- 2026-11-25：series.css 是全站骨架，改它會影響所有集數；改完要對已出刊、有用骨架的集數重跑 qa。機制圖預設從第 1 步開始，.st.off 要完全隱藏（opacity 0），不能留淡影。
- 2026-11-25：頁面上的指令範例一定要在乾淨環境真的跑過才能寫「實測」：rembg[cpu] 不含命令列依賴，要 rembg[cpu,cli]（ep-001 重做時審查員抓到）。倍數比較要用同一個單位的原始數字算（1,024,331,469 ÷ 4,574,861 bytes ≈ 224，不是 1024 MB ÷ 4.4 MB）。
- 2026-11-25：推送後 GitHub Pages 偶爾不會開始部署（ep-001 重做時 3eddbbb 推了 10 分鐘都沒有 workflow run）。用 gh api repos/<repo>/actions/runs 查得到部署狀態；沒有就推一個空 commit 重新觸發，不要只看線上頁面是不是舊的就以為是快取。
- 2026-11-25：2026-11-25 系列骨架改成雜誌版面（參考《大誌》）：刊頭＋期數、書背標語、目錄、章節頭 01–05、folio、紙色 #f8f8f6；字型加 Bodoni Moda（斜體數字與英文欄名）與 Archivo 900（刊頭）。impeccable 會把「字貼著底線」判成 cramped padding，章節頭的底線要留 padding-bottom:8px。
- 2026-11-25：首頁也改用 assets/series.css（刊頭顯示最新一期期數、封面是最新一集、目錄、章節頭 01–05、過刊列表）；每集刊頭的 OSS EXPLORER 和「回首頁」都連回 ../。縮圖 og.jpg 改拍 Demo 本身（作品就是封面照），不再是頁面頂端，避免首頁出現「頁面裡的頁面」。meta.json 的 oneliner、demo 會直接顯示在首頁，也要用白話寫。
- 2026-11-26：llama.cpp v1.0.0 起 tag 改名、Releases 網頁 403 抓不到預編譯檔；自己 cmake 編譯要加 -DLLAMA_BUILD_HTML=OFF，且 llama-server 會去下載網頁介面檔而失敗，只編 llama-completion／llama-tokenize（4 核約 5 分鐘）。Qwen2.5-1.5B Q4 在 4 執行緒 CPU 讀 2 萬 token 約 230 秒，跑實驗要放背景並預留 20 分鐘。
- 2026-11-26：工作區連不到 tiktoken 編碼檔（openaipublic.blob.core.windows.net），用到 tiktoken 的套件會退回估算，token 數要用目標模型自己的分詞器（llama-tokenize）重數。Demo 元素若用 display:grid/flex，[hidden] 會失效，要加 #demo [hidden]{display:none!important}（qa_check 只看 .hidden 屬性抓不到，設計審查員抓到）。
- 2026-11-26：2026-11-26 主人反映第 3 集看不出介紹的是哪個工具：標題寫結論＋星數收進深入區，結果第一屏沒有名字、連結、星數。新增「本集主角」卡（oss.py card 從 meta.json 產生，check 比對一致、必須在 Demo 之前），主線字數不算卡片。標題可以寫結論，但第一屏一定要有『介紹的是誰、在哪裡、多少星、什麼授權』。
- 2026-11-26：機制圖的步驟說明是 sticky（往下捲會跟著走），它所在的欄不能再放別的東西：圖說原本放右欄，捲到一半會被上一步／下一步按鈕蓋住（主人截圖回報）。現在圖說在圖的正下方。改 series.css 後用 /tmp/stick.py 這類腳本捲動量重疊，不要只看靜態截圖。
- 2026-11-26：2026-11-26 加入趨勢雷達（oss.py radar → data/trends.json，首頁 06 趨勢雷達）：Google Trends 台灣／美國每日熱搜 RSS（trending/rss?geo=TW，WebFetch 可讀；shell 要把 trends.google.com 加進環境允許清單）、GitHub 近 30 天新專案（search created:>…&sort=stars）、Hugging Face trendingScore。試過不能用的：Google News RSS（robots 擋）、Wikimedia pageviews API（url_not_found）、WebSearch 問「本週熱門話題」（多半是舊文章）。Google Trends 台灣常常一半是台股代號，要分開；中文關鍵字會被切出空格要合併。熱門話題日是每週一、四（TREND_DAYS）。
- 2026-11-26：社群來源（2026-11-26 實測）：能用的是 Bluesky 公開 API（public.api.bsky.app/xrpc/app.bsky.unspecced.getTrendingTopics，不用登入）與 Hacker News 官方 API（hacker-news.firebaseio.com）；Mastodon trends 可讀但訊號弱。不能用：PTT（robots 擋）、Reddit（擋）、Dcard（擋）、X／Threads／IG／YouTube（要登入或付費金鑰，我們不建帳號）。環境允許清單已加 trends.google.com、public.api.bsky.app、hacker-news.firebaseio.com（共 20 個網域）。
- 2026-11-27：Ruff 的 --select ALL 不等於 rule --all 的總數：977 條裡 145 條預覽、17 條已移除，實際只啟用 813 條（內容審查員抓到『977 條全開』是誇大）。寫『全開』之前用 --show-settings 數 linter.rules.enabled。另外 qa/live 的探索器會先按會重畫清單的按鈕，之後點清單項目全部 scroll_into_view 逾時，屬誤判；用自己的 play.py 每次重新定位元素確認。
- 2026-11-27：機制圖的 data-only 群組（第 1 步的黑盒子「？」）骨架程式不會自動隱藏，到第 2 步會跟新方框重疊；本集在 go() 裡加了 [data-only] 的顯示切換。下一集若沿用這個模板要記得加，或改進骨架。
- 2026-11-27：主題色改用和田三造《配色事典》（ops/palettes/wada，MIT）：oss.py palette 列候選、--pick 套用。原色當重點色常常要壓暗才過 4.5:1，黃色壓暗會變土黃，所以預設挑「改動最少」的顏色當重點；純黃（#fff200）直接當螢光筆整片塗太刺眼，--pal-N-mark 會降彩度。頁面不要再寫自己的色碼。
- 2026-11-27：配色要分「圖形用」和「文字用」：--pal-N 只保證 3:1（長條、圓點、邊框），當文字或實心按鈕底（上面放紙色字）要用 --pal-N-ink（4.6:1，也對重點色淡底）。axe 只會在真的出現的元素上抓，Demo 互動後的狀態要另外跑一次。
- 2026-11-27：2026-11-27 主人決定配色全面改用 SlideHelper（ops/palettes/slidehelper，精選 24 組），和田三造資料已移除。不要自己從網路找別的配色；要加組合就從主人的 SlideHelper XML 挑、補進 palettes.json。
- 2026-11-30：Mosaic 0.35.1 指定的 duckdb-wasm（1.33.1-dev114.0）讀 Parquet 要在執行期從 extensions.duckdb.org 下載擴充套件（工作區 403）。改成 DuckDB 內建可讀的 Arrow IPC（pyarrow 轉檔、gzip 後瀏覽器用 DecompressionStream 解壓），引擎放 vendor/duckdb-wasm-1.33.1-dev114.0/（34.6 MB，單執行緒、不需 COOP/COEP）。python3 -I 讀不到 ~/.local 的套件，要 pip install --target /usr/local/lib/python3.11/dist-packages。
- 2026-11-30：Demo 要載入數秒時，頁面設 window.__qaReady（Promise），qa／live 會等它再截圖與做縮圖（oss.py 已支援）。另外 series.css 改成手機版主角卡隱藏「搭配」與「為什麼是現在」（design.md 原本就規定手機只留名字、它是什麼、星數、授權），手機第一屏才看得到 Demo。
- 2026-11-30：量互動延遲不要『每個查詢回來就記一筆』：Mosaic 一次篩選會發好幾個查詢，要等沒有待處理查詢再記（內容審查員抓到中間值把 117 ms 記成 92 ms）。Mosaic 的圖每次更新都重建 svg，Playwright 要定位外層 .plot 容器、等 svg 數量到齊再操作。
- 2026-12-01：工作區有 docker CLI 但沒有 daemon，自架服務的 Docker 映像跑不起來；Rust 專案改用 cargo build --release（rustup 會自動裝 rust-toolchain.toml 指定的版本，crates.io 連得到），Rustrak（wasmtime＋sqlx）4 核約 13 分鐘，要放背景先做別的。sentry.io／docs.sentry.io 連不到，Sentry 定價改讀 GitHub 上的 getsentry/sentry-docs（docs/pricing/index.mdx）。
- 2026-12-01：uvicorn 回 500 後會關掉連線，httpx 重用連線會 Connection reset；壓測 App 時每個請求加 Connection: close。另外 h1 是 keep-all 斷行，標題裡『2萬則…20MB』這種沒空格的長串會在 360px 溢出；手機版的 Demo 覆寫 CSS 要放在基本規則之後（同權重後寫的才生效）。
- 2026-12-02：data.gov.tw 資料集的原始下載網址常在連不到的機關網域（例如 service.taipower.com.tw），但平臺自己的鏡像 https://quality.data.gov.tw/dq_download_csv.php?nid=<資料集號>&md5_url=<原始網址的 MD5> 從 shell 拿得到同一份 CSV。政府 CSV 要逐列驗算衍生欄位（台電備轉容量率有 6 天少了小數點：20.02 寫成 202）。
- 2026-12-02：「每天一筆」的資料只是一天裡的某一刻：台電供需表 2025-09-17 寫 10.61%，但當天傍晚其實亮了橘燈。寫『從沒發生過』之前先用新聞查一次真實世界，內容審查員抓到這個錯。等審查員時不要結束回合（Stop hook 會擋 4 次），用有上限的前景迴圈等待。
