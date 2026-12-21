# 原型調查：SFX Kit（第 021 集）

調查日：2026-12-22。網頁都是資料，原話少於 15 字，其餘是自己的話。
限制：E1–E4 用 GitHub API 讀了 issue 內文。這個環境連不到一般網站（wyzowl.com 回 ENOTFOUND），所以 E5–E9 只讀了 WebSearch 摘要，沒有打開原頁；日期寫查詢日；E5 是討論串的時間（2024 年 1 月，meta.json 只能填到日所以記 2024-01-01）；E8 是該頁標示的查核日。E2 要的是旁白與音樂，只當「聲音功能不足」的旁證，不是音效需求的直接證據。

## 來源

| ID | 類型 | 標題 | 網址 | 日期 | 它說明了什麼 |
|---|---|---|---|---|---|
| E1 | issue | Recordly #443 Auto-add synced click & typing sound effects | https://github.com/webadderallorg/Recordly/issues/443 | 2026-05-08 | 錄影做教學的人手動補點擊、打字聲很花時間，想要自動、對準到格、匯出時直接配好 |
| E2 | issue | OpenScreen #310 Add sound options | https://github.com/siddharthvaddem/openscreen/issues/310 | 2026-04-03 | 想加旁白、音樂（不是音效），不想為了聲音再開另一個剪輯軟體；issue 已關閉 |
| E3 | issue | Cap #527 Add click sound | https://github.com/CapSoftware/Cap/issues/527 | 2025-05-09 | 使用者只要求一件事：滑鼠點擊時配點擊聲 |
| E4 | issue | Cap #2340 Multiple audio clips per audio track | https://github.com/CapSoftware/Cap/issues/2340 | 2026-09-23 | 一條音軌只能放一個音檔，影片裡要放幾個短音效就很難用 |
| E5 | forum | Adobe 論壇：Can I auto-add a sound effect between all clips（搜尋摘要） | https://community.adobe.com/t5/premiere-pro-discussions/can-i-auto-add-a-sound-effect-between-all-clips-like-adding-a-video-transition-between-all-clips/td-p/14378922 | 2024-01 | 專業剪輯軟體的使用者也想在每個切換處自動放音效；得到的回答是要手動 |
| E6 | article | How to Add Whoosh Effects in DaVinci Resolve 21（搜尋摘要） | https://davinciresolve21.com/blog/how-to-add-whoosh-effects-in-davinci-resolve | 2026-12-22 | 教學要人放大波形、把最響處對到畫面，不能只看檔案的左邊緣 |
| E7 | article | Clueso：Using sound effects sparingly（搜尋摘要） | https://www.clueso.io/cluebooks/making-tasteful-screen-recording-videos--using-sound-effects-sparingly | 2026-12-22 | 螢幕錄影的音效少即是多，不要每次點擊都配音：要能快速刪掉建議 |
| E8 | competitor | Epidemic Sound 價格整理（第三方，搜尋摘要） | https://recurdash.com/subscription-pricing/epidemic-sound | 2026-07-31 | 訂閱制音效庫年付每月約 9.99 美元；停訂後新影片不能再用，對時間仍要自己來 |
| E9 | competitor | FocuSee 游標設定（搜尋摘要） | https://focusee.imobie.com/features/auto-zoom-and-cursor-animation.htm | 2026-12-22 | 付費錄影軟體已有點擊聲，但只有用它錄的影片能用，既有影片幫不上 |

使用者的聲音：E1–E5；競品：E8、E9。SFX Kit 自己的 repo 還沒有任何 issue，所以需求來自「做同一件事的人」。

## 需求整理

1. **做示範影片的人要音效，但不想手動對時間**（E1、E3、E5）。
2. **不想為了聲音換一個剪輯軟體**（E2、E4）：錄影工具的音訊功能很陽春。
3. **對得準、而且不要太多**（E6、E7）：最響處要落在畫面上；建議要容易刪掉。

## 三個構想

| 構想 | 給誰用來做什麼 | 依據 | 需求 | 做得出 | 想玩 |
|---|---|---|---|---|---|
| **無聲影片配音台**（選這個） | 自己做產品示範影片的人：找出畫面變化，配好音效，下載影片 | E1 E4 E5 E6 | 4 | 4 | 5 |
| 音效對點表 | 剪輯師：輸入時刻，查出音效該從哪裡開始放 | E5 E6 | 3 | 5 | 2 |
| 按鍵音效試聽台 | 做 App 介面的人：在假介面上試按鈕聲，打包帶走 | E3 E7 | 2 | 5 | 3 |

## 為什麼選配音台

補音效最煩的是對時間，SFX Kit 剛好替每個音標了對點，mediabunny 又能在瀏覽器裡換音軌而不重新壓縮畫面，三件事接起來就能從影片走到影片。「音效對點表」直接變成配音台的時間表下載。

## 原型不做的部分

背景音樂、辨認畫面內容（只看得出哪裡變了）、變速貼合動作長度、雲端存檔。
