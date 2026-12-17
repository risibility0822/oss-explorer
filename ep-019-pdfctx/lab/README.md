# 第 019 集 lab：pdfctx 搬進瀏覽器

2026-12-18 在雲端工作區（2 核、無 GPU、Node 22、Python 3.13）實際執行。

## 原型的引擎（`src/`）

| 檔案 | 用途 |
|---|---|
| `src/extract.js` | 用 PDFium（WASM，@embedpdf/pdfium 2.15.1）讀出每個字的 Unicode、外框、字重、字型名、書籤與標題；也負責畫頁面預覽 |
| `src/shim_pypdfium2.py` | pypdfium2 的替身：pdfctx 解析 PDF 時呼叫的那幾個函式，改從 extract.js 的結果回答 |
| `src/pyboot.py` | 在 Pyodide 裡把替身裝成 `pypdfium2`，並放一個空的 PIL（只有文字辨識會用到） |
| `src/pdfctx_app.py` | 網頁呼叫的兩個函式：`open_document`（建索引）、`pack`（照 pdfctx 的 context_pack 挑段落，多帶名次與框） |
| `src/app.js` | 網頁的原型程式（esbuild 打包成 `../app.bundle.js`） |
| `src/build.sh` | 重建 `app.bundle.js`、`py/pdfctx-0.4.1.zip`、`vendor/embedpdf-pdfium-2.15.1/pdfium.wasm` |

pdfctx 0.4.1（commit ec3e6fa）的 Python 程式一行沒改，只是沒放用不到的 `cloud/` 資料夾。

## 對答案：瀏覽器版 vs 原生 pdfctx

```sh
npm install --ignore-scripts                 # 在 lab/ 執行，裝 @embedpdf/pdfium
pip install -r requirements.txt              # pdfctx 0.4.1 + pypdfium2 5.6.0（PDFium 147）
python make_sample.py northwind.pdf          # 虛構年報（數字都是編的）
node browser_pack.mjs <pdf> queries.json 1000 > out/browser-<名稱>.json   # 跟網頁同一套 WASM 引擎
python native_pack.py <pdf> queries.json 1000 > out/native147-<名稱>.json # 原生 pdfctx
pip install pypdfium2==5.15.2 && python native_pack.py … > out/native159-<名稱>.json
python compare.py                            # → out/compare.json
```

結果（`out/compare.json`）：3 份文件 24 題，瀏覽器版和 PDFium 147 版的搜尋前 10 名與證據包段落 24／24 完全相同；和 PDFium 159 版 13／24 相同（年報 12／12、背景調查表 1／4、聯邦公報 0／8；聯邦公報在 159 版被切成 561 段，147 版 455 段）。

`native_extract.py`、`words_cmp.py`、`pdfium_sweep.py` 是找原因時用的（輸出：`out/words_cmp-pdfium147.txt`、`out/words_cmp-pdfium159.txt`、`out/pdfium_sweep.jsonl`；WASM 抽出的字在 `out/wasm_chars-federal-register.json.gz`，解壓後給 words_cmp.py 當第二個參數）：兩版 PDFium 讀出的字完全一樣（9,567 個詞），但字的外框高度不同（同一個字 7.4 點 vs 9.2 點），pdfctx 用字高判斷標題與分行。

## 限制實驗

- `make_zh_sample.py`：一頁中文租約（自己寫的內容），`out/zh-lease-sample.pdf`。
- `limits.py <中文 pdf> <聯邦公報 pdf>` → `out/limits.json`：「押金」「提前解約」「租金」都是 0 段，只有整句照抄找得到；聯邦公報 455 段裡 110 段只有 1–3 個字母（`tiny_idx` 是它們的位置，頁面的方格圖就是用它畫的）。

## 範例文件

- `../samples/northwind-annual-report-2025.pdf`：`make_sample.py` 產生，虛構公司與數字。
- `../samples/federal-register-2020-17221.pdf`：美國聯邦公報（2020-08-06，波音 737 MAX 適航指令草案），美國政府文件；取自 pdfctx 的測試資料（原出處 pdfplumber 測試集）。
- 對答案另外用了 pdfplumber 測試集的 `nics-background-checks-2015-11.pdf`（FBI 槍枝背景調查統計），沒放進網頁。

## 其他

- `queries.json`：對答案用的 24 個問題。
- `research/prototype.md`：原型調查（10 個來源、需求、三個構想）。
- `qa_check.py`：`oss.py qa`／`live` 會在真的 Chromium 裡跑：上傳自己寫的 Markdown、問問題、載入範例、點頁碼看原頁面、取消勾選、複製與下載證據包、中文提醒、三欄公報。
