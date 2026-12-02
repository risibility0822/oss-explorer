# ep-007 實驗紀錄（2026-12-02）

| 檔案 | 用途 |
|---|---|
| `power_raw.csv` | 台電「過去電力供需資訊」原始 CSV（政府資料開放平臺資料集 19995，從 quality.data.gov.tw 鏡像下載，197,505 bytes，2025-01-01～2026-10-31） |
| `analyze.py` | 把 64 個電廠欄位分成 9 類，算燈號天數、核電最後一天、太陽能與差額統計；輸出 `findings.json` 與 `../power.json`（Demo 用） |
| `findings.json` | analyze.py 的原始輸出（頁面上所有數字的出處）；`pctFixed` 列出原始檔 6 天少了小數點、已重算的備轉容量率 |
| `figs.py` | 從 `../power.json` 畫三張發現圖，輸出 `figs/*.svg`（已嵌入 index.html） |
| `start.py`／`start_output.txt` | 「五分鐘上手」的程式與實測輸出（只用標準函式庫，會連網下載） |
| `qa_check.py` | `oss.py qa`／`live` 用的互動測試：點按鈕、拉滑桿、點日柱，對照真實數字 |

重跑（不需安裝任何套件，Python 3.11）：

```bash
curl -o lab/power_raw.csv "https://quality.data.gov.tw/dq_download_csv.php?nid=19995&md5_url=19ef3297f9c8ccece8986fef3609eeb1"
python3 -I lab/analyze.py lab/power_raw.csv
python3 -I lab/figs.py .
python3 -I lab/start.py
```

授權：資料依「政府資料開放授權條款－第 1 版」使用。出處：台灣電力公司，2026，台灣電力公司過去電力供需資訊，https://data.gov.tw/license 。
