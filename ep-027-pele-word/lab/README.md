# 第 027 集 lab：帶圖交件

原型＝Markdown → weavon（讀成結構）→ `fit.js`（請 Pele 用幾種排法畫，挑印出來看得清楚的）→ PNG → weavon（做成 Word）→ `app.js` 補尺寸、橫放頁、字型。全部在瀏覽器裡跑。

| 檔案 | 用途 |
|---|---|
| `src/app.js` | 介面、找圖、預覽、組 Word 檔 |
| `src/fit.js` | 量「印出來幾 pt」、換排法、SVG 轉 PNG |
| `src/mend.js` | 「幫我修」的六條規則 |
| `src/samples.js` | 三份範例（內容是虛構的） |
| `src/corpus.mjs` | 從 Mermaid 12.1.0 官方文件抽出 518 個範例 |
| `src/bench.cjs` → `out/bench.json`、`out/bench-summary.json` | 三種畫法的成功數、放進 A4 後的字級、時間 |
| `src/svgtest.mjs` → `out/svg.docx` | 對照組：Pele 的 SVG 直接放進 Word 會變黑塊 |
| `out/sop.docx`、`out/sop.pdf` | 原型下載的 Word 檔，和 LibreOffice 轉出的 PDF |
| `start.sh` → `out/start.txt` | 頁面上的「五分鐘上手」 |
| `qa_check.py` | 操作原型，讀回下載的檔案 |
| `demo.html`、`page.html`、`page.css`、`build_page.py`、`mkmeta.py` | 產生頁面、meta.json、調查紀錄 |

## 重跑

```bash
export BUILD=<空資料夾>; cp package.json $BUILD; (cd $BUILD && npm i --ignore-scripts && node node_modules/esbuild/install.js)
bash build.sh
git clone --depth 1 --branch mermaid@12.1.0 https://github.com/mermaid-js/mermaid
node src/corpus.mjs mermaid/packages/mermaid/src/docs/syntax corpus.json
node src/bench.cjs corpus.json out/bench.json      # 約 1 分鐘
node src/svgtest.mjs out/svg.docx && soffice --headless --convert-to pdf out/svg.docx
```

字級是「每張圖全部文字的中位數」，紙是 A4 直式、四邊 2.54 公分。頁面的 `black.png`、`good.png` 是把兩個 Word 檔用 LibreOffice 24.2 轉成 PDF 後裁下來的。

授權：本集程式碼 MIT。`app/` 內含 Pele（MIT）、weavon（MIT OR Apache-2.0，第三方聲明見 `app/NOTICES-weavon.md`）、JSZip（MIT）。
