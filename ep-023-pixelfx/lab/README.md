# 第 023 集 lab：pixelfx 表情貼機

環境：Node 22、Python 3.13（Pillow、Playwright）。2026-12-24 執行。
重跑前：`npm install --ignore-scripts`（pixelfx 鎖在 commit 5294518）。

| 檔案 | 用途 |
|---|---|
| `src/sticker.js` | 核心：圖 → pixelfx 的角色 → 逐格畫 → 壓成 GIF（瀏覽器和 Node 共用） |
| `src/set.js` | 選用的 16 種特效與配色 |
| `src/app.js`、`src/worker.js` | 網頁介面與背景運算；`sh build.sh` 打包到 `../app/` |
| `bench.mjs` | 61 種特效的檔案大小：`node bench.mjs img/catc42.png out/bench-cat.json`、`node bench.mjs img/plus42.png out/bench-text.json` |
| `parity.mjs` | 和 pixelfx 官方 `tools/lib/fxlib.mjs` 逐點比對，寫出 `out/parity-official.json`。要先把 pixelfx clone 到 `../src/pixelfx` |
| `figs.mjs` | 頁面上的貓變成灰、光暈比較圖（`node figs.mjs`） |
| `sheet.mjs` | 選特效時看的總覽圖：`node sheet.mjs img/catc42.png out.png` |
| `start.mjs` | 頁面「五分鐘上手」的程式，在乾淨資料夾跑過 |
| `verify_gif.py` | 用 Pillow 獨立讀回下載的 GIF，檢查尺寸、格數、大小、透明、循環 |
| `qa_check.py` | 互動測試（`oss.py qa` 會呼叫） |
| `build_page.py`、`page.html`、`page.css`、`mkmeta.py` | 產生頁面、meta.json 與調查紀錄 |

圖片：貓是 scikit-image 內建的 chelsea（CC0），火箭是 SpaceX 釋出的公眾領域照片，都沿用第 001 集的檔案。
