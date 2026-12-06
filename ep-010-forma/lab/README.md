# 第 010 集 lab：Forma

2026-12-07 在雲端工作區（4 核、沒有 GPU）實際執行。

| 檔案 | 用途 |
|---|---|
| `flange.forma` | 法蘭（4×2×0.4 板＋中央大孔＋四角小孔），README 的範例 |
| `blender_flange.py` | 同一個法蘭用 Blender `bpy==5.3.0` 做（EXACT 布林），匯出 GLB |
| `bench.py` | 三種做法各跑 5 次：Forma 網頁版（Node 跑 npm `forma-3d@0.4.5` 的 CLI）、Forma 原生版（main `089f2df` 用 `cargo build --release -p forma-cli`）、Blender。計時含啟動，峰值記憶體用 `os.wait4` |
| `out/bench.json` | bench.py 的原始輸出 |
| `out/flange.png` | Forma 自己渲染的四視圖 |
| `step1-3.forma`、`step*.out.txt` | 主線「一行一步」三張圖的腳本與原生版輸出（圖在本集資料夾 `step1-3.png`，`--view iso --size 400`） |
| `mug.forma`、`gear.forma`、`bolt.forma` | Demo 的範例（跟頁面裡的一樣） |
| `mug_bevel.forma`、`mug_bevel.npm.out.txt`（npm 0.4.5：擋下）、`mug_bevel.main.out.txt`（main：放行） | npm 0.4.5 會擋下、main 分支會放行的例子（版本差異） |
| `session_check.mjs`、`out/session_check.txt` | 用官方 JS API 確認：嚴格模式失敗會丟錯誤，零件維持原狀；PNG／STL／GLB 匯出大小 |
| `entry.js` | Demo 的打包入口：只把 `forma-3d/edge` 的 `loadForma` 掛到 window |
| `qa_check.py` | 互動測試（oss.py qa／live 會跑） |

## 重跑

```bash
npm install --ignore-scripts forma-3d@0.4.5 esbuild@0.24.2
npx esbuild entry.js --bundle --minify --format=iife \
  --banner:js="var __u=document.currentScript.src;" --define:import.meta.url=__u \
  --outfile=../forma/forma.bundle.js
cp node_modules/forma-3d/wasm/forma.wasm ../forma/
uv venv -p 3.13 bpyenv && uv pip install -p bpyenv/bin/python bpy==5.3.0
git clone https://github.com/wrong-nebula/forma src/forma && (cd src/forma && cargo build --release -p forma-cli)
python3 bench.py   # bench.py 頂端的路徑改成你的位置
```
