"""互動測試：oss.py qa／live 會呼叫 check(page)。用範例和自己做的錄音把「慢慢彈」走完一次。"""
import math, struct, tempfile, wave
from pathlib import Path

SONG = [(0.4, 60), (0.9, 64), (1.4, 67), (1.9, 72), (1.9, 48)]     # 自己做的錄音：C E G，最後高低兩個 C 一起

def make_wav(path):
    sr = 22050; x = [0.0] * int(sr * 3)
    for on, p in SONG:
        f = 440 * 2 ** ((p - 69) / 12); o = int(on * sr)
        for i in range(int(sr * .6)):
            if o + i < len(x): x[o + i] += .12 * math.exp(-4 * i / sr) * sum(math.sin(2 * math.pi * f * h * i / sr) / h for h in range(1, 7))
    with wave.open(str(path), "wb") as w: w.setnchannels(1); w.setsampwidth(2); w.setframerate(sr); w.writeframes(b"".join(struct.pack("<h", int(max(-1, min(1, v)) * 32000)) for v in x))

def midi_notes(b):
    """最小的 MIDI 解析：回傳每軌的（秒, 音高）"""
    assert b[:4] == b"MThd"; tpb = struct.unpack(">H", b[12:14])[0]; i = 14; out = []
    while i < len(b):
        assert b[i:i + 4] == b"MTrk"; end = i + 8 + struct.unpack(">I", b[i + 4:i + 8])[0]; i += 8; t = 0; ns = []
        while i < end:
            d = 0
            while True:
                c = b[i]; i += 1; d = d << 7 | c & 127
                if c < 128: break
            t += d; s = b[i]
            if s == 255: i += 3 + b[i + 2]
            elif s >> 4 == 12: i += 2
            else:
                if s >> 4 == 9 and b[i + 2]: ns.append((round(t / tpb / 2, 2), b[i + 1]))
                i += 3
        if ns: out.append(ns)
    return out

def check(page):
    log = []; page.evaluate("() => window.__qaReady"); n = lambda: page.evaluate("__sp.S.notes.length"); say = lambda: page.inner_text("#sp-say"); T = lambda: page.evaluate("__sp.au.currentTime")
    base = n(); assert 30 < base < 120 and "已經算好" in say(), say()
    # 播放、放慢、重複、拖時間
    page.click("#sp-play"); page.wait_for_function("() => __sp.au.currentTime > .4", timeout=8000); assert page.inner_text("#sp-play") == "暫停"
    page.click("[data-speed='0.5']"); assert page.evaluate("__sp.au.playbackRate") == .5; page.click("#sp-play"); assert page.evaluate("__sp.au.paused")
    page.locator("#sp-seek").evaluate("e => { e.value = 10; e.dispatchEvent(new Event('input', { bubbles: true })) }"); assert abs(T() - 10) < .1
    page.click("#sp-again"); assert page.evaluate("__sp.S.loop.map(Math.round)") == [6, 10]; page.click("#sp-play"); page.wait_for_function("() => __sp.au.currentTime < 7", timeout=8000); page.click("#sp-play"); page.click("#sp-again"); page.click("[data-speed='1']")
    # 只練一隻手、聽抓到的音、分界
    page.click("[data-hand=R]"); assert page.evaluate("__sp.S.hand") == "R"; page.click("[data-hand=both]"); page.click("[data-mode=syn]"); assert page.evaluate("__sp.S.mode") == "syn"; page.click("[data-mode=rec]")
    st = lambda i, v: page.locator(i).evaluate("(e, v) => { e.value = v; e.dispatchEvent(new Event('input', { bubbles: true })) }", v)
    st("#sp-split", 60); assert page.inner_text("#sp-splitv") == "C4" and "中央 C，" in page.inner_text("#sp-splith")
    # 畫面真的有琴鍵在落、鋼琴可以點
    page.locator("#sp-roll").scroll_into_view_if_needed(); b = page.locator("#sp-roll").bounding_box(); page.mouse.click(b["x"] + b["width"] / 2, b["y"] + b["height"] - 12); assert page.locator("#sp-key").text_content() != ""
    t0 = T(); page.mouse.move(b["x"] + 80, b["y"] + 60); page.mouse.down(); page.mouse.move(b["x"] + 80, b["y"] + 160, steps=4); page.mouse.up(); assert T() > t0 + .3, "拖琴鍵捲簾要能移動時間"
    spot = page.evaluate("() => __sp.hit()"); b = page.locator("#sp-roll").bounding_box(); page.mouse.click(b["x"] + spot[0], b["y"] + spot[1]); assert n() == base - 1 and "刪掉" in say(), (n(), say()); page.click("#sp-undo"); assert n() == base and page.is_disabled("#sp-undo")
    log.append(f"範例：{base} 個音；播放、50% 慢放、重複 4 秒、單手、拖時間、點琴鍵都有效；點錯的音會刪掉、可以復原")
    # 三個範例
    for e in ("rag", "guitar"):
        page.click(f"[data-eg={e}]"); page.wait_for_function("() => /已經算好/.test(document.querySelector('#sp-say').textContent) && __sp.S.notes.length"); assert n() == dict(rag=283, guitar=59)[e], n()
    # 壞檔案要說清楚
    d = Path(tempfile.mkdtemp()); (d / "bad.mp3").write_bytes(b"not audio" * 50); page.set_input_files("#sp-file", str(d / "bad.mp3")); page.wait_for_function("() => /讀不懂/.test(document.querySelector('#sp-say').textContent)")
    # 自己的錄音：現場真的算，算到下載
    make_wav(d / "我的練習.wav"); page.set_input_files("#sp-file", str(d / "我的練習.wav")); page.wait_for_selector("#sp-go", state="visible"); assert page.is_disabled("#sp-midi")
    page.click("#sp-go"); page.wait_for_function("() => /聽完了|停住了/.test(document.querySelector('#sp-say').textContent)", timeout=170000)
    got = page.evaluate("__sp.S.notes.map(q => [q.on, q.p])"); assert len(got) == 5 and all(any(p == q and abs(a - o) < .05 for a, q in got) for o, p in SONG), (say(), got)
    with page.expect_download() as dl: page.click("#sp-midi")
    tr = midi_notes(Path(dl.value.path()).read_bytes()); flat = sorted(x for t in tr for x in t); assert len(tr) == 2 and len(flat) == 5 and "我的練習" in dl.value.suggested_filename and all(any(p == q and abs(a - o) < .05 for a, q in flat) for o, p in SONG), (tr, dl.value.suggested_filename)
    log.append(f"自己的錄音：現場算出 5 個音全對（{say()}），下載的 MIDI 有兩軌、5 個音，時間誤差 50 毫秒內")
    page.click("[data-eg=satie]"); page.wait_for_function("() => /已經算好/.test(document.querySelector('#sp-say').textContent)"); return log
