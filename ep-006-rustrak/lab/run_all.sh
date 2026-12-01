#!/bin/bash
# 重跑整個實驗：bash run_all.sh <rustrak 執行檔> <dashboard dist 目錄> <python（裝好 requirements.txt）> <工作目錄>
set -e
BIN=$1; DASH=$2; PY=$3; W=$4; LAB=$(cd "$(dirname "$0")" && pwd)
start_rt () {  # $1 資料夾 $2 port
  rm -rf "$1"; mkdir -p "$1"
  ( cd "$1" && DATABASE_URL="sqlite://$1/rustrak.db?mode=rwc" SESSION_SECRET_KEY=$(openssl rand -hex 32) \
    RUSTRAK_CONFIG=$LAB/rustrak.toml HOST=127.0.0.1 PORT=$2 PUBLIC_URL=http://127.0.0.1:$2 \
    RUSTRAK_DASHBOARD_DIR=$DASH exec "$BIN" > "$1.log" 2>&1 ) &
  RT_PID=$!; sleep 3
}
for V in A B; do
  start_rt $W/data_$V 8080
  [ $V = B ] && export GROUP_BY_PLACE=1 || unset GROUP_BY_PLACE
  rm -f $LAB/events_$V.jsonl
  SENTRY_DSN=http://0123456789abcdef0123456789abcdef@127.0.0.1:8080/1 EVENT_DUMP=$LAB/events_$V.jsonl \
    $PY -m uvicorn --app-dir $LAB app:app --port 9001 > $W/app_$V.log 2>&1 &
  APP_PID=$!; sleep 3
  $PY $LAB/traffic.py http://127.0.0.1:9001 http://127.0.0.1:8080 $LAB/traffic_$V.json
  kill $APP_PID; wait $APP_PID 2>/dev/null || true
  if [ $V = A ]; then
    # 截圖後，壓力測試：同一台 Rustrak，再灌 20,000 則真的 Python 錯誤事件
    python3 $LAB/shots.py http://127.0.0.1:8080 $LAB/shot-issues-$V.png || true   # 壓測前截圖：每件次數＝流量本身
    $PY $LAB/bench.py http://127.0.0.1:8080 $RT_PID $W/data_A $LAB/events_A.jsonl 20000 $LAB/bench.json
  fi
  kill $RT_PID; wait $RT_PID 2>/dev/null || true
done
