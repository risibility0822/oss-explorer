# 第 013 集 lab：unkernel

2026-12-10 在雲端工作區（4 核 Intel Xeon 2.1 GHz、Ubuntu、Node 22.23、Playwright 內建 Chromium 158.0.8127.88）實際執行。

| 檔案 | 用途 |
|---|---|
| `workloads.sh` | 8 項工作（開程式、讀寫、管線、小檔、迴圈、排序、gzip、SHA-256），瀏覽器裡的 unkernel 與原生 Linux 都跑這一份 |
| `bench.html` | 只開機、不畫畫面的測試頁（載入 `../../vendor/unkernel-0.3.0-261208/`） |
| `bench.js` | Playwright：開新分頁開機、記錄各階段時間，把 workloads.sh 一行行打進終端機；輸出 `bench_unkernel.json`、`bench_unkernel_log.txt` |
| `native.sh` | 原生對照：Ubuntu `busybox-static` 1.36.1，K=20 重複，跑 5 輪；輸出 `native_raw.txt` |
| `summarize.py` | 算中位數與倍數 → `summary.json`（頁面上的數字都來自這裡） |
| `serve_range.py` | 支援 Range 分段讀取的本機靜態伺服器（Alpine 映像是分段讀的） |
| `package.json` | 鎖定的版本：unkernel、xterm.js、esbuild |
| `build_term.sh` | 把 xterm.js 打包成 `../term.bundle.js` |
| `qa_check.py` | 互動測試：開機、每個按鈕、輸入框、直接打字、重新開機 |
| `review.json` | 兩位審查員的判定（oss.py review 寫入） |

## 重跑

```bash
apt-get install -y busybox-static          # 原生對照組
sh native.sh > native_raw.txt
python3 serve_range.py 8766 <repo 根目錄> &
node bench.js 5                             # 需要 playwright（工作區已裝）
python3 summarize.py
```

## 注意

- 計時用 `/proc/uptime`（10 ms）；bench.js 也用主機時鐘量了一次（`hostMs`），兩者相差 0.04 秒內（最大 0.038）。
- 原生是 x86 版 busybox 1.36.1（靜態連結），unkernel 裡是 Alpine 的 aarch64 版 busybox 1.37.0。
- 開機時間不含網路下載（從本機伺服器載入）。
