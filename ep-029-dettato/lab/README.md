# 第 029 集 lab：Dettato → 慢慢彈

第三方程式都在 Colima 容器裡跑（`python3 ops/bin/oss.py sandbox run -- '…'`，工作資料夾 `/work`）；`browser_run.py`、`build_page.py`、`how_img.py`、`mkmeta.py` 在主機的 `.venv` 跑。

| 檔案 | 用途 |
|---|---|
| `setup.sh`、`install.sh` | clone 原始碼、安裝 dettato 2.0.1 與 ONNX 工具（鎖定版本在 `requirements.txt`） |
| `export_onnx.py` | 把第一段模型匯出成 ONNX、壓成 8 位元、比誤差 → `app/dettato-w8.onnx`、`app/front.json` |
| `mix8.py` | 試過的另一種 8 位元版本，瀏覽器裡沒有比較快，沒有採用 |
| `clips.py` | 下載維基共享資源的錄音、剪成 24 秒 |
| `eval_setup.sh`、`eval_setup2.sh` | 考試用的套件、音源、Mutopia 樂譜 MIDI（`tinysoundfont` 的錄放音依賴編不起來，第二支跳過它） |
| `evaluate.py` | 出考題、跑完整 Dettato 與 Basic Pitch、算分 → `out/score.json` |
| `drift.py` | 8 位元權重跟原權重比，用三段範例錄音 → `out/drift.json` |
| `threshold.py` | 用 Chromium 跑 `app/engine.js`，看門檻改變時音數差多少 → `out/threshold.json` |
| `prof.py` | 看模型哪種運算最花時間（開發時用，頁面沒有引用） |
| `score_real.py` | 兩段真的鋼琴錄音對照 Mutopia 樂譜，數漏掉和多寫的音 → `out/real.json`；反過來用 Basic Pitch 對齊 → `out/real-reverse.json` |
| `browser_run.py` | 用 Chromium 跑 `app/engine.js`：範例（`data/*.maps.bin`）、考題 → `out/browser-*.json` |
| `cli.py` | 照頁面「五分鐘上手」跑一次命令列 → `out/cli.json` |
| `how.py`、`how_img.py` | 「怎麼運作」那張圖 |
| `out/full/`、`out/truth/`、`out/basic/`、`out/browser/` | 每段錄音的原始輸出與標準答案 |
| `demo.html`、`page.html`、`page.css`、`values.py`、`build_page.py`、`mkmeta.py`、`highlights.json` | 組成 `index.html` 與 `meta.json` |
| `qa_check.py` | 互動測試 |
| `research/prototype.md` | 原型調查 |
| `sandbox.log` | 沙盒執行紀錄（05:51 那筆的 `rev/` 是內容審查員重跑檢查用的，檔案沒有保留） |

重跑順序：`setup.sh` → `install.sh` → `export_onnx.py` → `clips.py` → `eval_setup2.sh` → `evaluate.py render` → `evaluate.py full …`、`evaluate.py basic` → `browser_run.py examples`、`browser_run.py exam <考題資料夾>` → `evaluate.py score`、`score_real.py`、`drift.py`、`threshold.py` → `how.py` → `how_img.py` → `mkmeta.py` → `build_page.py`。

原專案的程式與模型權重：Copyright 2026 KobiMusic，Apache-2.0（`app/LICENSE-dettato.txt`、`app/NOTICE-dettato.txt`）。`app/dettato-w8.onnx` 是改過的版本：轉成 ONNX、權重存成 8 位元。
