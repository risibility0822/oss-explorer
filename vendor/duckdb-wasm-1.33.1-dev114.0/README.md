duckdb-wasm 1.33.1-dev114.0（MIT，Stichting DuckDB Foundation）
來源：npm @duckdb/duckdb-wasm@1.33.1-dev114.0 的 dist/duckdb-base.wasm 與 dist/duckdb-browser-base.worker.js。
唯一修改：刪掉 worker 檔最後一行 sourceMappingURL 註解（.map 檔沒有附上，避免瀏覽器去抓不存在的檔案）。
這是 Mosaic 0.35.1 指定的版本。單執行緒版本，不需要 COOP/COEP 標頭，GitHub Pages 可直接用。
供各集的瀏覽器 SQL Demo 共用（第 005 集起）。
