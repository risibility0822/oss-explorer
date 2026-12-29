# 第 026 集 lab：地名上圖

原型＝你的清單 → `places.mjs`（拆出國家、州）→ Tachyon（WebAssembly，找候選）→ `judge.mjs`（決定燈號）→ 地圖、表格、CSV／GeoJSON／PNG。全部在瀏覽器裡跑。

| 檔案 | 用途 |
|---|---|
| `data_select.py`、`data_names.py`、`data_extra.py`、`make_dump.py`、`build_index.sh` | GeoNames → Photon 傾印格式 → `tachyon build` → `world.idx.gz` |
| `port/tachyon-wasi.diff` | 對 Tachyon 0.2.20（commit 8c748cb）原始碼的全部修改 |
| `port/tachyon-web/`、`port/stubs/` | 薄包裝（瀏覽器版與原生對照版共用同一個 `ask()`）；記憶體映射與 zstd 的替身 |
| `src/engine.mjs`、`src/worker.src.mjs` | 載入 WASM 和索引、在 Worker 裡查 |
| `src/judge.mjs`、`src/places.mjs` | 本集自己寫的規則：燈號、國家與州的拆法。Tachyon 沒有這些 |
| `src/names.mjs`、`src/names_build.mjs` | 「這是不是它的完整名字」的指紋表（`app/names.bin`），圓點要靠它 |
| `src/table.mjs`、`src/map.mjs`、`src/app.src.mjs`、`src/samples.mjs` | 讀表格、地圖、介面、範例 |
| `src/build.sh`、`src/sample_build.mjs` | 打包到 `app/`；範例答案 `app/sample.json` 也是同一個引擎算的 |
| `src/eval.mjs` → `out/eval.json` | 機場考卷：每種燈號的正確率、打錯字、跟原生版逐題比對 |
| `src/exact.mjs` → `out/exact.json` | 對照組：一字不差的比對 |
| `start.sh` | 頁面上的「五分鐘上手」 |
| `qa_check.py` | 操作原型，讀回下載的檔案 |
| `page.html`、`page.css`、`build_page.py`、`mkmeta.py` | 產生頁面、meta.json、調查紀錄 |

## 重跑

```bash
# 1. 原始碼
cd port && git clone https://github.com/marselnenaj/tachyon && (cd tachyon && git checkout 8c748cb && cargo build --release && patch -p1 < ../tachyon-wasi.diff)
# 2. 瀏覽器版與原生對照版
cd tachyon-web && cargo build --release --lib --target wasm32-wasip1 && cargo build --release --bin tachyon-web-native
# 3. 索引（下載約 630 MB）
sh ../../build_index.sh <geonames 資料夾> ../tachyon/target/release/tachyon
# 4. 考試（考題：OpenFlights 的 airports.dat）
cd ../../src && npm i --ignore-scripts
node eval.mjs <wasm> <world.idx> <names.bin> airports.dat <tachyon-web-native> eval.json
node exact.mjs <dump.jsonl> <extra.tsv> airports.dat eval.json exact.json
```

考卷的規則：城市去重後 7,094 題；第一名離機場 100 公里內算對。燈號規則是看著這份考卷調的，所以分數偏樂觀。機場名單裡的城市有些是村落、舊名或罕見拼法，查不到不一定是引擎的錯。

授權：本集程式碼 MIT；`app/world.idx.gz`、`app/names.bin` 由 GeoNames 資料做成（CC BY 4.0）；`app/tachyon.wasm` 由 Tachyon（MIT，見 `app/LICENSE-tachyon.txt`）編成。
