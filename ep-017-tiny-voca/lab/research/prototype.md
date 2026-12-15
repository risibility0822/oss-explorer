# 原型調查：tiny-voca（第 017 集）

調查日期：2026-12-16（台灣時間）。說明：排程環境的 WebFetch 只能開 GitHub、Hugging Face 等允許清單內的網站（gamedeveloper.com、itch.io、producthunt.com、nexusmods.com、elevenlabs.io、andrew.ooo 都回 ENOTFOUND）。GitHub／Hugging Face 上的來源（E1–E7）是用 API 或 raw 讀原文；其他網站（E8–E11）內容來自 WebSearch 回傳的摘要，已在「怎麼讀的」欄註明。

## 來源

| ID | 類型 | 標題 | 網址 | 日期 | 怎麼讀的 | 說明了什麼 |
|---|---|---|---|---|---|---|
| E1 | competitor | gritfish/vo_coder README | https://github.com/gritfish/vo_coder | 2017-08-14 | raw README 全文 | 有人專門做「從試算表批次產生臨時配音」的工具：要裝 Node.js、Grunt，靠 Google 翻譯的朗讀，現在多半壞了 |
| E2 | other | Jurph/solar #31：Record real voice clips for pilot_default and controller_default | https://github.com/Jurph/solar/issues/31 | 2026-03-10 | GitHub 搜尋 API 讀全文 | 太空交通管制模擬，所有對白都由 Chatterbox TTS 合成；這兩個檔是聲音複製用的參考音檔（48 kHz），目前先複製別的片段暫代。只說明「聲音檔要能隨時替換」，不是臨時對白的直接證據（審查後更正） |
| E3 | dependents | GitThisJoel/tiny-reader README | https://github.com/GitThisJoel/tiny-reader | 2026-11-19 | raw README 全文 | 社群拿 tiny-voca 做 Firefox 朗讀外掛：重點是「在瀏覽器裡跑、文字不離開電腦」 |
| E4 | dependents | ilyaizen/CopySpeech README | https://github.com/ilyaizen/CopySpeech | 2026-03-20（repo 建立日） | raw README 全文 | 剪貼簿朗讀工具把 tiny-voca 設成預設本機引擎，可一鍵安裝：小模型適合當預設 |
| E5 | dependents | Wereling1992/voca-server README | https://github.com/Wereling1992/voca-server | 2026-11-18 | raw README 全文 | 有人把它包成仿 OpenAI 語音介面的伺服器：想用免費、離線的東西取代付費語音服務 |
| E6 | issue | tiny-voca #12「中文版本」 | https://github.com/n4ze3m/tiny-voca/issues/12 | 2026-11-22 | GitHub 搜尋 API 讀全文 | 中文使用者自己照訓練方法做了中文版：只會英文是最大的限制 |
| E7 | other | Hugging Face 模型頁 n4ze3m/tiny-voca | https://huggingface.co/n4ze3m/tiny-voca | 2026-11-14（建立日；數字查於 12-16） | API 讀模型卡與檔案清單 | 建立 1 個月下載 44,273 次；提供 8 MB 的網頁版單一檔案，能直接放進網頁 |
| E8 | article | Goldfire Studios：Prototyping dialogue with Google Text-to-Speech（Game Developer 轉載） | https://goldfirestudios.com/prototyping-dialogue-with-google-text-to-speech | 查詢日 2026-12-16（原文日期未讀到） | WebSearch 摘要（網站連不到） | 遊戲公司用語音合成 API 把每句台詞存成檔案做對白原型，真人錄好再換檔重新匯入 |
| E9 | competitor | 線上語音服務與免費額度（alternativeto、smallest.ai 比較文） | https://alternativeto.net/software/elevenlabs | 查詢日 2026-12-16 | WebSearch 摘要（廠商說法） | ElevenLabs 每月 5–22 美元起；免費網站有每週字數上限、要上傳文字 |
| E10 | review | andrew.ooo：tiny-voca review | https://andrew.ooo/posts/tiny-voca-review-4-5m-parameter-cpu-text-to-speech/ | 查詢日 2026-12-16 | WebSearch 摘要（網站連不到） | 評測者建議用在網頁、資訊站、手機等「一個清楚的英文聲音就夠」的地方，有聲書要選更大的模型 |
| E11 | search | 英文跟讀練習工具搜尋（ondoku3、AnyToSpeech 等） | https://ondoku3.com/en/post/shadowing/ | 查詢日 2026-12-16 | WebSearch 摘要（廠商說法） | 學英文的人想要逐句、可調慢的範本語音；多數工具要上網、有字數限制 |

## 需求整理

1. **做遊戲、動畫、App 原型的人需要「先有聲音」**：對白要在作品裡聽過才知道長短和節奏對不對，但真人錄音很晚才來，於是先放臨時語音，之後換檔（E1、E8）。（補充：E2 只說明聲音檔要能隨時替換，不是臨時對白的直接證據。）舊工具要裝一堆東西，還靠別人的服務（E1）。
2. **不想為了「臨時」的東西付月費、上傳劇本**：線上服務按月收費或限字數，而且劇本要送到別人的伺服器（E5、E9）。
3. **想要一個在本機、在瀏覽器裡跑的小模型**：社群作品都強調離線、不上傳（E3、E4、E7）。
4. **學英文的人想要逐句慢速範本**（E10、E11），但 tiny-voca 怪字常念錯，拿來當發音標準有風險。

## 三個構想

| 構想 | 給誰用來做什麼 | 依據 | 需求 | 做得出來 | 想玩 |
|---|---|---|---|---|---|
| **A. 臨時對白配音包（選）** | 做遊戲、動畫、App 原型的人：台詞表變成一句一個 WAV，打包下載 | E1 E5 E8 E9 | 4 | 5 | 5 |
| B. 英文跟讀卡 | 學英文的人：文章拆句、慢速念、下載音檔 | E10 E11 | 3 | 4 | 3 |
| C. 網頁朗讀外掛 | 想用聽的讀文章的人 | E3 E4 | 3 | 3 | 2 |

## 為什麼選 A

需求具體：有人專門做過工具（E1），遊戲公司也公開寫過這套做法（E8）。tiny-voca 的優點剛好對上：8 MB 能整個放進網頁、不用上傳、Apache-2.0 可商用；「臨時」語音也不怕它只有兩個普通的聲音。B 的風險是發音不準會教錯；C 社群已經有 Tiny Reader 和 CopySpeech。

## 原型不做

中文與其他語言、用自己的聲音、情緒語氣、直接匯入遊戲引擎（Unity／Godot 外掛）、念法字典存檔、帳號與雲端存檔、MP3／OGG 輸出（只出 WAV）。
