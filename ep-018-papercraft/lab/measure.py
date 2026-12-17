"""第 018 集量測：三個主題各蓋 3 次場景（計時、紙片數）、存一張完成畫面，
用原型頁面做 3 次 6 秒影片（計時、檔案大小），並把生日主題的紙聲音軌轉成波形資料。
用法：在 repo 根目錄開 `python3 -m http.server 8766`，再跑 `python3 ep-018-papercraft/lab/measure.py`。
輸出：lab/out/measure.json、theme-*.jpg、sample-birthday.mp4、audio-birthday.wav"""
import datetime
from zoneinfo import ZoneInfo
import asyncio, base64, io, json, statistics, subprocess, time, wave, struct, pathlib, sys
from playwright.async_api import async_playwright
BASE = sys.argv[1] if len(sys.argv) > 1 else "http://localhost:8766/ep-018-papercraft/"
OUT = pathlib.Path(__file__).parent / "out"; OUT.mkdir(exist_ok=True)
RUNS = 3
MSG = {"birthday": ("生日快樂", "小安"), "winter": ("聖誕快樂，明年見", "阿嬤"), "seaside": ("夏天見！", "")}

async def main():
    res = {"date": datetime.datetime.now(ZoneInfo("Asia/Taipei")).strftime("%Y-%m-%d"), "runs": RUNS, "machine": "2 核心、無 GPU、Chromium 軟體繪圖（SwiftShader）", "themes": {}}
    res["papercraftCommit"] = (pathlib.Path(__file__).parent / "build" / "PAPERCRAFT_COMMIT").read_text().strip()
    async with async_playwright() as p:
        b = await p.chromium.launch()
        for theme, (msg, to) in MSG.items():
            times, info = [], None
            for r in range(RUNS):
                pg = await b.new_page(viewport={"width": 720, "height": 720})
                errs = []; pg.on("pageerror", lambda e: errs.append(str(e)))
                q = f"stage.html?theme={theme}&msg={msg}&to={to}&size=720x720&capture"
                t0 = time.perf_counter()
                await pg.goto(BASE + q)
                await pg.wait_for_function("window.__papercraft && window.__papercraft.ready", timeout=180000)
                times.append(time.perf_counter() - t0)
                info = await pg.evaluate("({pieces: window.__card.pieces, buildMs: window.__papercraft.buildMs, hinges: window.__papercraft.pieces})")
                if r == 0:
                    url = await pg.evaluate("(()=>{const p=window.__papercraft;p.restart();p.step(5,30);return document.querySelector('canvas').toDataURL('image/jpeg',0.86)})()")
                    (OUT / f"theme-{theme}.jpg").write_bytes(base64.b64decode(url.split(",")[1]))
                assert not errs, errs
                await pg.close()
            res["themes"][theme] = {"pieces": info["pieces"], "hinges": info["hinges"], "harnessBuildMs": info["buildMs"],
                                    "buildSec": [round(t, 2) for t in times], "buildMedianSec": round(statistics.median(times), 2)}
            print(theme, res["themes"][theme])
        # 影片：用原型頁面本身（使用者按的同一個按鈕）
        vids = []
        for r in range(RUNS):
            pg = await b.new_page(viewport={"width": 1280, "height": 900}, accept_downloads=True)
            await pg.goto(BASE + "index.html")
            await pg.fill("#msg", "生日快樂"); await pg.fill("#to", "小安")
            await pg.click("#btnBuild")
            await pg.wait_for_function("!document.getElementById('btnVideo').disabled", timeout=180000)
            async with pg.expect_download(timeout=900000) as d:
                await pg.click("#btnVideo")
            dl = await d.value
            info = await pg.evaluate("window.__lastVideo")
            if r == 0:
                await dl.save_as(OUT / ("sample-birthday." + info["fmt"]))
                a = await pg.evaluate("(async()=>{const p=document.getElementById('stage').contentWindow.__papercraft;p.restart();p.step(6,30);return await p.renderAudio(6)})()")
                (OUT / "audio-birthday.wav").write_bytes(base64.b64decode(a["paperWavB64"]))
                res["audioRaw"] = {"flapCount": a["flapCount"], "sampleRate": a["sampleRate"], "duration": a["duration"]}
            vids.append(info); print("video", info)
            await pg.close()
        await b.close()
    res["video"] = {**vids[0], "secRuns": [v["sec"] for v in vids], "secMedian": statistics.median(v["sec"] for v in vids)}
    # 波形：每 1/40 秒取最大絕對值
    with wave.open(str(OUT / "audio-birthday.wav")) as w:
        sr, n, ch = w.getframerate(), w.getnframes(), w.getnchannels()
        data = struct.unpack("<%dh" % (n * ch), w.readframes(n))
    mono = data[::ch]; bins = 240; per = max(1, len(mono) // bins)
    env = [max(abs(x) for x in mono[i * per:(i + 1) * per]) / 32768 for i in range(bins)]
    peak = max(env) or 1
    # 紙聲事件時間：從 harness 的 flapEvents 重新讀一次
    res["audio"] = {"duration": round(len(mono) / sr, 2), "events": res["audioRaw"]["flapCount"],
                    "envelope": [round(v / peak, 3) for v in env],
                    "lastEventSec": round(max(i for i, v in enumerate(env) if v / peak > 0.05) * per / sr, 2)}
    (OUT / "measure.json").write_text(json.dumps(res, ensure_ascii=False, indent=1))
    print(json.dumps({k: v for k, v in res.items() if k != "audio"}, ensure_ascii=False))

asyncio.run(main())
