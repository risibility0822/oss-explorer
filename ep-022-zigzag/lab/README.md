# 第 022 集 lab：ZigZag

先 `npm install --ignore-scripts`、`pip install -r requirements.txt`。引擎用的是 `../app/engine/`（npm 套件 zigzag-embroidery 0.1.27 原檔）。

| 檔案 | 用途 | 怎麼跑 |
|---|---|---|
| `minsize.mjs` | 50 個姓氏、26 個大寫字母、4 個對照字：找不再被警告的最小字高 → `out/minsize_*.json` | `mkdir -p out; for i in 0 1 2 3; do node minsize.mjs $i 4 & done; wait` |
| `parity.mjs`、`parity.sh`、`readback.py` | 25 個檔案跟官方 Linux 版 CLI 逐位元組比對，再用 pyembroidery 讀回 → `out/parity.txt` | `sh parity.sh <解開的 ZigZag-0.1.27-x86_64-linux>` |
| `cases.mjs` | 缺字、八種布料、範例名單在三種字級 → `out/cases.json` | `node cases.mjs` |
| `make_figs.py` | 用原型同一份程式畫頁面上的圖 | 集資料夾開 `python3 -m http.server 8123`，再 `python3 make_figs.py` |
| `start.sh` | 頁面「五分鐘上手」的指令，在空資料夾實跑過 | `sh start.sh` |
| `page.html`、`page.css`、`build_page.py` | 頁面內容與產生器 | `python3 build_page.py`，再跑 `oss.py card` |
| `qa_check.py` | 互動測試（`oss.py qa`／`live` 會跑） | |
| `research/prototype.md` | 原型調查 | |

沒有實機：所有檔案都沒有在繡花機上繡過。
