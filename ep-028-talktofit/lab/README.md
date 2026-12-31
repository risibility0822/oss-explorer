# 第 028 集 lab：動作小抄（TalktoFit 3D Exercises 2.4.1）

2026-12-31 執行。Python 3.13（numpy、Pillow）、Node.js 22、three 0.188.0、esbuild 0.28.2。

| 檔案 | 用途 |
|---|---|
| `pack.py` | 把原專案的 `data/` 重新編碼成 `../data/`（只取 male 身體），輸出大小在 `out/pack.json` |
| `mkcatalog.py`、`names-zh.txt`、`labels-zh.txt` | 684 個中文動作名、143 種錯誤名稱，合成 `../data/catalog.json` |
| `src/unpack.js` | 瀏覽器端解碼，還原成原專案播放器吃的格式 |
| `src/studio.js` | 用原專案的 ExercisePlayer 拍照（播放器原始碼沒改） |
| `src/match.js`、`src/corpus.mjs`、`src/matchtest.mjs` | 課表解析與動作比對；考題；`out/match-test-first.json` 是第一次考的成績，`match-test.json` 是修完後 |
| `src/measure.mjs`、`measure.sh` | 684 個動作全部比對：壓縮誤差、對錯差距 → `out/measure.json`、`out/measure-summary.json` |
| `src/app.js`、`demo.html`、`page.html`、`page.css`、`values.py`、`build_page.py`、`mkmeta.py` | 原型與頁面 |
| `shots.py` | 文章裡的臥推對照圖 |
| `start.sh`、`out/start.txt` | 五分鐘上手的指令與輸出 |
| `qa_check.py` | 互動測試（oss.py qa／live 會跑） |
| `research/prototype.md` | 原型調查 |

## 重跑

```bash
git clone --branch v2.4.1 https://github.com/cihataykas/talktofit-3d-exercises /tmp/ttf
export TTF=/tmp/ttf BUILD=/tmp/build; mkdir -p $BUILD && cp package.json $BUILD/ && (cd $BUILD && npm install)
python3 pack.py $TTF/data ../data > out/pack.json && python3 -I mkcatalog.py $TTF/data
bash build.sh && bash measure.sh && node src/matchtest.mjs dev test
python3 mkmeta.py && python3 build_page.py
```
