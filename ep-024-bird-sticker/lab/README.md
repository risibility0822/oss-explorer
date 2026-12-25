# 第 024 集 lab：鳥單貼紙機

原型＝alchaincyf/huashu-bird-sticker（圖與鳥名）→ d3-contour（切線）→ pdf-lib（PDF）。全部在瀏覽器裡算。

| 檔案 | 用途 |
|---|---|
| `select_birds.py` | 從 species.json 挑鳥，只收參考照片授權全部公開的；統計各類授權的種數 |
| `make_data.py` | 裁邊、縮到 400 px（保留原檔的 AI 產生標記）、做 `app/birds.json` 與 `app/others.json` |
| `src/engine.js` | 白邊外擴、細縫填圓、描切線、照外形排版、長方形框對照組 |
| `src/export.js` | PDF（切線是向量，可選 CutContour 特別色）、SVG、300 dpi PNG |
| `src/app.js` | 名字比對、CSV、介面 |
| `pack_sets.py` | 三個範例的圖各包成一個檔，減少請求 |
| `build.sh` | 打包成 `app/app.js` |
| `bench.py` → `out/bench.json` | 948 種切線、20 份名單排版、13 種語言鳥名 |
| `figs.py` → `fig-*.webp`、`out/steps.html` | 頁面上的圖 |
| `check_pdf.py`、`qa_check.py` → `out/pdf-check.json` | 操作原型，讀回下載的檔案 |
| `start.py` → `out/start.txt` | 頁面上的「五分鐘上手」 |
| `demo.html`、`page.html`、`page.css`、`build_page.py`、`mkmeta.py` | 產生頁面、meta.json、調查紀錄 |

## 重跑

```bash
git clone --filter=blob:none --sparse https://github.com/alchaincyf/huashu-bird-sticker   # 本集用 commit a425bee
cd huashu-bird-sticker && git sparse-checkout set data && cd ..
python3 -I lab/select_birds.py huashu-bird-sticker sel.json     # 名單；再把名單上的貼紙下載到 raw/
python3 lab/make_data.py huashu-bird-sticker sel.json raw && python3 lab/pack_sets.py
mkdir deps && cp lab/package.json deps/ && (cd deps && npm i --ignore-scripts) && sh lab/build.sh deps
python3 -m http.server 8124   # 在 repo 根目錄
python3 lab/bench.py http://localhost:8124/ep-024-bird-sticker/
```

收錄的 948 種＝每個繁殖區取「有俗名的語言數」最多的前幾名（當作大家比較可能認識的替代指標），加上編輯手選的名鳥。「綠繡眼」「喜鵲」「翠鳥」三個臺灣俗名由編輯補上。
Python 套件：playwright、pillow、numpy、shapely、pymupdf、pikepdf。
鳥圖：huashu-bird-sticker by Huashu，AI 繪製，CC BY 4.0。
