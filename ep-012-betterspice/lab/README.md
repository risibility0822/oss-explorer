# 第 012 集 lab：BetterSPICE 對 ngspice

2026-12-09（台灣時間）在雲端工作區實際執行（Linux x86_64、2 核、Node 22、Rust 1.98.1）。BetterSPICE 原始碼：commit `e686b4e`（1.1.0 之後的 main，2026-12-06）。

| 檔案 | 用途 |
|---|---|
| `build.sh` | 本集實際跑過的建置步驟：BetterSPICE 網頁引擎（bs-wasm → wasm-bindgen → wasm-opt → esbuild）、`bspice` 命令列、ngspice 47（從 SourceForge 原始碼編，附 SHA-256） |
| `entry.js` | esbuild 的進入點：把 wasm-bindgen 產生的 `load`／`tran` 掛到 `window.BSPICE`，輸出就是頁面的 `../engine/bspice.bundle.js` |
| `package.json` | 鎖定 binaryen 123.0.0（wasm-opt）與 esbuild 0.25.0 |
| `rc-charge.bsc`、`half-wave-rectifier-filtered.bsc`、`lc-tank.bsc` | BetterSPICE repo `examples/` 裡的三個官方範例電路（AGPL-3.0＋Commons Clause，Based on BetterSPICE），未修改 |
| `compare.mjs` | 主實驗：在 Node 載入跟網頁同一份 WebAssembly 引擎，每個電路換 5–6 個零件值，BetterSPICE 跑完用 `exportSpice` 匯出網表交給 ngspice 跑，逐點比較；各跑 3 次記時間。用法：`NGSPICE=/path/to/ngspice-47 node compare.mjs`（`../pkg/` 要有 wasm-bindgen 輸出） |
| `step_check.mjs` | 整流電路的差距從哪來：最大時間步 0.2／0.05／0.01 ms 各比一次 |
| `make_ref.py` | 把 `out/compare.json` 轉成頁面 Demo 讀的 `../demo/ref.json`（電路檔＋ngspice 801 點參考波形） |
| `verify.sh` | 重跑作者的 `bspice verify verification/circuits`：ngspice 42 一次、ngspice 47 三次 |
| `commits_by_day.txt` | `git log` 每天的 commit 數（3,538 次，全部同一個作者） |
| `qa_check.py` | 互動測試：三種電路、每個數值、兩種時間步都操作一次，確認瀏覽器真的重算、點數與差距跟 `out/compare.json` 一致 |

## 原始輸出（`out/`）

| 檔案 | 內容 |
|---|---|
| `compare.json` | ngspice 47 的對照結果（每個數值的最大差距、RMS、點數、時間、漣波、801 點波形） |
| `compare_stdout.txt` | `compare.mjs` 的終端輸出 |
| `compare_ngspice42.json` | 第一次用 Ubuntu 的 ngspice 42 跑的結果（當時取 401 點）。RC 電路最大差 0.021%，換 47 後 0.000% |
| `step_check.json` | 時間步實驗 |
| `ngspice_raw.tar.gz` | 交給 ngspice 的網表（`deck_*.cir`）與 ngspice 的原始輸出（`ng_*.txt`） |
| `verify_ngspice42.log.gz`、`verify_ngspice42.summary.json` | ngspice 42：434／455 電路、827／858 分析、5,679／5,741 訊號通過 |
| `verify_ngspice47.log.gz`、`verify_ngspice47.summary.json` | ngspice 47：455／455、858／858、5,767／5,767（三次 24.15／24.13／24.27 秒） |

`bspice verify --json` 的完整輸出每個 76 MB，repo 只留 summary；完整版重跑 `verify.sh` 就有。

## 差距怎麼算

兩條波形在同一時間點相差的絕對值，取最大，除以 ngspice 波形的最高減最低。`maxErrPct` 是在 ngspice 自己的時間點上比（BetterSPICE 用直線內插）；`maxErrGridPct` 是兩邊都內插到 801 個等距點再比，網頁 Demo 用的是後者。

## 沒做的事

- 沒測微控制器、廠商模型、AC／雜訊分析（作者的測試集有，本集只看總數）。
- 沒重跑作者 README 裡跟 LTspice 的比較（LTspice 只有 Windows／macOS）。
- 速度：ngspice 的時間包含開新程式與讀寫檔，跟 BetterSPICE 在 Node 裡呼叫函式不能直接比，頁面主線沒放。
