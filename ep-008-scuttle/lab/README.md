# 第 008 集 lab：scuttle

2026-12-03 在雲端工作區（Linux x86_64、4 核、Go 1.26.1）實際執行。scuttle 取自 https://github.com/Continuum-AI-Corp/scuttle main 分支 commit `44b5d16`。

| 檔案 | 用途 |
|---|---|
| `wasm/main.go`、`wasm/go.mod`、`wasm/go.sum` | 把 scuttle 的公開函式（keygen、seal、open、bench）包成瀏覽器可呼叫的 WebAssembly。只呼叫 scuttle 自己的 API，不重寫密碼學。輸出 `../scuttle.wasm` |
| `measure/main.go`、`measure/go.mod` | 本機量測：金鑰與封套大小、純 X25519 對照組、四種 log 的壓縮後大小、速度（300 次中位數）、綁定測試 |
| `measure_output.json` | 上面那支的原始輸出（頁面上的數字都從這裡來） |
| `browser_bench.py`、`browser_bench.json` | 用 Chromium 打開本集頁面，呼叫 WASM 的 bench（30 次中位數 × 3 輪） |
| `qa_check.py` | `oss.py qa`／`live` 用的互動測試：封存、四種開法、換範例、自訂中文、量速度、機制圖 |
| `review.json` | 內容與設計審查員的回覆 |

## 重跑

```bash
git clone https://github.com/Continuum-AI-Corp/scuttle /home/claude/work/ep-008/src/scuttle   # go.mod 的 replace 指向這裡
cd /home/claude/work/ep-008/src/scuttle && git checkout 44b5d16 && GOTOOLCHAIN=go1.26.1 go test -short ./...
cd <repo>/ep-008-scuttle/lab/measure && GOTOOLCHAIN=go1.26.1 go run . > ../measure_output.json
cd ../wasm && GOOS=js GOARCH=wasm GOTOOLCHAIN=go1.26.1 go build -trimpath -ldflags="-s -w" -o ../../scuttle.wasm .
cp "$(GOTOOLCHAIN=go1.26.1 go env GOROOT)/lib/wasm/wasm_exec.js" ../../
python3 -m http.server -d <repo>/ep-008-scuttle 8765 &  python3 ../browser_bench.py
```

`GOTOOLCHAIN=go1.26.1` 會從 proxy.golang.org 自動下載 Go 1.26.1。

## 注意

- `measure` 用的「對話」是固定亂數種子從小詞庫組出來的，重複度比真實 log 高，壓縮率偏樂觀。
- 純 X25519 對照組：同樣用 Go 1.26 `crypto/hpke`（HKDF-SHA256、AES-256-GCM）封 32 bytes，只把 KEM 換成 DHKEM(X25519)。
- 瀏覽器的 `performance.now`／Go `time` 在 WASM 裡精度約 0.1 ms，數字是近似值。
