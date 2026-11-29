# 第 005 集 lab：Mosaic＋DuckDB-WASM 交叉篩選 300 萬班航班

2026-11-30 在雲端工作區（x86_64、4 核、無 GPU、Chromium 159 無頭模式）實際執行。

| 檔案 | 用途 |
|---|---|
| `entry.js` | Demo 原始碼：自架 DuckDB-WASM、載入航班、三張 vgplot 長條圖、統計數字、小抄開關。打包成 `../mosaic.bundle.js` |
| `package.json` | 鎖定版本（@uwdata/vgplot 0.35.1、@duckdb/duckdb-wasm 1.33.1-dev114.0、esbuild）。`npm install --ignore-scripts && npm run build` |
| `prepare_data.py` / `prepare_data.json` | 把 vega-datasets 3.3.1 的 `flights-3m.parquet` 轉成 `../flights-3m.arrow.gz`（只留起飛分鐘、誤點、距離三欄；輸出含轉換前後總和比對） |
| `by_hour.py` / `by_hour.json` | 每個起飛小時的航班數、平均誤點、誤點超過 15 分比例（發現一） |
| `bench.py` / `bench.json` | 真 Chromium 裡拖曳 30 步，小抄開／關各開 3 次分頁，量每次重算毫秒數與載入時間（發現二、三） |
| `qa_check.py` | 互動測試：預設按鈕、真的用滑鼠拖曳、數字與 DuckDB 1.4.2 結果比對、小抄開關、機制圖 |
| `requirements.txt` | Python 套件版本 |

## 重跑

```bash
# 資料：npm pack vega-datasets@3.3.1，解開後取 package/data/flights-3m.parquet
python3 -I ep-005-mosaic/lab/prepare_data.py flights-3m.parquet ep-005-mosaic/flights-3m.arrow.gz
python3 -I ep-005-mosaic/lab/by_hour.py flights-3m.parquet > ep-005-mosaic/lab/by_hour.json
python3 ep-005-mosaic/lab/bench.py > ep-005-mosaic/lab/bench.json   # 在 repo 根目錄執行
```

## 為什麼不用 Parquet、不用 jsDelivr

- Mosaic 的 `wasmConnector()` 預設從 jsDelivr 下載 DuckDB；本集把引擎放在 `../../vendor/duckdb-wasm-1.33.1-dev114.0/`，頁面不依賴外部網站。
- 這個版本的 DuckDB-WASM 讀 Parquet 要從 extensions.duckdb.org 下載擴充套件，實測報錯「Extension "parquet" could not be fetched」（工作區連不到該網域，讀者的瀏覽器雖然多半連得到，但也是執行期外部依賴）。改用 DuckDB 內建的 Arrow IPC 讀取，gzip 後用瀏覽器內建 `DecompressionStream` 解壓。

## 資料說明

美國運輸統計局（BTS）On-Time Performance，2001-01-01 到 2001-07-01，vega-datasets 用 `scripts/flights.py` 轉出：`date`＝實際起飛時刻（DepTime），`delay`＝抵達誤點（ArrDelay），已排除取消航班。授權：vega-datasets 標示「依 14 CFR Part 234 蒐集、條款未明確」。

備註：bench.json 是在 entry.js 加上「新篩選事件也清掉計時器」（第 58 行的 clearTimeout）之前量的；這個修正只會讓極少數更新不再被漏記，不會改變已記錄的數字（第二輪內容審查員指出）。
