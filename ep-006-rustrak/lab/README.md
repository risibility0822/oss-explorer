# 第 006 集 lab：Rustrak 實測

2026-12-01 在雲端工作區（4 核、15.7 GB RAM、沒有 Docker）執行。

| 檔案 | 用途 |
|---|---|
| `run_all.sh` | 一次重跑全部：啟動 Rustrak → 跑 App 與流量（A 預設分組）→ 壓力測試 → 截圖 → 再跑一次（B 加 3 行修正） |
| `rustrak.toml` | Rustrak 啟動設定：固定專案 id 與 DSN、實測用帳號與 API token（只用在本機） |
| `app.py` | 有三個 bug 的 FastAPI 小網店；`sentry_sdk.init` 指到 Rustrak；`EVENT_DUMP` 另存送出的事件；`GROUP_BY_PLACE=1` 啟用 3 行指紋修正 |
| `traffic.py` | 打 280 個請求（180 個會出錯），再用 Rustrak API 讀回 issue 列表 |
| `traffic_A.json`／`traffic_B.json` | 原始輸出：預設 32 件、修正後 3 件 |
| `events_A.jsonl`／`events_B.jsonl` | sentry-sdk 真正送出的 180 則事件（每行一則，約 41 KB） |
| `bench.py`／`bench.json` | 壓力測試：用 events_A 的真實事件改編號送 20,000 則，量記憶體峰值、磁碟、處理時間 |
| `shots.py`／`shot-issues-A.png` | 登入本機看板截圖（頁面上的 rustrak-issues.jpg 由它縮成 JPG） |
| `prepare_demo.py` | 把 traffic／events 整理成頁面 Demo 用的 `../demo-data.json`，並對帳每件的次數 |
| `requirements.txt` | Python 套件版本 |
| `qa_check.py` | 頁面 Demo 的互動測試（`oss.py qa`／`live` 會跑） |

## 重跑

```bash
git clone https://github.com/rustrak/rustrak && cd rustrak && git checkout v0.36.1
(cd apps/server && cargo build --release)                       # 4 核約 13 分鐘
pnpm install --ignore-scripts --filter @rustrak/dashboard...
for p in client plugin ui; do (cd packages/$p && pnpm run build); done
(cd apps/dashboard && pnpm run build)
python3 -m venv venv && venv/bin/pip install -r requirements.txt
bash run_all.sh <rustrak>/apps/server/target/release/rustrak <rustrak>/apps/dashboard/dist venv/bin/python /tmp/rt-runs
python3 prepare_demo.py
```

註：實測用的是 v0.36.1（commit 7dec59e）。bench 的每秒 366 則推測主要受限於 Python 送件端（沒有另外量 CPU），不代表 Rustrak 的上限。bench.json 的 rss_after_mb（83.0）比取樣峰值（82.2）高，代表 50 ms 取樣會漏掉真正的峰值。頁面截圖來自一次只跑流量的執行；run_all.sh 已改成在壓測前截圖。
