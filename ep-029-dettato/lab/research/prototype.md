# 原型調查：Dettato（2027-01-01）

## 來源

| 編號 | 類型 | 標題 | 日期 | 說明了什麼 |
|---|---|---|---|---|
| E1 | forum | [HN：強制單一樂器？](https://news.ycombinator.com/item?id=50579487) | 2026-11-20 | 上傳純鋼琴錄音，輸出卻拆成鋼琴、吉他、鼓；想要全部放在同一軌。作者回覆目前只能事後自己改 |
| E2 | issue | [dettato #9：Let the caller say which instruments are in the recording](https://github.com/kobimusic/dettato/issues/9) | 2026-12-27 | 另一個人直接送程式碼，想讓使用者先說錄音裡有哪些樂器。已關閉 |
| E3 | issue | [dettato #6：Midi results ARE quantized](https://github.com/kobimusic/dettato/issues/6) | 2026-11-25 | 有人放大來看兩個音的先後，覺得細微的時間差不見了；作者看不出被對齊。後來發問的人自己做了測試，兩套工具都有偏差 |
| E4 | forum | [HN：想學編曲的吉他手](https://news.ycombinator.com/item?id=50579207) | 2026-11-20 | 吉他手不太會彈鍵盤，想用它幫忙聽寫弦樂編曲 |
| E5 | forum | [HN：鋼琴獨奏聽寫](https://news.ycombinator.com/item?id=50580460) | 2026-11-20 | 丟一段鋼琴獨奏，對自己這種演奏者來說聽寫快很多 |
| E6 | forum | [HN：上傳歌曲、選樂器、開始練](https://news.ycombinator.com/item?id=50064618) | 2026-10-12 | MIDI.PLAY 的作者說，適合視譜慢、喜歡的歌又找不到教學的人：上傳歌曲、轉成 MIDI、選樂器，用落下的音符練 |
| E7 | competitor | [Klangio 價目頁](https://klang.io/pricing/) | 2027-01-01 | 錄音轉譜。每月 19.99 美元或每年 99.99 美元，單首 4.99 美元 |
| E8 | competitor | [Songscription 價目頁](https://www.songscription.ai/pricing) | 2027-01-01 | 免費版每首只給前 30 秒，下載 MIDI、PDF 要付費方案 |
| E9 | competitor | [Synthesia](https://synthesiagame.com/) | 2027-01-01 | 落下的琴鍵練琴軟體，解鎖 39 美元（查的時候特價 29）；可以放慢、分手練；內建 150 首，想練別的要買或自己找 MIDI 檔 |
| E10 | competitor | [Basic Pitch](https://basicpitch.spotify.com/about) | 2027-01-01 | Spotify 的免費網頁版錄音轉 MIDI，建議一次只放一種樂器 |
| E11 | issue | [basic-pitch #169：Possible Memory leak on the website](https://github.com/spotify/basic-pitch/issues/169) | 2025-06-11 | 在網站上播放結果幾秒後就越來越慢；轉得出來，但不好在網頁上練 |
| E12 | competitor | [MIDI.PLAY](https://midi.falsaclub.com/)（[隱私說明](https://midi.falsaclub.com/privacy)） | 2027-01-01 | **直接競品**，就是 E6 那個工具。免費、免帳號，MP3 變落下的音符，能選樂器、重複、等你按對、打分數、改音符。隱私說明（2026-10-29 更新）寫明錄音會上傳到轉譜服務 |

E12 是內容審查時指出漏列才補的。E1、E4、E5、E6 都是 Hacker News 的留言；E6 是 MIDI.PLAY 作者介紹自己的產品，跟 E12 同一個來源，不算獨立的使用者需求。留言，日期取自 HN 的 API。用搜尋引擎找過 Reddit，沒有找到可以直接引用的討論串，所以沒有列。

## 需求

1. **想照錄音學一首曲子，但聽不出是哪些音、譜也看得慢**（E4、E5、E6）。卡在：找得到錄音，找不到教學或譜。
2. **只有一種樂器時，不要幫我拆成好幾軌**（E1、E2）。卡在：純鋼琴會多出吉他和鼓。
3. **放慢、分手、重複練**（E6、E9）。卡在：Synthesia 要先有 MIDI；MIDI.PLAY（E12）做得到，但錄音要上傳。
4. **不想為了一小段付月費**（E7、E8）。

## 三個構想（分數 1–5：需求／做得出來／想玩）

| 構想 | 給誰用來做什麼 | 依據 | 分數 |
|---|---|---|---|
| **慢慢彈（選這個）** | 想照錄音學琴的人：丟一段錄音，看琴鍵落下來，放慢跟著彈 | E1、E5、E6、E8、E9、E11、E12 | 5／4／5 |
| 一軌就好 | 做音樂的人：把單一樂器的錄音變成乾淨的一軌 MIDI | E1、E2、E10 | 4／5／2 |
| 哼歌變伴奏 | 會哼不會寫譜的人：哼一段，自動配上和弦 | E4、E10 | 2／3／4 |

為什麼選「慢慢彈」：需求最多人講。MIDI.PLAY 已經免費做到「錄音變落下的音符」，功能也比較完整；原型跟它不同的地方是全部在瀏覽器裡算，錄音不離開電腦，代價是比較慢、只適合一種樂器。原型只搬「聽出音」那一步，所有音放在一起，不猜樂器，所以也不會有 E1 說的多出幾軌。

## 原型不做

五線譜、分辨不同樂器、鼓、對齊拍子、真的分左右手（只用音高切一刀）、帳號與存檔。
