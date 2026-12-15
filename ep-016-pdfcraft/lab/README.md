# 第 016 集 lab：PdfCraft 塗黑健檢

2026-12-15 在雲端工作區（2 核、無 GPU）實際執行。PdfCraft 原始碼：storytold/pdfcraft commit f3b1cdd（2026-12-14）。

| 檔案 | 用途 |
|---|---|
| `wrap/` | 包裝 crate（`src/lib.rs` 97 行）：只用 PdfCraft 的 pdfcraft-audit、pdfcraft-annot、pdfcraft-redact、pdfcraft-cos。`audit` 找假塗黑；`fix` 在每處加 /Redact 標記、套用、存檔並重新檢查。`src/main.rs` 是同一份程式的原生命令列（對答案用）。`Cargo.toml` 的 path 指向 `../pdfcraft`，[patch] 與 Cargo.lock 照抄 PdfCraft 的工作區（不照抄會編不過：hayro-syntax 版本不合）。 |
| `make_samples.py` | 產生 12 個測試樣本（`samples/`，每種塗黑一頁，內容虛構）與答案 `samples/cases.json` |
| `make_demo_sample.py` | 產生原型的範例檔 `../sample-agreement.pdf`（2 頁虛構離職協議：5 處假塗黑、1 處真塗黑、1 個黑底白字標題） |
| `compare.py` → `compare.json` | 12 個樣本各用 PdfCraft（原生版）與 x-ray 0.4.0 檢查一次，並用 PyMuPDF 確認祕密是否抽得出來 |
| `fix_check.py` → `fix_check.json` | 每個樣本跑「真的刪掉」，再用 PyMuPDF（另一套程式）抽字，看祕密還在不在、公開那行還在不在 |
| `parity.py` → `native.json`、`parity.json`、`browser_timing.json` | 在 headless Chromium 裡用 WebAssembly 版跑同樣 12 個樣本，跟原生版逐筆比對（12/12 相同）；範例檔計時 3 次取中位數 |
| `qa_check.py` | 互動測試（`oss.py qa`／`live` 會跑）：上傳、透視、刪除、下載、再檢查 |
| `requirements.txt` | Python 版本鎖定 |
| `research/prototype.md` | 原型調查：來源、需求、三個構想 |

## 重跑

```bash
# 1. 編譯（Rust 1.97；wasm32-unknown-unknown target；wasm-bindgen-cli 0.2.129）
git clone https://github.com/storytold/pdfcraft && (cd pdfcraft && git checkout f3b1cdd)
cp -r ep-016-pdfcraft/lab/wrap . && cp pdfcraft/Cargo.lock wrap/   # wrap 和 pdfcraft 放在同一層
cd wrap
cargo build --release                                     # 原生 redcheck（約 1 分鐘）
cargo build --release --lib --target wasm32-unknown-unknown   # 約 3 分鐘
wasm-bindgen --target no-modules --no-typescript --out-dir pkg target/wasm32-unknown-unknown/release/redcheck.wasm
# pkg/redcheck.js、pkg/redcheck_bg.wasm 就是本集資料夾裡的那兩個檔

# 2. 樣本與比較
python3 -m venv venv && venv/bin/pip install -r requirements.txt
venv/bin/python make_samples.py samples
venv/bin/python compare.py samples <redcheck>
venv/bin/python fix_check.py samples <redcheck> /tmp/fixed
python3 parity.py <redcheck>     # 需要 playwright
```

## 結果摘要

- 12 個樣本：PdfCraft 判對 10（漏：淺灰不透明框 07——它只把和字對比低於 3 的框算蓋住、純白是特例；掃描圖上的塗黑＋隱形 OCR 文字 12），x-ray 判對 8（漏：粗黑線、黑色螢光筆、沒套用的標記、掃描檔），兩邊都沒誤報。
- 抓到的 7 個洩漏樣本真塗黑後：祕密 0/7 抽得出、公開文字 7/7 還在、重新檢查 0 處。
- WebAssembly 5,047,536 位元組（gzip 1,821,155）；範例檔檢查 1.6 ms、真塗黑＋重新檢查 9.9 ms（中位數）。
- x-ray 0.4.0 的 `inspect` 回傳 coroutine，`compare.py` 用 asyncio 執行。
