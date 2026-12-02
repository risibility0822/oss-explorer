# 五分鐘上手：下載台電「過去電力供需資訊」，數出黃燈日（只用 Python 標準函式庫）
import csv, io, urllib.request
URL = ("https://quality.data.gov.tw/dq_download_csv.php"
       "?nid=19995&md5_url=19ef3297f9c8ccece8986fef3609eeb1")
text = urllib.request.urlopen(URL, timeout=60).read().decode("utf-8-sig")
rows = list(csv.DictReader(io.StringIO(text)))
pct = "備轉容量率(%)"
yellow = [r for r in rows if float(r[pct]) < 10]
low = min(rows, key=lambda r: float(r[pct]))
print(f"{rows[0]['日期']}–{rows[-1]['日期']}，共 {len(rows)} 天")
print(f"備轉容量率低於 10% 的天數：{len(yellow)}")
print(f"最低：{low['日期']} {low[pct]}%")
