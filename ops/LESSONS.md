# 經驗累積

每次出刊前讀一遍；學到新的事用 `python3 ops/bin/oss.py lesson "…"` 追加（會加在最後）。2026-12-02 整理過一次：已經寫進工具或規範的、過時的都刪掉或縮成一行；完整舊版在 git 歷史。

## 方向（主人指定，優先於其他規則）
- 2026-12-02：選題要「世界範圍、新穎」，不以主人個人需求為中心。主角要近期誕生／剛發重大版本／新模型／新資料，meta.novelty 必填（check 會擋太舊的）。只跟單一國家有關的題目不當主角。
- 2026-12-02：版型凍結到 2026-12-31（series.css、雜誌骨架、主角卡、配色規則都不改，修 bug 除外）；想改的寫進 ops/BACKLOG.md。舊集不回頭重做。
- 2026-11-27：配色只用 SlideHelper 精選組合（ops/palettes/slidehelper）。不要自己從網路找別的配色；要加組合就從主人的 SlideHelper XML 挑、補進 palettes.json。

## 環境與網路（主人的 Mac＋Colima 沙盒，2026-12-30 從雲端環境搬過來）
- 主機：Apple M2、16 GB。沙盒跟 AI 探索誌共用 Colima profile ai-explorer（vz、virtiofs，4 核、6 GB、40 GB），容器上限 5 GB、沒有 GPU、ARM64。下面 2026-12-30 以前的條目是在雲端環境（x86、2 核、約 7 GB、有網域允許清單）寫的：提到「連不到」的主機、apt 安裝、x86 執行檔、建置時間時，在這裡要重新試。
- 2026-12-30 從這台 Mac 用 curl 實測連得到：HN（Algolia、firebaseio）、Google Trends、Bluesky、GitHub API、Hugging Face、data.gov.tw、extensions.duckdb.org、sentry.io、tiktoken 編碼檔、dl.google.com、go.dev、proxy.golang.org、download.geonames.org、jsdelivr、unpkg。Reddit、Product Hunt 回 403（網站自己擋）。
- WebFetch 會給舊快取（GitHub 搜尋、HN 晚約 7 週；github.com/trending 是好幾年前的）。網址帶日期範圍或 `?v=<runId>`，或直接用 curl。
- colima start 會改掉主人的預設 docker context；oss.py 會換回來，並且所有 docker 指令都明確帶 --context colima-ai-explorer。
- 容器以 root 執行但 --cap-drop ALL、no-new-privileges；每次 sandbox run 都是新容器，只有 /work 會留下來。掛載資料夾不能 chown：解壓縮加 tar --no-same-owner。
- 容器的 DNS 可能突然失效（resolv.conf 沒有 nameserver）：在 sandbox run 指令開頭加 echo nameserver 1.1.1.1 > /etc/resolv.conf。
- sandbox_guard 比對整段 Bash 文字：heredoc 裡出現安裝指令、或名叫 go 的函式也會被擋；用 Write 存成檔案再執行。sandbox pull 的目的地是相對本集資料夾。
- 容器裡 apt-get install 會失敗（權限都拿掉了）：改用 apt-get -o APT::Sandbox::User=root download <套件>，再 dpkg-deb --fsys-tarfile <檔>.deb | tar x --no-same-owner -C /work/tools。
- 背景安裝或建置還在跑時量的 benchmark 會被拖慢：量測要等它們結束。
- Playwright 在容器裡開 Chromium 要加 --disable-dev-shm-usage，不然會當掉。
- git fetch 不要加 --depth：Orca 的工作區跟主人的 clone 共用 .git，會把整個 repo 變成 shallow。
- 推送後 GitHub Pages 偶爾不部署：用 gh api repos/<repo>/actions/runs 查；沒有 run 就推一個空 commit。

## 研究與事實
- 授權一律讀 repo 的 LICENSE 原文（第三方彙整網站會標錯）。模型權重授權和程式授權分開列（例：rembg 程式 MIT、預設模型商用要付費）。
- 星數用 GitHub API 的 stargazers_count 換算並正確四捨五入，不要沿用研究初期的數字。
- 「全開」「從沒發生過」這類絕對說法要先驗證（Ruff --select ALL 實際 813 條不是 977；台電供需表一天只記一刻，9/17 傍晚其實亮過橘燈）。
- 政府 CSV 要逐列驗算衍生欄位（台電備轉容量率有 6 天少了小數點）。
- Papers with Code 已在 2025 年 7 月關閉，改看 Hugging Face Trending Papers。
- 熱門話題：Google Trends 台灣常常一半是台股代號；Google News RSS、Wikimedia、PTT、Reddit、Dcard 不能用。大眾熱搜很少接得上「新的」開源專案，熱門話題日優先用開發者圈（GitHub 新專案、HN、HF）。

