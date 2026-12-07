# 第 011 集 lab：RustGIS 0.10.0 實測

2026-12-08 在雲端工作區（4 核 x86_64 Linux、Python 3.13.18）跑的。全部重跑：

```sh
python3 -m venv venv && ./venv/bin/pip install -r requirements.txt
sh run.sh ./venv/bin/python          # render.py → measure.py → to_webp.py
./venv/bin/python time_render.py ./venv/bin/python
sh repo_stats.sh <git clone 下來的 opengeos/RustGIS>
```

| 檔案 | 用途 |
|---|---|
| `requirements.txt` | 鎖定版本：rustgis 0.10.0、pyproj 3.8.0、shapely 2.2.0、pillow 13.0.0 |
| `render.py` | 用 RustGIS 開內建世界範例、合併非洲、選格陵蘭、算測地面積；8 種投影各跑 Tissot 並出 PNG（各 3 次取中位數計時） |
| `measure.py` | 用 pyproj 量「圖上看起來多大」，並跟 RustGIS 的 `area_scale` 對答案 |
| `to_webp.py` | PNG → 頁面用的 `../maps/*.webp` |
| `time_render.py` | 整支 render.py 跑 3 次的牆鐘時間與記憶體峰值 |
| `repo_stats.sh` | 用 git 數 commit、作者、版本日期 |
| `run.sh` | 依序跑前三支 |
| `qa_check.py` | `oss.py qa`／`live` 用的互動測試：點 7 個投影、核對數字、玩猜猜看 |
| `out/render_log.json` | RustGIS 原始輸出：圖層數、測地面積、每種投影每個 Tissot 圓的 area_scale／max_angle、出圖毫秒 |
| `out/measure.json`、`out/measure_stdout.txt` | pyproj 量測結果與摘要 |
| `out/*.png`、`out/*.geojson` | RustGIS 畫的原圖與匯出的輪廓、Tissot 圓 |
| `out/time_render.txt`、`out/repo_stats.txt` | 計時與 repo 統計 |
| `review.json` | 內容與設計審查的紀錄 |

注意：`out/render_stdout.txt` 是 render.py 印出的 log 開頭（與 render_log.json 同一次執行）。北極投影的圖有破圖，是 RustGIS 0.10.0 的實際輸出，保留當證據。
