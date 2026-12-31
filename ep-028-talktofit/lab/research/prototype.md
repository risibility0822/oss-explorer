# 原型調查：動作小抄

調查日期：2026-12-31。E1–E8 是 GitHub issue，內文用 GitHub 搜尋 API 讀；E8 的討論串（#7、#12）另外用網頁讀了作者的回覆。
E9、E10 的網站在這個環境打不開，只讀到搜尋摘要，頁面上引用時都有寫明。

## 來源

- **E1**（issue，2016-01-25）[wger：More flexible PDFs](https://github.com/wger-project/wger/issues/261)：開源健身程式的作者自己開的需求：課表 PDF 應該能連動作圖片和備註一起印，而不只有表格。2016-02 結案
- **E2**（issue，2026-12-23）[openGym：Optional 3D view for exercises](https://github.com/DuarteSantos8/openGym/issues/2266)：使用者說現有動作影片只有一個固定角度，想轉過去看手肘和腳的位置，也想放慢；點名要用 TalktoFit。仍開著
- **E3**（issue，2026-12-28）[Request: 11 exercises we use that are not in the library yet](https://github.com/cihataykas/talktofit-3d-exercises/issues/22)：做教練與學員 app 的團隊，把整套影片換成這些 3D 動作，還缺 11 個；教練把課表連示範交給學員是真實用法
- **E4**（issue，2026-12-24）[A photo of a handwritten session becomes a workout](https://github.com/kit-g/heart-of-yours/issues/913)：有人用紙本記錄，或教練把課表寫在白板上，之後得重打一次；比對動作名稱時不確定的要標出來
- **E5**（issue，2026-12-25）[Handwritten session: text reading plus our own parser](https://github.com/kit-g/heart-of-yours/issues/926)：列出大家實際怎麼寫課表：Bench 3x8 60、Squat 5/5/4 @100、RDL 3×10 40kg；原型的解析照這些寫法做
- **E6**（issue，2026-05-29）[Printable workout guide](https://github.com/carlheinmostert/TrainMe/issues/585)：教練工具要印出來的動作圖被橫向拉扁，開發者自己回報。仍開著
- **E7**（issue，2026-12-27）[Thanks, and an idea to make the data much smaller](https://github.com/cihataykas/talktofit-3d-exercises/issues/20)：自己做家用健身程式的人，嫌原始檔太大，把 159 個動作從 84 MB 壓到 3.3 MB；可見直接拿來用會卡在檔案大小
- **E8**（issue，2026-12-26）[Provenance and commercial use rights](https://github.com/cihataykas/talktofit-3d-exercises/issues/12)：想商用的人追問動作和人體模型的來源；作者回覆自己做的、沒用參考影片，但沒有第三方查證
- **E9**（competitor，2026-12-31）[WorkoutLabs Train 價目頁](https://workoutlabs.com/train/pricing/)：給教練排課、印圖文講義的付費服務。搜尋摘要寫每月 29 美元起；官網在這個環境打不開，金額沒有親自核對
- **E10**（article，2026-12-31）[肩部運動教學的隨機試驗（搜尋摘要）](https://pmc.ncbi.nlm.nih.gov/articles/PMC5046969)：用「錯誤示範加修正」的影片教動作，一週後的準確度和物理治療師當面教差不多（13.66 對 13.46，p=0.64）；只看到摘要

## 需求

1. **課表要連動作圖一起印**（E1、E3、E6、E9）。
2. **一個角度看不清楚，想轉、想放慢，也想知道錯在哪**（E2、E10）。
3. **課表已經寫好了，不想重打**（E4、E5）：各種縮寫都要看得懂，看不懂要說。
4. **3D 檔太大、來源要說清楚**（E7、E8）。

提醒：E1、E4、E5、E6 是開發者寫給自己專案的需求，不是一般使用者的抱怨；直接出自使用者的是 E2、E3、E7、E8。沒有找到健身房使用者在論壇上的原話（Reddit 在這個環境連不到）。

## 三個構想

| 構想 | 給誰做什麼 | 依據 | 需求 | 做得出來 | 好玩 |
|---|---|---|---|---|---|
| **動作小抄**（選這個） | 給照課表練、但記不住姿勢的人：貼上課表，印出每個動作的樣子 | E1、E2、E3、E4、E5、E6、E9、E10 | 4 | 5 | 5 |
| 教練的示範連結 | 給教練：挑一個動作和角度，傳一段會動的示範給學員 | E2、E3 | 4 | 4 | 3 |
| 動作瘦身包 | 給做健身 app 的人：勾選動作，下載壓縮好的 3D 檔 | E7、E8 | 3 | 5 | 2 |

## 為什麼選它

想把動作圖跟課表印在一起的需求，開源健身程式十年前就有人提；付費服務靠這個收月費。這個專案剛好同時有正確和錯誤示範，角度又能轉，一張紙就能講完。

## 原型不做

- 女生身體
- 拍照讀手寫課表
- 記錄重量
- 帳號
- 雲端存檔