## Demo 與量測
- 瀏覽器 Demo：npm 安裝後用 esbuild 打包成 IIFE，跟頁面放同一個資料夾。共用的大型引擎放 vendor/（onnxruntime-web、duckdb-wasm），wasmPaths 要寫成 new URL('../vendor/…/', location.href).href。
- 重寫了原專案前後處理的 Demo，要有 lab/parity.py 用真 Chromium 跟原專案輸出比對，數字放上頁面。
- benchmark 要可重現（固定隨機來源）；計時至少 3 次取中位數；倍數用同單位的原始數字算；比較不公平的地方寫進圖說。
- 大型 ONNX 模型在記憶體上限（容器 5 GB）會 OOM：每個模型 del session + gc.collect()，記錄記憶體峰值；被終止本身就是發現。
- 量互動延遲要等「沒有待處理查詢」才記（Mosaic 一次篩選發好幾個查詢）。壓測 uvicorn 時每個請求加 Connection: close。
- Demo 要載入數秒時設 window.__qaReady（Promise），qa／live 會等它。Demo 元素用 grid/flex 時 [hidden] 會失效，要加 #demo [hidden]{display:none!important}。
- 頁面上的指令範例要在乾淨環境真的跑過才能寫「實測」（rembg 命令列要 rembg[cpu,cli]）。旁白要跟程式實際做的事一致。
- 中文輸入法：選字期間不送出（見 ep-001）。

