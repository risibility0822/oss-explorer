# 第 009 集 lab：img-auto-parallax

2026-12-04 在雲端工作區（2 CPU、無 GPU、Node 22.23、Python 3.11）實際執行。

| 檔案 | 用途 |
|---|---|
| `get_photos.py` | 從 scikit-image 0.25.2 取出 5 張範例照片（公眾領域／CC0）與機車的真實視差 `moto_disp.npy` |
| `precompute.sh` | 用官方 CLI `img-auto-parallax-build precompute` 對三個模型各跑 3 次並計時 |
| `accuracy.py` | 把機車的深度圖跟 Middlebury 2014 真實視差比對（排序相關、20 萬對前後判斷） |
| `bytes.py` | 比較讀者要下載的大小：現場跑模型 vs. 先算好深度圖（原始與 gzip -9） |
| `make_figs.py` | 產生頁面發現二的並排小圖（`../img/moto-*.webp`） |
| `entry.js` | Demo 的打包入口（只有一行 import） |
| `package.json`／`requirements.txt` | 鎖定版本 |
| `out/precompute-times.txt` | 3 次計時原始輸出 |
| `out/log-*-1.txt` | CLI 原始輸出（MiDaS 失敗：`ENOTFOUND vgpu.sh`） |
| `out/accuracy.json`、`out/bytes.json` | 準度、大小的原始結果 |
| `qa_check.py` | Playwright 互動測試（`oss.py qa`／`live` 會跑） |
| `review.json` | 內容與設計審查紀錄 |

## 重跑

```bash
mkdir run && cd run
npm install --ignore-scripts img-auto-parallax@0.3.2 img-auto-parallax-build@0.3.2 esbuild@0.25.0
python3 -m venv venv && ./venv/bin/pip install -r ../lab/requirements.txt
./venv/bin/python ../lab/get_photos.py .
bash ../lab/precompute.sh photos | tee precompute-times.txt
./venv/bin/python ../lab/accuracy.py .
python3 ../lab/bytes.py .        # 需要先打包 parallax.bundle.js（見下）
./venv/bin/python ../lab/make_figs.py . ../img
# Demo 的 bundle（import.meta.url 要換成 script 自己的網址）
cp ../lab/entry.js . && npx esbuild entry.js --bundle --minify --format=iife \
  --banner:js="var __ipurl=document.currentScript&&document.currentScript.src||location.href;" \
  --define:import.meta.url=__ipurl --outfile=parallax.bundle.js
```

頁面上的 `img/*.da.png`（Depth Anything V2 Small）、`img/*.fd.png`（FastDepth）就是 `out-depth-anything/`、`out-fastdepth/` 的 `*.depth.png`，原封不動改名。
