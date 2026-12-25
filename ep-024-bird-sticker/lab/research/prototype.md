# 原型調查：鳥單貼紙機

調查日期：2026-12-25。E1–E7 用 GitHub API 讀了原文；E8–E11 的網站在這個環境連不到，只讀了搜尋結果的摘要。

## 來源

- **E1**（issue，2026-11-29）[Are the bird stickers intended to face the same direction?](https://github.com/alchaincyf/huashu-bird-sticker/issues/24)：有人正拿這些貼紙拼鳥海報，在意排在一起好不好看
- **E2**（issue，2026-11-26）[Everybird 作者的合作提案](https://github.com/alchaincyf/huashu-bird-sticker/issues/21)：用這套貼紙的拼圖網站，不到三週有約 13.5 萬次造訪、做出 2.1 萬張拼圖
- **E3**（issue，2026-12-11）[Advanced Sticker Production and Print Workflow](https://github.com/tracedraw/tracedraw/issues/5850)：想要自動白邊、切線、省料排版；回覆說 TraceDraw 都已經有，12-14 結案。需求是真的，但會用軟體的人已有解
- **E4**（issue，2026-11-26）[Smart Automatic Nesting](https://github.com/tracedraw/tracedraw/issues/4460)：想要把不規則形狀自動排緊；回覆說 Shape Nesting 已存在
- **E5**（issue，2026-12-03）[Sticker sheet generator](https://github.com/AdaFPC/inkcutter/issues/35)：切割機使用者想不靠官方軟體，做出有白邊、排好版的貼紙頁
- **E6**（issue，2026-11-09）[Export eBird data into inbox/](https://github.com/TimmDay/tim-birds/issues/6)：賞鳥的人手上有 eBird 匯出的 CSV，可以直接當輸入
- **E7**（issue，2026-11-25）[希望花叔能够回应两点争议](https://github.com/alchaincyf/huashu-bird-sticker/issues/18)：使用者在意圖的正確性和照片授權，工具要說清楚哪些圖有疑慮
- **E8**（competitor，2026-12-25）[Everybird（搜尋摘要）](https://everybird.yusuftaleb.com/)：同一套貼紙做成拼圖和 A4 到 A1 海報，匯入 eBird；沒查到切線
- **E9**（competitor，2026-12-25）[My Bird Wall（搜尋摘要）](https://mybirdwall.com/life-list-poster)：訂做個人鳥單海報賣 39 到 199 美元，代表有人願意付錢
- **E10**（other，2026-12-25）[Cricut Print Then Cut 說明（搜尋摘要）](https://help.cricut.com/hc/en-us/articles/360009387274)：現有做法：先印再切，紙張大小要設對，不然切不準
- **E11**（search，2026-12-25）[Etsy 鳥貼紙（搜尋摘要）](https://www.etsy.com/listing/1540150479)：現成的鳥貼紙組賣幾美元到 28 美元，沒查到能照個人鳥單訂做的

## 需求

1. **把自己的鳥單變成看得到、摸得到的東西**（E1、E2、E6、E8、E9）：現在有拼圖和海報，沒查到能剪下來的。
2. **做貼紙時不想手動描切線、手動排版**（E3、E4、E5、E10、E11）：白邊、切線、省紙三件事常常一起被提到。會用繪圖軟體的人已經有 TraceDraw（免費、開源，E3、E4 的回覆都這樣說）；缺的是不用學軟體、從名單直接做到貼紙的路。
3. **想知道這些 AI 圖能不能放心用**（E7）：正確性和參考照片授權都有人質疑。

提醒：E3、E4 出自同一套繪圖軟體的 issue，而且回覆說功能已經有了；E5 是作者自己的開發計畫，都不是賞鳥的人。「賞鳥的人想要貼紙」是由 E1、E2、E9 推測的，沒有找到有人直接這樣要求。

## 三個構想

| 構想 | 給誰做什麼 | 依據 | 需求 | 做得出來 | 好玩 |
|---|---|---|---|---|---|
| **鳥單貼紙機**（選這個） | 給有鳥單的人：貼上名單，拿到能印能剪的貼紙頁 | E1、E2、E3、E4、E5、E6 | 4 | 5 | 5 |
| 真實比例的鳥牆 | 給老師和家長：所有鳥照真實大小比例排在一起 | E2、E8 | 2 | 4 | 4 |
| 參考照片授權查詢器 | 給想賣鳥商品的人：查每張貼紙參考了誰的照片 | E7、E9 | 3 | 5 | 2 |

## 為什麼選它

拼圖和海報已經有人做；切線和省紙排版有 TraceDraw，但要會用軟體、自己找圖。沒查到能從一份鳥單直接做到貼紙頁的工具。

## 原型不做

- 切割機的對位標記
- 旋轉貼紙來省紙
- CMYK 色彩轉換
- 線上下單
- 帳號
