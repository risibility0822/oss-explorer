# 原型調查：特效表情貼機（2026-12-24）

E1–E6 用 GitHub API 讀了原文；E7–E11 的網站在排程環境連不到，只看了搜尋摘要，沒有打開原頁。

## 來源

- **E1**（issue，2025-11-19）[slack-gif-creator: 7MB emoji marked Slack Ready](https://github.com/anthropics/skills/issues/116)：工具只檢查長寬，7 MB 的表情貼也說可以上傳，使用者要它守住 128 KB
- **E2**（issue，2026-03-10）[slack-emo #37 超過 128KB](https://github.com/joshyeom/slack-emo/issues/37)：表情工具的作者發現轉出來的檔案會超標，結果無法登錄到 Slack
- **E3**（issue，2020-12-14）[Emotes get unnecessarily compressed](https://github.com/joyn-gg/EmoteManager/issues/11)：沒超過 256 KB 也被壓縮，變得更糊：只該在需要時才壓
- **E4**（discussion，2026-11-02）[pixelfx #3 browser pixel editor](https://github.com/patch-gg/pixelfx/pull/3)：有人把 207 種特效搬進網頁編輯器，讓不寫程式的人也能匯出 GIF
- **E5**（issue，2026-11-04）[pixelfx #6 Isometric FX](https://github.com/patch-gg/pixelfx/issues/6)：遊戲開發者想要斜視角的特效
- **E6**（issue，2026-12-04）[pixelfx #26 YouTube](https://github.com/patch-gg/pixelfx/issues/26)：影片創作者已經把特效放進營利影片
- **E7**（forum，2026-12-24）[Discord 社群：Gif filesize limits（搜尋摘要）](https://support.discord.com/hc/en-us/community/posts/360030679412-Gif-filesize-limits)：使用者抱怨壓進 256 KB 會傷畫質
- **E8**（competitor，2026-12-24）[MakeEmoji（搜尋摘要）](https://www.makeemoji.com)：現有做法：上傳圖片套搖晃、旋轉、派對效果，匯出 GIF
- **E9**（competitor，2026-12-24）[Custom Emojis Maker（搜尋摘要）](https://apps.apple.com/us/app/custom-emojis-maker/id1237455461)：做自訂表情的 App 以每週 3.99 美元收費
- **E10**（other，2026-12-24）[Slack 說明：自訂表情（搜尋摘要）](https://slack.com/help/articles/206870177-Add-custom-emoji-and-aliases-to-your-workspace)：規定：128 KB 以內、動畫最多 50 格，正方形透明底最好
- **E11**（other，2026-12-24）[Discord 開發者文件：Emoji（搜尋摘要）](https://docs.discord.com/developers/resources/emoji)：規定：表情最大 256 KiB，超過會被退回

## 整理出的需求

1. **傳得上去**：做表情貼的人，做完才發現超過大小或格數（E1、E2、E10、E11）。
2. **不要壓過頭**：已經放得下就別再壓（E3、E7）。
3. **不寫程式也能用這些特效**（E4）。另外，遊戲開發者（E5）和影片創作者（E6）也在用，這是另外兩個構想的來源。

## 三個構想

- ✅ **特效表情貼機**：給想用自己表情貼的人：放一張圖，變成 16 張傳得上去的 GIF（依據 E1、E2、E3、E7、E8；需求 4、做得出來 5、好玩 5）
- **特效調色輸出台**：給遊戲開發者：挑特效、換色，輸出遊戲引擎讀得懂的圖檔（依據 E4、E5；需求 3、做得出來 5、好玩 3）
- **影片特效疊圖**：給剪片的人：選一種特效，輸出透明背景的影片疊上去（依據 E4、E6；需求 3、做得出來 2、好玩 4）

## 為什麼選這個

「做得出來卻傳不上去」有兩個工具的 issue 提到，也有人抱怨壓過頭。pixelfx 又剛好能把任何圖當主角，整個流程可以在瀏覽器裡走完。

影片疊圖要輸出透明背景的影片，瀏覽器的支援不一致，所以沒選。

## 原型不做

- 自動去背
- 直接送進 Slack 或 Discord
- 同時套兩種特效
- LINE、WhatsApp 貼圖格式
- 帳號
