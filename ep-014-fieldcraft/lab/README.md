# 第 014 集 lab：FieldCraft 懸臂梁

2026-12-11 在雲端工作區實際執行。所有數字都從這裡的原始輸出來。

| 檔案 | 用途 |
|---|---|
| `recipe.py` | 產生 FieldCraft 指令（JSON）：長 10、截面 1×1 的懸臂梁，E=1000、ν=0、尖端往下 1；`timoshenko()` 算課本答案 4.024。頁面 Demo 不用它：`wrap/src/lib.rs` 在 Rust 裡建同一根梁（同樣的角點、面名、材料、載重）。 |
| `native_mcp.py` | 用官方 `fieldcraft-cli 0.10.1`（GitHub Releases 的 linux-x86_64 tar.gz）的 MCP 伺服器 `batch` 工具執行一串指令。 |
| `sweep_native.py` → `sweep_native.json` | 3 種元素 × 沿梁 1/2/5/10/20/40 段 × 厚度 1/2/4 層，共 54 組，各跑 3 次。 |
| `wrap/` | 我們自己寫的約 70 行包裝（`src/lib.rs`）：只用 FieldCraft 的 model／mesh／solver 三個套件，網格照抄 `mesh.block` 指令、材料與邊界用 FieldCraft 存檔格式、呼叫 `solve_static`，編成 WebAssembly（頁面的 `fcmini.js`、`fcmini_bg.wasm`）。沒有改 FieldCraft 的程式碼。`src/main.rs` 是同一份程式的原生版，用來先對答案。 |
| `build.sh` | 怎麼從 FieldCraft 0.10.1 原始碼編出頁面用的 `fcmini_bg.wasm`、`fcmini.js`。 |
| `browser_bench.py` → `browser_bench.json` | 在 Chromium 裡用頁面的 WebAssembly 解 21 組，各 3 次取中位數，並跟 `sweep_native.json` 對答案。 |
| `qa_check.py` | `oss.py qa`／`live` 會跑的互動測試：點每個元素按鈕、拉每個段數，檢查畫面數字、格數、跟原生版一致。 |

重跑：

```bash
curl -LO https://github.com/tangency-labs/fieldcraft/releases/download/v0.10.1/fieldcraft-0.10.1-linux-x86_64.tar.gz && tar xzf fieldcraft-0.10.1-linux-x86_64.tar.gz
python3 sweep_native.py fieldcraft-0.10.1-linux-x86_64/bin/fieldcraft-cli > sweep_native.json
bash build.sh            # 約 3 分鐘（第一次要抓相依套件）
python3 browser_bench.py > browser_bench.json
```

另外試過把整個指令引擎（`fieldcraft-engine`）編成 WebAssembly：25 分鐘、294 MB（程式碼段 159 MB），太大放棄；但它跑出的結果跟官方版逐位相同（hex8 20×2×2 尖端 -3.573333333347199）。
