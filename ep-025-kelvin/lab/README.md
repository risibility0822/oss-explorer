# 第 025 集 lab：板子外殼機

原型＝Kelvin（讀 `.kicad_pcb`）→ `case.js`（決定開口、柱子、牆）→ Sculta（做出 3D 外殼並檢查）→ 3MF／STEP／STL。全部在瀏覽器的 Worker 裡跑。
本集的程式碼（lab/、app/）採 GPL-3.0-or-later，跟 Kelvin、Sculta 相同；全文在 `app/LICENSE`。

| 檔案 | 用途 |
|---|---|
| `port/boardcase/` | 我們寫的薄包裝：用 Kelvin 引擎讀板子，輸出 JSON |
| `port/kelvin-wasi.diff`、`port/stubs/` | 讓 Kelvin 編成 wasm32-wasip1 的修改：瀏覽器沒有的功能換成替身；連網、JPEG、動態函式庫是空殼。讀板子的程式沒改 |
| `src/case.js` | 板子 → 外殼的規則與 Sculta 腳本 |
| `src/engines.js`、`src/worker.js`、`src/view.js`、`src/app.js` | 兩個引擎的呼叫、Worker、3D 檢視、介面 |
| `src/sculta-edge.mjs` | Sculta 0.5.1 的 `lib/edge.mjs`，原封不動 |
| `build.sh` | 打包 `app/app.js`、`app/worker.js` |
| `bench.mjs` → `out/bench.json` | 15 塊板子：讀檔、做兩種外殼、查封閉與碰撞、計時 |
| `parity.sh` → `out/parity.txt` | WASM 版與原生版輸出逐位元組比對 |
| `crosscheck.py` → `out/crosscheck.json` | 另寫的解析器核對零件數、孔位、孔徑、板厚、外框 |
| `assembly.mjs` → `out/assembly.txt` | 板子放得進底座、上蓋蓋得下來、USB-C 插頭進得去 |
| `slice.py` → `out/slice.json` | PrusaSlicer 切片；TurboCase 1.8.0 跑同一批檔案 |
| `steps.mjs`、`figs.py` | 頁面上的圖 |
| `start.sh` | 頁面上的「五分鐘上手」 |
| `qa_check.py` | 操作原型，讀回下載的檔案 |
| `page.html`、`page.css`、`demo.html`、`build_page.py`、`mkmeta.py` | 產生頁面、meta.json、調查紀錄 |

## 重跑

```bash
git clone https://github.com/hridaya423/kelvin && cd kelvin && git checkout 0d1240d      # 讀 port/kelvin-wasi.diff 套用修改
cp -r ../lab/port/boardcase crates/ && cp -r ../lab/port/stubs ..                         # 空殼套件放在 kelvin 旁邊
cargo update -p native-tls --precise 0.2.99; cargo update -p libloading --precise 0.8.99; cargo update -p mozjpeg --precise 0.10.99
S=<wasi-sdk 33 的資料夾>; export CC_wasm32_wasip1=$S/bin/clang AR_wasm32_wasip1=$S/bin/llvm-ar \
  CFLAGS_wasm32_wasip1="--sysroot=$S/share/wasi-sysroot -D_WASI_EMULATED_MMAN -D_WASI_EMULATED_SIGNAL -D_WASI_EMULATED_PROCESS_CLOCKS"
cargo build --target wasm32-wasip1 --profile small -p boardcase                           # 4 核約 3 分半；要 8 GB 以上記憶體
cd ../lab && npm i --ignore-scripts && sh build.sh . && node bench.mjs ../app/kelvin.wasm ../app/sculta.wasm <板子資料夾> <輸出資料夾>
```

原生對照版：同一個 `boardcase`，用沒套 `kelvin-wasi.diff` 引擎修改的原始碼編（三個空殼套件仍在），約 14 分鐘。

## 15 塊測試板子（2026-12-28 從 GitHub 下載，檔案沒改）

| 名稱 | 來源 |
|---|---|
| usb-c-switch（範例） | bobdrzyzgula/USB-C-Switch-Board，MIT |
| esp32-sensor | ronaldsieber/ESP32SmartBoard_PCB，MIT |
| esp32-c3（範例） | Ans1S/esp32-c3-iot-sensor-board，PCB/Version 4，MIT |
| picodev | DhruvaG2000/RP2040_Dev_Board，picoDevR02（沒有畫外框） |
| fusb302 | bentwire/USB-C-FUSB302-PI |
| esp32-s3-74th | 74th/esp32-dev-boards，ESP32-S3-WROOM-1 |
| fan-controller | merlindorin/esp32-fan-controller |
| haxophone | cardonabits/haxo-hw |
| rp2040-dev | Coderbeeko/rp2040-custom-devboard |
| sstv | vaugerbird/sstv-backpack，v1.2 |
| framework-mcu | FrameworkComputer/ExpansionCards，Microcontroller |
| esp8266aq | tenderlove/esp8266aq，pcb-smd |
| pd-injector | Jana-Marie/PD-Injector（外框有 0.05 公釐的縫） |
| ergotravel | jpconstantineau/ErgoTravel，PCB_Choc_LED |
| protoboard（範例，檔名 glove-controller） | ciborg971/ProtoBoard，MIT |

只有三個範例放進本 repo，授權見 `app/boards/LICENSES.txt`。
