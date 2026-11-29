"""把 vega-datasets 的 flights-3m.parquet 轉成瀏覽器 Demo 用的 flights-3m.arrow.gz。

原因：Mosaic 0.35.1 指定的 duckdb-wasm（1.33.1-dev114.0）讀 Parquet 要從
extensions.duckdb.org 下載 parquet 擴充套件，頁面不能在執行期依賴外部網站，
所以改成 DuckDB 內建就能讀的 Arrow IPC 串流，再用 gzip 壓縮（瀏覽器內建
DecompressionStream 解壓，不需要額外函式庫）。

只保留 Demo 用到的三欄，數值不改：
  minute   = 起飛時刻（當天第幾分鐘，0–1439）
  delay    = 抵達誤點分鐘（原值，負數＝提早）
  distance = 飛行距離（英里）
用法：python3 -I prepare_data.py <flights-3m.parquet> <輸出.arrow.gz>
"""
import gzip, json, sys, hashlib
import duckdb, pyarrow as pa

src, out = sys.argv[1], sys.argv[2]
con = duckdb.connect()
tbl = con.sql(f"""
  SELECT (hour(date)*60 + minute(date))::SMALLINT AS minute,
         delay::SMALLINT AS delay,
         distance::SMALLINT AS distance
  FROM read_parquet('{src}')""").arrow()
if hasattr(tbl, "read_all"):
    tbl = tbl.read_all()
sink = pa.BufferOutputStream()
with pa.ipc.new_stream(sink, tbl.schema) as w:
    w.write_table(tbl, max_chunksize=1 << 16)
raw = sink.getvalue().to_pybytes()
gz = gzip.compress(raw, compresslevel=9, mtime=0)
open(out, "wb").write(gz)
# 檢查：轉換前後的統計一模一樣
chk = con.sql(f"""SELECT count(*) n, sum(delay) sd, sum(distance) sdist,
  sum(hour(date)*60+minute(date)) sm FROM read_parquet('{src}')""").fetchone()
t2 = con.sql("SELECT count(*), sum(delay), sum(distance), sum(minute) FROM tbl").fetchone()
info = {"rows": tbl.num_rows, "parquet_bytes": __import__("os").path.getsize(src),
        "arrow_bytes": len(raw), "gzip_bytes": len(gz),
        "sha1_gz": hashlib.sha1(gz).hexdigest(),
        "check_parquet": list(chk), "check_arrow": list(t2), "identical": list(chk) == list(t2)}
print(json.dumps(info, ensure_ascii=False, indent=1))
