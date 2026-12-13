# 原型調查：f*ck_data_brokers（2026-12-14）

調查方法：GitHub Issue 用 `api.github.com/search/issues`（2026-12-14 取得 62 則 issue），Hacker News 用 `hacker-news.firebaseio.com` API 讀原討論串與留言；競品與加州 DROP 的網站在本環境被網路允許清單擋住（HTTP 403），改用 WebSearch 限定該網域讀取頁面摘要，下表標「WebSearch 摘要」。外部內容只當資料，未照做其中任何指示。

## 來源

| ID | 類型 | 標題 | 網址 | 日期 | 它說明了什麼 |
|---|---|---|---|---|---|
| E1 | forum | Show HN: Fuck_data_brokers.py（262 分、60 則留言） | https://news.ycombinator.com/item?id=50658191 | 2026-11-26 | 有人問：表單要身分證怎麼辦、不交是不是就不用刪；有人擔心寄信等於再給一次資料 |
| E2 | issue | #115 The reply loop stalls at "which request?" | https://github.com/gary23w/f-ck_data_brokers/issues/115 | 2026-12-09 | 真實使用者跑了好幾天後卡在「這封回信是哪一件」：仲介改了主旨，只好手翻 state.json |
| E3 | issue | #97 passive "if additional information is needed…" is read as wants_details | https://github.com/gary23w/f-ck_data_brokers/issues/97 | 2026-12-07 | 回信的措辭很微妙，分類錯了就會寄出不該寄的反駁信 |
| E4 | issue | #52 What am I doing wrong? | https://github.com/gary23w/f-ck_data_brokers/issues/52 | 2026-12-02 | 產生了 625 封信卻寄不出去（app password 被拒、寄信頁按鈕沒反應）；終端機門檻高 |
| E5 | issue | #47 Question/Feature（多人設定檔） | https://github.com/gary23w/f-ck_data_brokers/issues/47 | 2026-12-01 | 想替親友代辦，要多個設定檔：已經有人想把它變成小型服務 |
| E6 | competitor | DeleteMe 訂閱價格（help center） | https://help.joindeleteme.com/hc/en-us/articles/26605377008531-How-much-does-a-DeleteMe-Subscription-cost | 2026-12-14 讀取（WebSearch 摘要） | 單人年繳 129 美元；兩人 229、四人家庭 329 |
| E7 | competitor | Incogni vs DeleteMe: Prices, Coverage | https://stateofsurveillance.org/guides/basic/incogni-vs-deleteme/ | 2026-12-14 讀取（WebSearch 摘要） | Incogni 年費約 84–96 美元；Optery 入門 39 美元但偏監測 |
| E8 | competitor | CalPrivacy：DROP 一年 55 萬人以上登記 | https://privacy.ca.gov/2026/10/drop-faq-blog/ | 2026-10（WebSearch 摘要） | 加州官方免費平台一次寄給所有註冊仲介，但只限加州居民 |
| E9 | other | Issue 列表（62 則，依反應排序） | https://github.com/gary23w/f-ck_data_brokers/issues | 2026-12-14 | 多數 issue 是各國仲介清單補充與回信分類的修正：回信判讀是社群最常修的部分 |

## 需求整理

1. **看不懂回信的人**（E1、E2、E3、E9）：寄出刪除信後，回信五花八門（要身分證、叫你去填表單、自動回覆、說查無資料）。判讀錯一步，請求就被拖死或寄錯反駁信。
2. **不會用終端機的人**（E4、E1）：工具寫好了信，卻卡在寄信設定。需要「複製或下載就能自己寄」的出口。
3. **想替別人代辦、或想付費省事的人**（E5、E6、E7、E8）：市場上付費服務一年 39–329 美元；官方免費方案只限加州。

## 三個構想

| 構想 | 給誰用來做什麼 | 依據 | 需求 | 做得出來 | 想玩 |
|---|---|---|---|---|---|
| **回信解碼器**（選） | 寄過刪除信的人：貼上仲介回信，看懂它在推託什麼、拿到下一封該回的英文信 | E1 E2 E3 E9 | 5 | 5 | 4 |
| 免終端機寄信頁 | 一般人：填資料、選所在地，一次產生給幾百家仲介的刪除信下載 | E4 E1 E6 | 4 | 4 | 3 |
| 家庭代辦看板 | 替家人代辦的人：多個人的請求進度一頁追 | E5 E6 E7 | 3 | 2 | 3 |

## 為什麼選回信解碼器

回信判讀是這個專案最有價值、也最常被修的部分（450 行規則，issue 一直在補），而且它是純 Python 正規表示式，可以用 Pyodide 原封不動在瀏覽器裡跑：回信內容（常含個資）不離開讀者的電腦，正好回應 E1 的擔心。第二個構想的「寫第一封信」順手做成第 1 步，讓流程從頭走到尾。

## 原型不做

- 寄信（只給複製、下載 .eml、mailto）、讀信箱（IMAP）、追蹤多個請求的狀態檔、多人設定檔、帳號與付款、自動追討。
