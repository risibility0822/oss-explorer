"""sfx-kit 的 sounds.json → 原型用的精簡 sounds.json（加中文名稱與波形），並自己量一次每個音的最大聲位置。
用法：python3 -I build_sounds.py <sfx-kit 資料夾> <輸出 sounds.json> <輸出量測 json>"""
import json, re, struct, subprocess, sys
from pathlib import Path
import numpy as np
kit, out, meas = map(Path, sys.argv[1:4])
CAT = dict(zip("whooshes swishes-and-zips swipes reverse-whooshes risers-and-fallers bounce-spin-zoom impacts cinematic-hits booms-and-bass pops appear-and-vanish shape-changes interface keyboard writing-and-drawing phone mechanical foley everyday-props notifications tones shimmers logo-stings celebration time money digital data".split(),
 "呼嘯（移動、轉場）|咻與拉鍊（快速帶過）|手指滑動|倒吸呼嘯（切換前）|上升與下降|彈跳、旋轉、縮放|撞擊落地|電影感重擊|低音轟隆|啵（出現、消失）|現身與消散|形狀變化|按鈕與開關|鍵盤打字|書寫畫圖|手機|機械鎖扣|紙張布料等材質|生活物件|通知、成功、錯誤|單音（清單逐項）|閃亮|標誌片頭片尾|慶祝|時間|金錢|數位與故障|數據圖表".split("|")))
W = {k: v for k, v in (l.split("=") for l in """Whoosh=呼嘯
Swish=咻
Zip in=拉入
Zip out=拉出
Swipe=滑動
Reverse whoosh=倒吸呼嘯
Faller=下降音
Riser=上升音
Ball bouncing=球彈跳
Spin=旋轉
Spring boing=彈簧
Zoom in=放大
Zoom out=縮小
Impact=撞擊
Cinematic drum hit=電影大鼓
Cinematic metal hit=電影金屬
Cinematic slam=電影重擊
Cinematic thunderclap=電影雷聲
808-style bass=808 低音
Rumble=隆隆聲
Sub drop=超低音下墜
Boom drop=轟然下墜
Boom hit=轟擊
Bubble pop=泡泡啵
Pop in=啵（出現）
Pop out=啵（消失）
Burst=爆開
Dissolve=溶解
Flip=翻面
Materialise=漸漸現身
Poof=噗地消失
Deflate=消氣
Empty=倒空
Fill=填滿
Grow=變大
Inflate=充氣
Morph=變形
Shrink=縮小變形
Stretch=拉長
Button click=按鈕
Hand clap=拍手
Spring clip=夾子
Hover tick=滑過
Push latch=按壓扣
Mouse click=滑鼠點擊
Rocker switch=翹板開關
Finger snap=彈指
Tap=輕點
Toggle switch=切換開關
Toggle off=開關關閉
Toggle on=開關打開
Letter key=字母鍵
Return key=Enter 鍵
Space bar=空白鍵
Typing=打字
Chalk drawing=粉筆畫圖
Chalk tick=粉筆打勾
Chalk writing=粉筆寫字
Eraser=橡皮擦
Highlighter=螢光筆
Whiteboard marker drawing=白板筆畫圖
Whiteboard marker tick=白板筆打勾
Whiteboard marker writing=白板筆寫字
Pen drawing=原子筆畫圖
Pen tick=原子筆打勾
Pen writing=原子筆寫字
Pencil drawing=鉛筆畫圖
Pencil tick=鉛筆打勾
Pencil writing=鉛筆寫字
Scribble=塗鴉
Whiteboard wipe=擦白板
Keypad tones=撥號按鍵
Classic phone ring=老式電話鈴
Ringtone=手機鈴聲
Phone vibrating in the hand=手機震動（手上）
Phone vibrating on a table=手機震動（桌上）
Latch=門閂
Lock=上鎖
Ratchet=棘輪
Shutter=快門
Slider=滑軌
Switch=開關
Card slide=卡片滑動
Card touch=卡片輕碰
Fabric slide=布料滑動
Fabric touch=布料輕碰
Glass slide=玻璃滑動
Glass touch=玻璃輕碰
Paper slide=紙張滑動
Paper touch=紙張輕碰
Plastic slide=塑膠滑動
Plastic touch=塑膠輕碰
Wood slide=木頭滑動
Wood touch=木頭輕碰
Book closing=闔上書
Box opening=打開盒子
Doorbell=門鈴
Drips=滴水
Page turn=翻頁
Scissors=剪刀
Shop door bell=店門鈴
Splash=水花
Tape off the roll=撕膠帶
Zip=拉鍊
Alert=警示
Attention=提醒
Error=錯誤
Failure=失敗
Message arriving=收到訊息
Message sent=送出訊息
Success=成功
Ding=叮
Step 1 of 5=第 1 階
Step 2 of 5=第 2 階
Step 3 of 5=第 3 階
Step 4 of 5=第 4 階
Step 5 of 5=第 5 階
Shimmer=閃亮
Logo sting=標誌音
Applause=掌聲
Confetti burst=彩紙炸開
Firework=煙火
Party popper=拉炮
Alarm clock=鬧鐘
Clock ticking=時鐘滴答
Fast ticking=快速滴答
3-2-1 countdown=3-2-1 倒數
Stopwatch=碼錶
Timer done=計時結束
Card payment tap=感應付款
Coin drop=硬幣掉落
Coin spinning=硬幣旋轉
Coins stacking=疊硬幣
Coins pouring=倒硬幣
Counting notes=數鈔票
Cash register=收銀機
Blip=嗶
Security breach=資安警報
Data corrupting=資料損毀
Decrypted=解密成功
Access denied=拒絕存取
Glitch=故障
Hacker chatter=駭客終端機
Interference=干擾
Power down=關機
Power up=開機
Process=處理中
Radio tuning=調收音機
Scan=掃描
Scramble=打亂
Signal drop=訊號中斷
TV static=電視雜訊
Bar growing=長條長高
Chart reveal=圖表出現
Count-up=數字往上跑
Count-down=數字往下跑
Number landing=數字落定
Progress fill=進度填滿
Count tick=計數滴答
fast=快
medium=中
slow=慢
soft=輕
hard=重
firm=實
strong=強
long=長
short=短
1 s=1 秒
2 s=2 秒
4 s=4 秒
deep=深沉
heavy=厚重
light=輕巧
on a firm surface=實心表面
on a hard surface=硬表面
on a soft surface=軟表面
big=大
massive=巨大
large=大
small=小
quick=快
steady=穩定
clear=清楚
subtle=細微
deflate=洩氣
fall=下墜
knock=敲擊
low=低音
minor=小調
pluck=撥弦
thud=悶響
wobble=搖晃
bubble=泡泡
chime=鐘聲
ding-ding=叮叮
fanfare=號角
flourish=華麗
sparkle=晶亮
warm=溫暖
high=高
middle=中
bright=明亮
airy=空靈
bold=厚實
minimal=極簡
playful=俏皮
tech=科技
a crowd=一群人
a few people=幾個人""".splitlines())}
def zh(n):
    p = []
    for x in re.split(r", | and ", n):
        assert x in W, (n, x); p.append(W[x])
    return p[0] + ("（" + "、".join(p[1:]) + "）" if len(p) > 1 else "")
