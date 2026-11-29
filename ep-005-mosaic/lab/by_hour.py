"""每個起飛小時的航班數、平均誤點、誤點超過 15 分鐘的比例（發現一的數字）。
資料：vega-datasets 3.3.1 的 flights-3m.parquet（美國運輸統計局 BTS 2001/01–2001/06 航班準點資料）。
用法：python3 -I by_hour.py <flights-3m.parquet> > by_hour.json
"""
import json, sys
import duckdb
src = sys.argv[1]
con = duckdb.connect()
rows = con.sql(f"""SELECT hour(date) AS hour, count(*) AS flights,
  round(avg(delay), 2) AS avg_delay, round(avg((delay > 15)::INT) * 100, 1) AS late15_pct
  FROM read_parquet('{src}') GROUP BY 1 ORDER BY 1""").fetchall()
tot = con.sql(f"""SELECT count(*), round(avg(delay),2), round(avg((delay>15)::INT)*100,1),
  min(date)::VARCHAR, max(date)::VARCHAR, count(DISTINCT origin) FROM read_parquet('{src}')""").fetchone()
print(json.dumps({"total": {"flights": tot[0], "avg_delay": tot[1], "late15_pct": tot[2],
  "first": tot[3], "last": tot[4], "origins": tot[5]},
  "by_hour": [dict(zip(["hour", "flights", "avg_delay", "late15_pct"], r)) for r in rows]},
  ensure_ascii=False, indent=1))