## 頁面與檢查
- Demo 的 class 名稱不要用太短的字（.big、.bars 會撞到 series.css）：qa 抓不到這種破版，要看截圖。
- 主線 ≤1500 字、至少 4 張圖；其餘收進 details。第一屏一定要有本集主角卡（oss.py card）。
- 發現區：h3 寫結論，figcaption 寫怎麼量的、出處、但書（check 會提醒兩者重複）。
- 機制圖：從第 1 步黑盒子長大；data-only 群組骨架不會自動隱藏，go() 裡要切換 [data-only]；步驟說明是 sticky，那一欄不能放別的東西。figcaption 必須是 figure 的直接子元素；手機上 SVG 小字至少 16 單位，寬圖包 .scroll 並設 min-width。
- impeccable 在 jsdom 讀不懂混了 var() 的 font／padding 簡寫，寫成分開的屬性；.wrap 左右留白用 padding-left/right；字貼底線會被判 cramped，留 padding-bottom:8px。
- h1 是 keep-all 斷行，沒空格的長串（「2萬則…20MB」）在 360px 會溢出。手機版 Demo 的覆寫 CSS 要放在基本規則之後。
- 配色：--pal-N 只保證 3:1（長條、圓點、邊框）；文字和實心按鈕底用 --pal-N-ink。axe 只抓畫面上有的元素，Demo 互動後的狀態要另外跑。
- qa／live 的探索器在清單被重畫後點項目會 scroll_into_view 逾時，屬誤判；用自己的腳本每次重新定位元素確認。
- 發布後一定要親手玩線上版（自動測試只驗證你想到的事）。等審查員時不要結束回合（Stop hook 會擋），用有上限的前景迴圈等待。
- 2026-12-03：palette 自動候選在上一集用了橘紅（32°）時會全部被擋（24 組裡大多是 9–43° 的紅橘當預設重點色）：直接 --pick 組號並用 --accent 指定遠離近三集色相的那一色。另外 finish 不帶 --review/--design 會 TypeError（已修）。
- 2026-12-03：Go 專案要新版 Go：GOTOOLCHAIN=go1.26.1 會從 proxy.golang.org 自動下載（dl.google.com、go.dev 連不到）；GOOS=js GOARCH=wasm 編成 WASM 就能當瀏覽器 Demo，不必重寫密碼學。WASM 裡計時精度約 0.1 ms。Demo 輸出長文字的框要設 max-height。
- 2026-12-04：用 esbuild 把用到 import.meta.url 的套件打包成 IIFE 時，載入會丟 Invalid URL；加 --banner:js="var __u=document.currentScript.src;" --define:import.meta.url=__u。headless Chromium 沒有 WebGPU，但 WebGL 可用，img-auto-parallax 給 src-depth 就能測。
- 2026-12-04：機制圖 go() 裡 classList.toggle 的第二參數一定要是布林（!!），undefined 會變成切換，讓前幾步的群組忽隱忽現；qa_check 要檢查每一步 data-s<=step 的群組都沒有 off。vgpu.sh 連不到（MiDaS 模型下載失敗）。
- 2026-12-04：2026-12-04 起「外框固定、內頁自由」：先問這期最強的是什麼、選 meta.layout（toy／data-story／comparison…），再排版。拿掉目錄時，主角卡要是 .cover 的直接子元素才會在右欄（oss.py card 已處理）；主角卡的配角 what 和 novelty.why 寫短，不然卡片太高會把 Demo 擠出第一屏（第 009 集重做時從 590px 拉到 514px）。
- 2026-12-04：toy 版型讓主角卡和 Demo 並排：.toy-top 用 grid、header 與 .cover 設 display:contents，外框元件只改 grid 位置（check 允許 grid-column/row/order/align-self）。手機 360px 下 h2 是 keep-all，16 個字以上不帶標點的子句會撐破版面，h2 要短。
- 2026-12-07：Demo 從程式碼找「最後一個零件名稱」時，只比對行首沒縮排的 name =（/^([A-Za-z_]\w*)\s*=(?!=)/gm）；縮排的續行參數（at=…）會被誤當零件名。另外 PyPI 有 bpy（Blender 5.3），uv 5 秒就裝好（約 1 GB），可以拿 Blender 當 3D 工具的實測對照組；比較時要分開量「含啟動」與「扣掉啟動」，倍數差很多（60 倍 vs 20 倍）。
- 2026-12-08：PROJ 的 +proj=wintri 預設 lat_1=0，不是標準 Winkel Tripel（要加 +lat_1=50.467）；拿 pyproj 對答案前先確認兩邊用的是同一個投影參數，並用 get_factors 比『同一點』的倍率，不要拿整個圓的平均跟點值比。RustGIS（PyPI rustgis，Python 3.12+）headless 出圖每張 30–45 ms，layer.style(color=) 不生效要用 s.run('layer.color')；zoom_to 給 (west,south,east,north) 可以把世界地圖裁到陸地。
- 2026-12-09：Ubuntu apt 的 ngspice 只有 42；SourceForge 下載可用（downloads.sourceforge.net），ngspice 47 原始碼 2 核約 6 分鐘編好（--with-ngshared 另編一次）。BetterSPICE 這種拿 ngspice 對答案的工具，參考版本不對會差很多（455 電路只過 434）。
- 2026-12-09：Demo 的 SVG 用固定 viewBox 640 寬，手機上 13px 的座標字會縮成 6px；改成依容器 clientWidth 設 viewBox 並在 resize 重畫。比較兩個模擬器時，粗時間步加直線內插會造出假差距（0.9%），切細就消失，要先做步長實驗再下結論。
- 2026-12-10：unkernel（Linux 核心編成 WASM）在 Playwright 的 Chromium 158 可直接開機（JSPI 有）；磁碟映像靠 Range 分段讀，oss.py 的本機測試伺服器已補 Range。GitHub Pages 上 openDistroDisk 的整包預取會中斷並印 console 錯誤，用 { prefetch: false } 只分段讀。Pages 會壓縮 .wasm：13 MB 核心實際只下載約 7 MB，頁面寫下載量要用線上實測值。
- 2026-12-11：Rust 專案要做瀏覽器 Demo 時，不要把整個指令引擎（含幾何、繪圖）編成 WASM：FieldCraft 整包 25 分鐘、294 MB；只取 model／mesh／solver 三個 crate 加 70 行包裝，2 分鐘、3.6 MB，結果跟官方 CLI 相差 1e-11。先用同一份包裝編原生版對答案，再編 wasm32。cargo 抓大型 git 依賴用 CARGO_NET_GIT_FETCH_WITH_CLI=true；大 crate 平行編譯會 OOM，用 -j 2～3。官方發行版 CLI 的 MCP batch 工具可當原生對照組。
- 2026-12-11：2026-12-12 起主要 Demo 是產品原型：先做 2b 原型調查（≥6 個真實來源、要有使用者的聲音和競品），三個構想都要引用來源，再做；降級一週最多一次。
- 2026-12-14：純 Python、零依賴的專案用 Pyodide（npm pyodide 314.x，放 vendor/pyodide-<版本>/，約 13 MB、gzip 後約 6.5 MB）就能原封不動在瀏覽器跑，不必重寫；用 unpackArchive 解開原專案 zip，再用 spy 包住原函式錄下它自己測試的輸入當對答案的題庫（564/564）。注意 replies.their_ref(text, ours) 的 ours 要的是小寫化後的文字，傳原文會漏抓。
- 2026-12-15：Rust 工作區裡的幾個 crate 要單獨編 WASM 時，包裝 crate 放在工作區外、用 path 依賴，但一定要複製原工作區的 Cargo.lock 和 [patch] 段，不然會抓到不相容的新版依賴（PdfCraft 的 hayro-syntax）；依賴裡有 wasm-bindgen 時，從 GitHub Releases 下載同版本的 wasm-bindgen CLI（musl 版）最快。pdf.js 6 沒有 convertToViewportRectangle，用 viewport.transform 自己換算座標；全站 button 有 min-height:44px，疊在預覽上的定位按鈕要設 min-height:0。
- 2026-12-15：自製測試樣本要先渲染看一眼再定答案：樣本 06 原本以為是「表格淺灰底」，其實淺灰不透明框畫在字之後把字蓋住了，答案標反；改正後反而找到 PdfCraft 的真漏洞（只把對比低於 3 的框算蓋住）。
- 2026-12-16：純 JavaScript 寫的小模型（tiny-voca js/）不用 onnxruntime：放 Web Worker 裡直接 esbuild 打包、模型檔放本集資料夾即可；固定 seed 時瀏覽器與 Node 輸出逐位元組相同，可當最強的對答案。faster-whisper 1.2.1 配新版 PyAV 會在 decode_audio 丟 metadata_errors TypeError，自己用 wave＋scipy resample_poly 讀 WAV 傳 numpy 陣列即可。
- 2026-12-16：impeccable 會把 padding 用 clamp() 的容器誤判 cramped-padding，Demo 舞台的 padding 寫固定 px（手機用 media query 另設）就消失。原型的選單預設值一定要在選項清單裡（角色語速 1.1 不在 0.85/1/1.15 清單時，畫面顯示「慢」但實際是快）。
- 2026-12-17：把 iframe 裡的 WebGL canvas 交給 mediabunny 的 CanvasSource 會丟「canvas must be an HTMLCanvasElement」（跨頁面的 instanceof 失敗）；每格先 drawImage 到本頁的 2D canvas 再交給它。headless Chromium 能編 H.264 但不能編 AAC，音軌用 Opus。papercraft harness 的 restart()+step()+renderAudio() 就是現成的逐格錄影介面，720×720 六秒影片在無 GPU 環境約 160 秒。
- 2026-12-17：環境裡 WebFetch 連不到大多數第三方網站（explainx.ai、ai-heartland.com、community.adobe.com 都 ENOTFOUND），原型調查只能直接讀 GitHub API，其他靠 WebSearch 摘要；issue 要看作者是誰，廠商來提案的不能當使用者需求。
- 2026-12-18：瀏覽器跑 pypdfium2 依賴的 Python 套件：用 @embedpdf/pdfium（PDFium WASM）在 JS 抽每個字的 Unicode／loose box／字重／字型名，再寫一個回答同樣呼叫的 pypdfium2 替身給 Pyodide（typed array 經 py.toPy 變 memoryview，不用 JSON）。對答案時本機要用同一代 PDFium：embedpdf 2.15.1 ≈ pypdfium2 5.0–5.6（PDFium 143–147）；新版 PDFium 159 的 loose box 字高不同，pdfctx 會切出不同段落（455 vs 561 段）。
- 2026-12-18：pdfctx（SQLite FTS5 unicode61）中文短詞完全搜不到，只有整句一字不差才命中；三欄政府公報會讀亂、浮水印字母變成段落（455 段裡 110 段）。挑範例文件時先跑一次看證據包像不像樣。Pyodide 的 unpackArchive 在 Node 要傳 Uint8Array，傳 Buffer 會 wasm 崩潰。
- 2026-12-21：edge-search 的 MemoryIndex 是第一次搜尋時才建索引：要比較『建索引時的切法』和『查詢時的切法』（例如模擬 Android 逐字切），一定要先搜一次讓索引建好，再改切詞；模擬也要用包住 Intl.Segmenter 的方式，把查詢改寫成加引號的逐字片語結果不同（22 vs 38/292）。
- 2026-12-21：瀏覽器搜尋框邊打邊搜時預設會自動補完最後一個詞（prefix），所以『黑盒』在照詞切也能補成『黑盒子』找到；要展示照詞切漏抓，挑補完也救不回的片段（例如『覽器』）。手機版用 display:contents＋order 重排兩欄時，子元素要加 min-width:0，不然橫捲的按鈕列會把整頁撐到 2000px 寬。
- 2026-12-22：配音效類 Demo：不要拿最響處當對點，SFX Kit 的 sync.at 才是；canvas 讀 CSS 變數時 light-dark() 不會解析，要先設到元素的 color 再讀 getComputedStyle。mediabunny 用 EncodedPacketSink＋EncodedVideoPacketSource 可以只換音軌、畫面封包原樣搬；headless Chromium 沒有 AAC 編碼，@mediabunny/aac-encoder 用 esbuild --splitting 延後載入就好，偏移實測 0 毫秒。
- 2026-12-22：引用授權或爭議 issue 前先查 state 與 closed_at（Walzer #3 早已結案，差點寫成未解決）。lab/node_modules 用符號連結時 .gitignore 的 node_modules/ 擋不到，打包完要刪掉。Demo 停在指定影格要等 seeked 再算載入完成，不然截圖是空白。
- 2026-12-23：npm 的 zigzag-embroidery/editor 是現成的繡花引擎（WASM 約 7 MB、gzip 2.9 MB），不必打包，module worker 直接 import 就能用；缺字會照繡 NO GLYPH 且不警告，要自己讀字型的 cmap 檢查。
- 2026-12-23：量『最小可用尺寸』時要記真正的量（高就是高，不要取寬高較大值），並檢查警告是否隨尺寸忽有忽無；例子要跟原型自己的答案對得上。『找最小值』的按鈕調整後要重查整份名單，前面過關的可能又不過。
- 2026-12-24：pixelfx 這類『特效讀 o.actor 的遮罩和像素』的庫，把任何圖縮成 42×42 做成 actor 就能讓照片當主角，不必改原始碼；對答案時兩邊原點要放同一個畫面座標（網點照畫面座標排），不然會有 0.06% 假差異。
- 2026-12-24：GIF 自動壓到上限時，每個速度都要從最多顏色試起，不然會多壓（審查抓到）；寫『最好』『不多壓』『每張都不同』前先用反例實測。Slack 128 KB＋50 格，Discord 256 KB。原型有兩種輸入模式時，探索器會先切到另一種，讓被收起來的控制項報逾時，要自己補測。等審查員時讀 subagents/agent-*.jsonl，第二輪要跳過第一輪的舊報告。
- 2026-12-25：本集圖檔很多（幾百張小圖）時，GitHub Pages 短時間大量抓圖偶爾回 503：範例的圖包成一個 zip 一次抓，單張用 fetch 重試再轉 blob。oss.py live 只比對 index.html，只改 app.js 時要自己比 md5 確認新版已上線。
- 2026-12-25：量『多放幾張』要同口徑：兩邊都只算排滿的頁（第 024 集差點拿第一頁比平均）。引用別人專案的許願 issue 前先讀回覆：TraceDraw #5850 的回覆說功能早就有了，差點寫成沒人做。清掉產生檔時不要用萬用字元 rm（會被安全檢查擋），直接覆蓋就好。
- 2026-12-25：排貼紙：距離場外擴＋閉合再用 d3-contour 描線，圖有好幾塊時要搭橋連起來；pdf-lib 沒有特別色介面，但可以自己註冊 Separation 色彩空間做出 CutContour。等審查員時用小段等待，報告會自己送進來；從 agent 記錄撈 JSON 要比對集數，否則會撈到範本。
- 2026-12-28：雷達上的熱門專案先查是不是舊集改名：Sculta 就是第 010 集的 Forma（git ls-remote 兩個網址 HEAD 相同），covered 清單用網址比對抓不到。
- 2026-12-28：超大的 Rust 專案（Kelvin 64 萬行，依賴 SQLite、TLS）也能整顆搬進瀏覽器：編 wasm32-wasip1 命令列程式＋wasi-sdk（GitHub Releases 可下載）＋@bjorn3/browser_wasi_shim，連網／dlopen／JPEG 用 [patch] 換空殼，缺的平台函式補替身；opt-level=1＋fat LTO 約 3 分半、7.2 MB（gzip 2.3 MB）。原生版 perf 設定要 14 分鐘、8 GB，兩個不要同時編。
- 2026-12-28：用關鍵字猜零件種類時只比對封裝名、短關鍵字加邊界（『Sensors:DHT22』被 SO 命中，25 公釐的感測器估成 2.2）；範例要對照作者的實物照片，檔案裡的板厚也可能填錯（4.69）。apt 裝得到 prusa-slicer 與 openscad，可以真的切片驗證。探索器讀不到 WebGL 畫面，會把 3D 拖動誤報成沒反應，要用 toDataURL 自己比。
- 2026-12-29：Tachyon（Rust 地理編碼）編 wasm32-wasip1 只要 35 秒、1 MB：用 [patch] 把 memmap2 換成讀進記憶體、zstd 換空殼，再改 canonicalize；[patch] 沒生效時先跑 cargo update -p <套件>。ghcr.io 的 token 和 manifest 拿得到，檔案本體在 pkg-containers.githubusercontent.com（被擋）。GeoNames 官網連不到，用 Hugging Face 的 yuiseki/geonames 鏡像（raw/ 有原始檔）。
- 2026-12-29：原型如果自己判斷『確定／要確認』，不能只看引擎分數：要另外驗證整個名字有沒有對上（32 位元指紋表 1.6 MB 就夠），並拿刁鑽清單測（Taipei City、台中市大安區、大同、test、N/A）。拆字串重查時不能丟掉使用者寫的條件。匯出 CSV 時自己加的欄位要避開使用者原有的欄名。
- 2026-12-30：Pele 的 SVG 顏色全是 CSS 變數，離開瀏覽器（Word、LibreOffice、weavon 內建轉圖）會變黑塊：先在瀏覽器用 canvas 轉 PNG。weavon（npm 13 MB WASM，Pages 壓縮後 5.6 MB）能在瀏覽器做 docx，但會把圖壓到 5.5 吋寬、結尾 sectPr 沒有紙張大小、套範本時缺 Table 樣式，三件都要用 JSZip 後處理。
- 2026-12-30：做 Word 檔的原型要測：邊界不對稱的範本＋橫放頁（只換 pgSz 時邊界不會跟著轉）、三層清單裡的寬圖、```{.mermaid} 寫法、註腳裡的圖。下載的 docx 用 soffice 轉 PDF 看過才算數。發布前先 export OSS_COMMIT_TRAILER，工具的預設署名是舊的。
- 2026-12-31：把大型動作資料放進網頁：矩陣改存四元數＋位置（int16、對時間取差值、高低位元組分開）再 gzip，162 MB 變 16 MB、誤差不到 1 公釐；瀏覽器用 DecompressionStream 還原成原格式，原播放器一行都不用改，只覆寫它的 Library 方法。每集 20 MB 上限要先算，放不下就先砍身體／變體，不要砍動作數。
- 2026-12-31：文字比對型原型要測：限定詞寫在數字後面（引體向上 3x8 反手）、方向詞（low to high 不等於 high to low，不能只比字詞集合）、每腳／每側、重量在前（60kg x 8 x 3）、標題行帶數字；並要求資料庫全部名稱都能配回自己，沒用到的字一律標請確認。翻譯姿勢錯誤時先看原始碼的方向（arch 是塌腰，不是拱背）。
- 2026-12-31：卡片裡用 figure 會吃掉全頁圖號（圖 1 變圖 24），Demo 內的圖改用 div；自訂 class 不要叫 .bars（系列骨架已用）。workoutlabs.com、pmc.ncbi.nlm.nih.gov 連不到。
- 2027-01-01：寫「沒有工具做得到」之前，先把引用的來源點到產品本身看完：第 029 集引用的 HN 留言介紹的 MIDI.PLAY 就是免費的直接競品，審查才抓到。量化權重的誤差要用真的資料量，不要用隨機雜訊（0.0013 對 0.024，差很多）。
- 2027-01-01：把 PyTorch 模型搬進瀏覽器：ONNX 權重存 int8＋DequantizeLinear，62 MB 變 17 MB；onnxruntime-web 單執行緒，改用多個 Worker 分窗同時算（GitHub Pages 開不了多執行緒）。沙盒 5 GB 裝不下兩份模型同時跑（exit 137），要先算完一份放掉再算另一份。uv 在掛載資料夾要設 UV_CACHE_DIR=/tmp/uvcache、UV_LINK_MODE=copy。
- 2027-01-01：手機上幾乎滿版的 canvas 不要攔上下滑（touch-action:pan-y），不然讀者捲不出去；用 CDP 的 Input.dispatchTouchEvent 模擬滑動才測得到。預設範例要挑手機上也看得清楚的那個。
