# 第 021 集實驗室

2026-12-22 在雲端工作區實際執行：2 核、無顯示卡、Chromium（Playwright）、Node 22、Python 3、ffmpeg。
SFX Kit 1.0.0（CC0）、mediabunny 1.66.8、@mediabunny/aac-encoder 1.66.8、esbuild 0.28.2。

## 怎麼重跑

需要 ffmpeg、Python 的 numpy，以及 Playwright＋Chromium（工作區已內建；別的機器先 `npx playwright install chromium`）。

```bash
git clone --depth 1 https://github.com/wyzowl/sfx-kit /tmp/sfx-kit
python3 lab/build_sounds.py /tmp/sfx-kit sounds.json lab/out/sync.json      # 對點統計、中文名稱、波形
for f in $(find /tmp/sfx-kit/sounds -name '*.wav'); do ffmpeg -i $f -sample_fmt s16 -compression_level 12 sfx/$(basename $f .wav).flac; done
for v in A B C; do node lab/make_videos.mjs $v lab/videos; done              # 測試影片＋標準答案
sh lab/build.sh                                                               # 打包 app/
(cd .. && python3 -m http.server 8021) &
node lab/measure.mjs http://127.0.0.1:8021/ep-021-sfx-kit/ /tmp/exp           # 偵測、輸出、對時
python3 lab/make_page.py /tmp                                                 # 頁面上的三張圖
```

## 檔案

| 檔案 | 用途 |
|---|---|
| src/detect.js | 畫面變化 → 時刻 → 建議音效（純函式） |
| src/engine.js | 讀影片、混音、輸出（mediabunny） |
| src/app.js | 原型介面 |
| build.sh、package.json、package-lock.json | 打包與鎖定版本 |
| build_sounds.py → out/sync.json | 320 個音的對點，加上自己量的最響位置 |
| make_videos.mjs → videos/ | 三支自製影片與標準答案；A 用來調規則，B、C 只驗收 |
| measure.mjs → out/measure.json | 真 Chromium 跑原型：偵測對答案、聲音偏移、畫面封包比對 |
| make_page.py | 用上面的輸出畫出頁面的圖 |
| research/prototype.md | 原型調查 |
| qa_check.py | `oss.py qa`／`live` 用的互動測試 |
