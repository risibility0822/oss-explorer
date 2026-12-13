# 第 015 集實驗室

這些是製作本集時在雲端工作區實際執行的腳本與原始輸出（2026-12-14 台灣時間；JSON 裡的日期是 UTC）。環境：Python 3.13.18、Node 22、Playwright 內建 Headless Chromium 160、Pyodide 314.0.8（Python 3.14.2）。

原專案：[gary23w/f-ck_data_brokers](https://github.com/gary23w/f-ck_data_brokers) commit `0f3228765c540602406c6ed24dc95cb68cf69aaa`（2026-12-13 21:11 UTC），版本 1.0.0，MIT。

## 怎麼重跑

```bash
git clone https://github.com/gary23w/f-ck_data_brokers /tmp/fdb && git -C /tmp/fdb checkout 0f32287
python3 -I lab/record_cases.py /tmp/fdb lab/cases.json   # 跑原專案的回信測試，錄下每句的 CPython 判讀
pip install playwright==1.58.0                            # 或用已安裝的 Playwright
python3 lab/parity.py                                      # 在 Chromium 裡用 Pyodide 判讀同樣的句子並比對
```

`../fdb-1.0.0.zip` 是原專案 `src/fuck_data_brokers/`（所有 .py、data/*.json、LICENSE）原封不動打包，沒有改任何一行。

## 結果

- `record_cases.py`：原專案 28 個回信測試全過；呼叫 `replies.classify` 2,116 次，不重複 564 句。CPython 判讀分布：received 110、unclear 108、done 90、no_record 89、wants_id 70、use_form 30、wants_details 23、refused 23、moved 12、bounced 5、click_link 4。
- `parity.py`：564 句在 Pyodide 裡判讀結果與 CPython 逐句相同（564／564），連跑 3 次結果不變。中位數：Pyodide 啟動 1,638 ms（本機 http 伺服器，不含網路下載）、載入原專案 458 ms、564 句判讀 116 ms。
- 名單數字（頁面圖 1）：`brokers.json` 1,718 列，`source` 欄第一段：california registry 625、texas registry 455、oregon registry 397、reported 180、platform 61；沒有 `same_as` 欄（不是別州重複登記）的 970 列；`email` 空白：1,718 列裡 162 列，970 家裡 83 家（頁面用 83）。合併後各來源：california 625、reported 179、platform 61、texas 57、oregon 48。用下面這行重算：
  `python3 -I -c "import json,collections;b=json.load(open('src/fuck_data_brokers/data/brokers.json'))['brokers'].values();print(collections.Counter(x['source'].split(',')[0] for x in b))"`
- 頁面範例回信的判讀（qa_check.py 的 EXPECT）是用 CPython 對原專案跑出來的：wants_id、use_form、wants_details、refused、refused、received、done。

## 檔案

| 檔案 | 用途 |
|---|---|
| record_cases.py | 跑原專案 tests/test_replies.py，把每次 `replies.classify` 的輸入與結果錄成 cases.json |
| cases.json | 564 句測試回信與 CPython 的判讀（原始輸出） |
| parity.py / parity.html | 在 Chromium 裡載入 Pyodide 與原專案，判讀 564 句並比對、計時 |
| parity.json | 比對與計時的原始輸出 |
| research/prototype.md | 原型調查：9 個來源、需求整理、三個構想與評分 |
| qa_check.py | `oss.py qa`／`live` 用的互動測試：用自己的資料走完整個流程、7 個範例、下載 .eml |
| ../decoder.py | 頁面的接線程式：呼叫原專案函式並轉成 JSON |
