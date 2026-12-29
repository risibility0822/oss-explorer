# 原型調查：地名上圖

調查日期：2026-12-29。E1–E6 用 GitHub API 讀了 issue 原文，E7、E8 讀了 GitHub 上的檔案。
商業服務的官網（Geocodio、csv2geo、G2、OSMF 官網）在這個環境連不到，所以沒有把它們當證據；搜尋摘要裡看到的價格也沒有寫進頁面。

## 來源

- **E1**（issue，2025-05-15）[Mixed structured and unstructured queries](https://github.com/komoot/photon/issues/893)：用 Photon 批次把資料庫的地址補上座標，常配到完全不同的城市；想用城市、國家欄位限制範圍
- **E2**（issue，2025-01-09）[Feature: Batch Requests](https://github.com/komoot/photon/issues/859)：希望一次送很多筆查詢，不要一筆一筆問；這個許願隔天就結案
- **E3**（issue，2026-09-14）[Geocoding: provider-neutral … offline adapters](https://github.com/Limes-Labs/limes-axis/issues/653)：開發團隊的規格：地址不能悄悄送到外面；有多個候選時交給人看，不能默默變成精確座標
- **E4**（issue，2026-09-21）[bulk-import events into a region from CSV](https://github.com/sydevs/SahajCloud/issues/828)：活動管理員要一次匯入幾百場活動的 CSV，實體活動用地址＋城市＋國家查座標，線上活動只用城市＋國家；查不到的列為錯誤，先看過再送出
- **E5**（issue，2026-10-11）[Offline reverse geocoding with ExifTool's Geolocation database](https://github.com/LibrePhotos/librephotos/issues/2302)：公共服務約 1.1 秒才能查一筆，一萬張照片要等三小時以上，而且每個位置都送給第三方；想改成離線的 GeoNames 資料
- **E6**（issue，2026-12-16）[FR: very low matching rate](https://github.com/marselnenaj/tachyon/issues/60)：Tachyon 的使用者拿 1,000 個法國地址批次測，721 個沒對到門牌；大量查詢的人在意的是命中率
- **E7**（competitor，2024-12-25）[geocode-excel（README）](https://github.com/sanand0/geocode-excel)：用 Excel 巨集每格查一次，教學範例就是「城市＋國家」清單；只能在 Windows 用，每格只回一組座標
- **E8**（other，2026-12-29）[Nominatim Usage Policy](https://github.com/openstreetmap/owg-website/blob/gh-pages/policies/nominatim.md)：免費公共服務每秒最多一次；小量、一次性的批次可以，禁止拿整份城鎮或郵遞區號清單去查，也請人不要送個人資料

## 需求

1. **一整份清單要一次換成座標**（E1、E2、E4、E6、E7）：免費公共服務只容許小量、一次性的批次（E8），自己架又要會管伺服器。
2. **配錯了要說**（E1、E3、E4）：同名城市、打錯字、欄位混在一起，都會得到看起來很正常的錯座標。
3. **清單不想交給別人**（E3、E5、E8）：客戶、活動、照片的位置都算敏感資料。

提醒：E3、E4、E5 是開發團隊自己的規格或提案，不是一般使用者的許願；「貼上清單」的網頁做法是我們從 E4、E7 推出來的，沒有人直接這樣要求。

## 三個構想

| 構想 | 給誰做什麼 | 依據 | 需求 | 做得出來 | 好玩 |
|---|---|---|---|---|---|
| **地名上圖**（選這個） | 給手上只有一欄城市名、想放上地圖的人 | E1、E2、E3、E4、E6、E7、E8 | 5 | 5 | 4 |
| 照片補地名 | 給整理相簿的人：丟照片，離線補上拍攝的城鎮 | E5、E8 | 4 | 3 | 3 |
| 地址欄自動完成 | 給做表單的人：下載一個不連外的地名輸入框 | E3、E8 | 3 | 4 | 2 |

## 為什麼選它

五個來源都是「一整份清單要座標」。卡住的不只是查詢，而是配錯了沒人說，還有清單不想外流。Tachyon 小到能放進瀏覽器，三件事可以一起解決。

## 原型不做

- 街道門牌
- 直接讀 Excel 檔
- 接上試算表
- 記住上次怎麼選
- 帳號
- 雲端存檔
