# 原型調查：板子外殼機

調查日期：2026-12-28。E1、E6、E7、E9 讀了網頁，E2–E5 用 GitHub API 讀了原文，E8 實際裝起來跑，E10 只看搜尋摘要。KiCad 論壇、Hackaday、Codeberg、Fiverr 在這個環境連不到。

## 來源

- **E1**（issue，2021-09-02）[Design an enclosure](https://github.com/cardonabits/haxo-hw/issues/3)：電子薩克斯風作者的板子沒有外殼。志工手工建模，KiCad 匯出的 3D 檔只有部分零件，近三年後才有人印出一版確認開口和尺寸
- **E2**（issue，2026-11-27）[spark cannot make a 3D case for a board](https://github.com/xmejkal/spark/issues/1911)：做電路板工具的團隊寫：現在只能手畫外殼或買盒子，想要從板子直接產生；候選的 YAPP_Box、TurboCase 都要另裝 OpenSCAD
- **E3**（issue，2026-10-04）[UX Collapses when exact measurements are required](https://github.com/hew3d/hew/issues/36)：使用者拿尺量一塊 RP2350-Zero 小板，想做有幾個開口的簡單外殼，在 3D 軟體裡卡在尺寸和 LED 開孔位置
- **E4**（issue，2026-09-30）[Cutout aperture alignment](https://github.com/tscircuit/tscircuit/issues/5262)：外殼的旋鈕、USB-C、開關開口跟零件對不上；而且電路檢查全過，也不代表裝得進去
- **E5**（issue，2025-01-19）[Fit adjustment for Lid/Base](https://github.com/mrWheel/YAPP_Box/issues/118)：上下蓋太緊，每次都要銼或磨，希望間隙可以調
- **E6**（issue，2023-01-16）[Advice about STP exporting/KiCad?](https://github.com/mrWheel/YAPP_Box/issues/13)：用 KiCad 的人想把盒子和板子放在一起核對，卡在檔案格式互轉
- **E7**（competitor，2026-12-28）[YAPP_Box（README）](https://github.com/mrWheel/YAPP_Box)：544 顆星的外殼產生器；板子長寬、每根柱子、每個開口都要自己打數字
- **E8**（competitor，2026-12-28）[TurboCase 1.8.0（實際安裝執行）](https://pypi.org/project/turbocase/)：讀 KiCad 檔產生 OpenSCAD 範本；要裝 Python，接頭開口要先在板子檔補高度欄位
- **E9**（competitor，2026-12-28）[嘉立創 EDA 外殼擴充（README）](https://github.com/easyeda/eext-pcb-enclosure-generator)：上個月才出的同類工具：要用嘉立創 EDA；AI 模式要自備模型金鑰，也有本機參數模式
- **E10**（search，2026-12-28）[Fiverr 外殼設計（搜尋摘要）](https://www.fiverr.com/hsayedhaikel/design-enclosure-or-casing-for-your-pcb-and-product)：很多人接案替電路板畫外殼，代表有人願意花錢解決（沒查到可靠的價格）

## 需求

1. **板子畫好了，不想再重畫一次外殼**（E1、E2、E6、E10）：孔位、接頭位置都在板子檔裡，現在卻要匯出、轉檔、再建模，或花錢請人畫。
2. **不想用尺量、手打數字**（E3、E7、E8、E9）：現有產生器要輸入每個開口，或要裝軟體、在板子檔補資料。
3. **印之前就想知道裝不裝得進去**（E1、E4、E5）：開口對不上、上下蓋太緊，都是印完才發現。

提醒：E2 是開發團隊的內部規劃，E4 是另一套電路工具自己的回報，不是一般玩家的許願。沒有人直接要求「網頁版、免安裝」，這是我們從 E2、E8 的安裝門檻推測的。

## 三個構想

| 構想 | 給誰做什麼 | 依據 | 需求 | 做得出來 | 好玩 |
|---|---|---|---|---|---|
| **板子外殼機**（選這個） | 給自己畫電路板的人：放板子檔，下載能列印的外殼 | E1、E2、E3、E4、E5、E6、E7、E8、E9、E10 | 5 | 4 | 5 |
| 外殼對位檢查器 | 給已經有外殼的人：疊上板子，看開口有沒有對準 | E1、E4、E6 | 3 | 3 | 3 |
| 板子量尺卡 | 給要手畫外殼的人：印一張標好孔位和接頭尺寸的紙 | E3、E7 | 3 | 5 | 2 |

## 為什麼選它

每個來源卡的都是同一段：板子檔裡明明有孔位和接頭位置，還要自己量、自己畫。YAPP_Box 要手打數字，TurboCase 要裝軟體。沒查到放檔案就能直接下載、免安裝的網頁工具。

## 原型不做

- 卡扣上蓋
- 背面的接頭
- 文字刻印
- 帳號
- 雲端存檔
