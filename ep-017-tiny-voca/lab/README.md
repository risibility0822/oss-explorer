# 第 017 集 lab：tiny-voca 臨時對白配音包

2026-12-16 在雲端工作區（2 核、無 GPU）實際執行。tiny-voca 原始碼：n4ze3m/tiny-voca commit 8ecb8f2（2026-12-06），只用它的 `js/`（作者寫的純 JavaScript 模型與念字工具），沒有修改。

| 檔案 | 用途 |
|---|---|
| `src/worker.js` | 原型的背景執行緒：下載 `tiny-voca.gguf`、建立模型與念字工具、一句一句合成（跟原專案 `js/say.mjs` 同樣的切句與 seed 規則）。打包成 `../voca-worker.js` |
| `src/zip.js` | 把 fflate 的 `zipSync` 和原專案的 `wav()` 打包成 `../vopack.js` |
| `src/lines.mjs` | Node 版：讀台詞表 CSV、依角色設定與念法替換，每句輸出一個 WAV 和 `lines.json`（對答案與聽寫用） |
| `cast-sample.json`、`glossary-sample.txt` | 範例劇本的角色設定與念法替換，跟原型載入範例時的預設一樣 |
| `../sample-script.csv` | 範例劇本（自己寫的 8 句燈塔劇情，角色與地名都是虛構） |
| `asr_check.py` → `out/asr_raw.json`、`out/asr_gloss.json` | 用 faster-whisper（base.en）聽寫 Node 版產生的 WAV，算字錯率；raw＝沒有念法替換，gloss＝加上「Ysolde = Ee-sold」 |
| `browser_check.py` → `out/browser_bench.json` | 在 Chromium 裡操作原型（載入範例 → 產生 → 下載 ZIP），把 ZIP 裡的 WAV 跟 Node 版逐位元組比對，三次取中位數 |
| `sizes.py` → `out/sizes.json` | 查 Hugging Face 上幾個英文語音模型的檔案大小 |
| `out/node_*.txt`、`out/node_*_lines.json`、`out/start_say.txt` | Node 版的輸出紀錄、每句音素；「五分鐘上手」指令的實際輸出 |
| `qa_check.py` | 互動測試（`oss.py qa`／`live` 會跑）：自己的台詞表（含中文句）、範例、試聽、下載 ZIP 並檢查內容 |
| `build.sh`、`package.json` | 重新打包原型 |
| `requirements.txt` | Python 套件版本 |
| `research/prototype.md` | 原型調查：來源、需求、三個構想 |

## 重跑

```bash
bash ep-017-tiny-voca/lab/build.sh                       # 打包 voca-worker.js、vopack.js，下載模型檔
J=/tmp/ep017-build/tiny-voca/js; cd ep-017-tiny-voca
node lab/src/lines.mjs $J tiny-voca.gguf lab/cast-sample.json sample-script.csv /tmp/raw
node lab/src/lines.mjs $J tiny-voca.gguf lab/cast-sample.json sample-script.csv /tmp/gloss lab/glossary-sample.txt
python3 -m venv /tmp/venv && /tmp/venv/bin/pip install -r lab/requirements.txt
/tmp/venv/bin/python lab/asr_check.py /tmp/raw lab/out/asr_raw.json
/tmp/venv/bin/python lab/asr_check.py /tmp/gloss lab/out/asr_gloss.json
cd .. && python3 ep-017-tiny-voca/lab/browser_check.py . /tmp/gloss ep-017-tiny-voca/lab/out/browser_bench.json
python3 ep-017-tiny-voca/lab/sizes.py > ep-017-tiny-voca/lab/out/sizes.json
```

## 結果摘要

- Node 22.23.5：範例 8 句、24.6 秒語音，5.2 秒算完（約 4.7 倍速）。
- Chromium 160：同樣 8 句，計算時間三次中位數 5.0 秒（約 4.9 倍速）；三次下載的 ZIP 裡 8 個 WAV 都跟 Node 版逐位元組相同。
- Whisper base.en 聽寫：79 個字只有 2 個沒聽對，都是自創名字（Ysolde、Corrowick）；Ysolde 加上念法替換後音素從 aɪ 變成 iː。
