#!/usr/bin/env python3
"""寫 ../meta.json（保留 oss.py palette 寫入的 palette）。"""
import json
from pathlib import Path
P = Path(__file__).resolve().parents[1] / "meta.json"; m = json.loads(P.read_text())
HN = "https://news.ycombinator.com/item?id="
E = [("E1", "forum", HN + "50579487", "2026-11-20", "HN：能不能強制單一樂器？", "上傳純鋼琴錄音，結果被拆成鋼琴、吉他、鼓三軌，想要全部放在一起；作者回覆目前只能事後自己改"),
 ("E2", "issue", "https://github.com/kobimusic/dettato/issues/9", "2026-12-27", "Let the caller say which instruments are in the recording", "另一個人直接送程式碼，想讓使用者先說錄音裡有哪些樂器。已關閉"),
 ("E3", "issue", "https://github.com/kobimusic/dettato/issues/6", "2026-11-25", "Midi results ARE quantized", "有人放大比對兩個音的先後，覺得細微的時間差不見了；作者看不出來。仍開著"),
 ("E4", "forum", HN + "50579207", "2026-11-20", "HN：不太會彈鍵盤的吉他手", "想用它幫忙聽寫弦樂編曲"),
 ("E5", "forum", HN + "50580460", "2026-11-20", "HN：鋼琴獨奏聽寫", "丟一段鋼琴獨奏，對自己這種演奏者來說聽寫快很多"),
 ("E6", "forum", HN + "50064618", "2026-10-12", "HN：上傳歌曲就能開始練的網頁（MIDI.PLAY）", "作者說適合視譜慢、喜歡的歌又找不到教學的人：上傳歌曲、轉成 MIDI、選樂器，用落下的音符練"),
 ("E7", "competitor", "https://klang.io/pricing/", "2027-01-01", "Klangio 價目頁", "錄音轉譜，每月 19.99 美元，單首 4.99 美元"),
 ("E8", "competitor", "https://www.songscription.ai/pricing", "2027-01-01", "Songscription 價目頁", "免費版每首只給前 30 秒，下載 MIDI 要付費方案"),
 ("E9", "competitor", "https://synthesiagame.com/", "2027-01-01", "Synthesia", "落下琴鍵的練琴軟體，解鎖 39 美元（查的時候特價 29）；想練內建以外的曲子要買或自己找 MIDI"),
 ("E10", "competitor", "https://basicpitch.spotify.com/about", "2027-01-01", "Spotify Basic Pitch", "免費的網頁版錄音轉 MIDI，建議一次只放一種樂器"),
 ("E11", "issue", "https://github.com/spotify/basic-pitch/issues/169", "2025-06-11", "Possible Memory leak on the website", "在網站上播放結果幾秒後就越來越慢，不好直接在網頁上練"),
 ("E12", "competitor", "https://midi.falsaclub.com/privacy", "2027-01-01", "MIDI.PLAY（直接競品）", "免費、免帳號，把 MP3 變成落下的音符，功能比原型多；隱私說明寫明錄音會上傳到轉譜服務")]
