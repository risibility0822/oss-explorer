# 第 020 集 lab：edge-search 中文站內搜尋

2026-12-21 在雲端工作區（2 核、無 GPU、Node 22.23.5、Python 3.13）實際執行。

## 檔案

| 檔案 | 用途 |
|---|---|
| `build_corpus.py` | 把本站第 1–19 集頁面的文字抽成 `../sample-oss-explorer.json`（原型的範例資料，也是實驗語料） |
| `src/make_queries.py` | 產生題庫 `queries.json`：30 個常見詞、10 個單字、120 個隨機 2–4 字片段（seed 20261221） |
| `src/experiment.ts` | 對答案實驗：三種中文處理方式（words、bigrams、words-android 模擬）的召回率、索引大小、速度 |
| `src/core.ts` | 打包器與搜尋框共用：schema、建索引、快照 gzip、載入、召回率計算、模擬逐字查詢 |
| `src/packer.ts` | 原型（打包器）：解析檔案、建索引、健檢、打 zip → `../packer.bundle.js` |
| `src/widget.ts` | 下載包裡的搜尋框 → `../es-widget.js` |
| `build.sh` | 用 esbuild 0.25.12 把上面三支打包（edge-search 不在 npm，直接用原始碼 alias） |
| `out/result-<mode>.json` | 實驗原始輸出（每題 truth／hit／extra），`-prefix` 是開啟自動補完的版本 |
| `out/snapshot-*.ndjson` | 兩種索引的快照（未壓縮） |
| `research/prototype.md` | 原型調查：10 個來源、需求、三個構想 |
| `qa_check.py` | Playwright 互動測試：自己的 Markdown、範例、健檢、瀏覽器 vs Node 對答案、下載 zip 並離線打開 |
| `package.json` | 鎖定版本 |

## 重跑

```bash
git clone https://github.com/renruyi/edge-search /home/claude/work/ep-020/src/edge-search
git -C /home/claude/work/ep-020/src/edge-search checkout 7c0e0d4   # v0.5.1
mkdir -p /home/claude/work/ep-020/build && cd /home/claude/work/ep-020/build && npm i esbuild@0.25.12 stemmer@2.0.1
cd <repo>/ep-020-edge-search/lab
python3 build_corpus.py && python3 src/make_queries.py
bash build.sh
for m in words bigrams words-android; do node out/experiment.mjs $m; PREFIX=1 node out/experiment.mjs $m; done
```

`words-android` 要先跑過 `words`（它讀 `out/snapshot-words.ndjson`，只在查詢端把 Intl.Segmenter 換成逐字切）。
