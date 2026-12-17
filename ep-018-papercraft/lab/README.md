# 第 018 集 lab：紙上立體卡（papercraft）

2026-12-17 在雲端工作區（2 核心、無 GPU、Chromium 軟體繪圖）實際執行。

| 檔案 | 用途 |
|---|---|
| `build/card-scene.js` | 我寫的唯一場景檔：依網址參數（theme、msg、to、mood、size）在 papercraft 的官方 `harness.js` 上放紙片。papercraft 本身一行都沒改。 |
| `build/build.sh` | 用 esbuild 把 card-scene.js＋papercraft（`skills/papercraft/assets`）＋three.js 0.187.0 打包成 `../stage.bundle.js`，並把 mediabunny 1.66.8 打包成 `../mediabunny.bundle.js`。 |
| `build/package.json`、`build/package-lock.json` | 鎖定 three、mediabunny、esbuild 版本。 |
| `build/PAPERCRAFT_COMMIT` | 打包時用的 xikhar/papercraft commit。 |
| `measure.py` | 量測：三個主題各蓋 3 次場景（計時、紙片數）、存完成畫面；用原型頁面做 3 次 6 秒影片（計時、大小）；存生日主題的紙聲音軌並算波形。 |
| `out/measure.json` | measure.py 的原始輸出（頁面上的長條圖與波形直接讀它）。 |
| `out/theme-*.jpg` | 三個主題的完成畫面（720×720，harness 逐格前進 5 秒後擷取）。 |
| `out/sample-birthday.*` | 原型頁面「下載影片」按鈕在這台機器上做出的範例影片。 |
| `out/audio-birthday.wav` | harness `renderAudio(6)` 合成的紙聲音軌。 |
| `qa_check.py` | 互動測試：自己的資料（海邊、直式）→ 下載 PNG、影片 → 分享連結重開還原 → 載入範例。 |
| `research/prototype.md` | 原型調查：9 個來源、需求整理、三個構想與評分。 |

## 重跑

```bash
git clone https://github.com/xikhar/papercraft /tmp/papercraft && git -C /tmp/papercraft checkout $(cat build/PAPERCRAFT_COMMIT)
cd build && npm ci --ignore-scripts && PC=/tmp/papercraft/skills/papercraft/assets ./build.sh
cd ../../.. && python3 -m http.server 8766 &   # repo 根目錄
python3 ep-018-papercraft/lab/measure.py
```