m.update(title="丟一段錄音，看琴鍵一個個落下來（Dettato）", oneliner="Dettato 聽得出錄音裡是哪些音。我們把它搬進瀏覽器，變成會落下的琴鍵：放慢、重複、只練一隻手，再把 MIDI 帶走。",
 domain="多媒體", format="單品", tier="新星", lens="好玩",
 resources=[dict(name="kobimusic/dettato", url="https://github.com/kobimusic/dettato", license="Apache-2.0", stars="636（2027-01-01）", lang="Python", role="main", title="Dettato", what="把錄音變成音符（MIDI）的小型 AI", commercial="可免費商用，訓練資料有但書")],
 demo="慢慢彈：丟一段錄音或用麥克風錄，瀏覽器裡聽出每個音，變成落下的琴鍵；能放慢到 30%、重複 4 秒、分左右手、刪掉錯的音、下載 MIDI。",
 highlights=json.loads((Path(__file__).parent / "highlights.json").read_text()),
 tags=["音樂", "鋼琴", "MIDI", "聽寫", "ONNX", "瀏覽器 AI"],
 ideas=[dict(title="老師的示範帶", pitch="鋼琴老師錄一次示範，學生打開連結就能放慢、分手跟著練，不用抄譜也不用買軟體。", effort="一個月", value="賣給音樂教室，按老師人數收月費"),
        dict(title="離線聽寫的 Mac 小工具", pitch="把錄音拖到選單列圖示，等一下就拿到 MIDI，再拖進編曲軟體，錄音不離開電腦。", effort="一個月", value="一次買斷；Klangio、Songscription 都按月收費"),
        dict(title="練琴對照表", pitch="錄下自己彈的，跟示範錄音的音符疊在一起，標出漏掉和彈錯的地方。", effort="長期", value="練琴 app 的進階功能，訂閱制")],
 sources=["https://github.com/kobimusic/dettato", "https://api.github.com/repos/kobimusic/dettato", "https://huggingface.co/kobimusic/dettato", "https://huggingface.co/kobimusic/dettato-grouper", "https://kobi.music/research/dettato", HN + "50526023"] + [e[2] for e in E] + ["https://github.com/spotify/basic-pitch", "https://www.mutopiaproject.org/", "https://commons.wikimedia.org/wiki/File:Scott_Joplin_-_The_Entertainer_(1902).ogg", "https://slidehelper.com"],
 poolAdd=[dict(name="ArchLang", url="https://github.com/ChanMeng666/archlang", domain="生產力・知識管理・桌面 App", why="打字畫平面圖（MIT，HN 274 分）；等下一個大版本再當主角"),
          dict(name="supergif", url="https://github.com/jordanful/supergif", domain="多媒體", why="12/18 建立的 Rust GIF 壓縮器（MIT），自稱比 gifski 小 26%"),
          dict(name="copista", url="https://huggingface.co/kobimusic/copista-28m", domain="AI 模型與推論", why="同一位作者的樂譜辨識模型（Apache-2.0，10 月發布），可跟本集接成「拍譜→落下的琴鍵」")],
 wish=None, nextHint="第 030 集：熱門話題日，從新年第一週冒出來的新專案裡挑一個",
 novelty=dict(kind="new-project", date="2026-11-16", evidence="https://api.github.com/repos/kobimusic/dettato", why="11 月 16 日公開，作者自測：大小約對手的 1/60，分數還更高", version="2.0.1"),
 layout=dict(kind="product", why="最強的是丟錄音就看到琴鍵落下，所以鋼琴放最前面，文章只補原理和但書"),
 prototype=dict(name="慢慢彈", pitch="給想照錄音學琴的人：丟一段錄音，看琴鍵落下來，放慢跟著彈", who="找得到錄音、但找不到教學也看不快樂譜的自學者", job="把一段錄音變成能慢慢跟著彈的琴鍵",
  flow=["輸入：選檔案、用麥克風錄，或打開範例", "結果：琴鍵落下，可放慢、重複、分手、刪掉錯的音", "帶走：下載左右手各一軌的 MIDI"], output=["download"], notDone=["五線譜", "分辨不同樂器", "鼓", "對齊拍子", "真的分左右手", "帳號"],
  gaps=["速度：24 秒的錄音在筆電上要算 40 多秒", "真的分左右手，而不是用音高切一刀", "對齊拍子，才能印成樂譜"],
  why="需求最多人講。MIDI.PLAY 已經免費做到錄音變落下的音符，功能也更多，但錄音要上傳；原型的不同是全部在瀏覽器裡算，錄音不離開電腦。Synthesia 這類軟體則要先有 MIDI。",
  evidence=[dict(zip(("id", "type", "url", "date", "title", "signal"), e)) for e in E],
  candidates=[dict(name="慢慢彈", pitch="給想照錄音學琴的人：丟一段錄音，看琴鍵落下來，放慢跟著彈", evidence=["E1", "E5", "E6", "E8", "E9", "E11", "E12"], score=dict(need=5, feasible=4, wow=5), picked=True),
              dict(name="一軌就好", pitch="給做音樂的人：把單一樂器的錄音變成乾淨的一軌 MIDI", evidence=["E1", "E2", "E10"], score=dict(need=4, feasible=5, wow=2), picked=False),
              dict(name="哼歌變伴奏", pitch="給會哼不會寫譜的人：哼一段，自動配上和弦", evidence=["E4", "E10"], score=dict(need=2, feasible=3, wow=4), picked=False)]))
P.write_text(json.dumps(m, ensure_ascii=False, indent=1) + "\n"); print("ok")