d = json.loads((kit / "sounds.json").read_text()); rows, M = [], []
for s in d["sounds"]:
    raw = subprocess.run(["ffmpeg", "-v", "error", "-i", str(kit / s["file"]), "-ac", "1", "-f", "f32le", "-"], capture_output=True, check=True).stdout
    x = np.abs(np.frombuffer(raw, "<f4")); n = 28
    env = [float(c.max()) for c in np.array_split(x, n)]; top = max(env)
    # 自己量：5 毫秒視窗能量最大的位置（跟作者標的 timing.peak 比）
    w = 240; e = np.convolve(x * x, np.ones(w) / w, "same"); pk = float(e.argmax()) / 48000
    r = lambda v: round(v, 3)
    rows.append({"id": s["id"], "cat": s["category"], "zh": zh(s["name"]), "at": s["sync"]["at"], "meets": s["sync"]["meets"], "dur": s["duration"], "vo": s["under_voiceover_db"], "w": [round(v / top * 9) for v in env]})
    M.append({"id": s["id"], "cat": s["category"], "meets": s["sync"]["meets"], "sync": s["sync"]["at"], "authorPeak": s["timing"]["peak"], "myPeak": r(pk), "body_end": s["timing"]["body_end"], "dur": s["duration"]})
out.write_text(json.dumps({"kit": "wyzowl/sfx-kit 1.0.0（CC0）", "cats": CAT, "sounds": rows}, ensure_ascii=False, separators=(",", ":")))
at = np.array([m["sync"] for m in M]); dif = np.array([abs(m["myPeak"] - m["authorPeak"]) for m in M])
mine = [m for m in M if m["meets"] in ("move-peak",) or m["cat"] in ("impacts", "pops", "reverse-whooshes")]
S = {"n": len(M), "late_over_1_frame_33ms": int((at > 1 / 30).sum()), "late_over_100ms": int((at > .1).sum()), "late_over_500ms": int((at > .5).sum()), "max": float(at.max()),
     "myPeak_vs_authorPeak": {"median_ms": round(float(np.median(dif)) * 1000, 1), "within_10ms": int((dif <= .01).sum()), "within_33ms": int((dif <= 1 / 30).sum())},
     "sync_vs_myPeak_for_peak_anchored": {"n": len(mine), "within_10ms": sum(abs(m["sync"] - m["myPeak"]) <= .01 for m in mine), "within_33ms": sum(abs(m["sync"] - m["myPeak"]) <= 1/30 for m in mine)},
     "median_by_category_ms": {c: round(float(np.median([m["sync"] for m in M if m["cat"] == c])) * 1000) for c in CAT}}
meas.write_text(json.dumps({"summary": S, "sounds": M}, ensure_ascii=False, indent=0)); print(json.dumps(S, ensure_ascii=False, indent=1))
