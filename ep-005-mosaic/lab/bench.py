"""在真的 Chromium 裡量 Demo：載入時間、拖曳時每次重算花多久（小抄開／關）。
用法（repo 根目錄）：python3 ep-005-mosaic/lab/bench.py > ep-005-mosaic/lab/bench.json
它會自己起一個本機伺服器提供 repo 檔案，再用 Playwright 打開本集頁面。
每種設定開 3 次全新的分頁，每次在「起飛時刻」圖上從 15 點往右拖 30 步（每步停 150 毫秒），
記錄「篩選改變 → 所有查詢都回來、畫面追上」的毫秒數（頁面上的 __demo.timings；查詢還沒全部回來時手指又動了，會併成同一筆）。
摘要把每次的第 1 筆當暖身（小抄開著時，這段時間在建立小抄），之後的才算穩定拖曳。
"""
import asyncio, json, os, statistics, sys, threading, functools, platform
from http.server import ThreadingHTTPServer, SimpleHTTPRequestHandler
from playwright.async_api import async_playwright

ROOT = os.path.abspath(os.path.join(os.path.dirname(__file__), "..", ".."))
class Quiet(SimpleHTTPRequestHandler):
    def log_message(self, *a):
        pass
Handler = functools.partial(Quiet, directory=ROOT)
srv = ThreadingHTTPServer(("127.0.0.1", 0), Handler)
threading.Thread(target=srv.serve_forever, daemon=True).start()
BASE = f"http://127.0.0.1:{srv.server_address[1]}/ep-005-mosaic/"

async def one(browser, preagg):
    pg = await browser.new_page(viewport={"width": 1280, "height": 900})
    errs = []
    pg.on("pageerror", lambda e: errs.append(str(e)))
    await pg.goto(BASE + ("" if preagg else "?preagg=0"))
    await pg.wait_for_function("window.__demo.ready||window.__demo.error", timeout=180000)
    await pg.wait_for_function("document.querySelectorAll('#demoPlots svg').length >= 3", timeout=60000)
    await pg.wait_for_timeout(500)
    T = await pg.evaluate("__demo.T")
    svg = pg.locator('#demoPlots [data-field="time"] .plot')
    await svg.scroll_into_view_if_needed()
    bb = await svg.bounding_box()
    x0 = bb["x"] + 40 + (bb["width"] - 54) * 15 / 24
    y = bb["y"] + bb["height"] * 0.45
    await pg.mouse.move(x0, y); await pg.mouse.down()
    for k in range(1, 31):
        await pg.mouse.move(x0 + k * 6, y)
        await pg.wait_for_timeout(150)
    await pg.mouse.up(); await pg.wait_for_timeout(1500)
    t = await pg.evaluate("__demo.timings")
    stats = await pg.evaluate("__demo.stats")
    await pg.close()
    return {"load_ms": {"engine": round(T["engine"] - T["start"]), "download": round(T["download"] - T["engine"]),
                        "table": round(T["table"] - T["download"]), "total": round(T["table"] - T["start"])},
            "timings_ms": [round(x, 1) for x in t], "final_stats": stats, "errors": errs}

async def main():
    out = {"date": "2026-11-30", "machine": f"{platform.machine()} {os.cpu_count()} CPU", "runs": {}}
    async with async_playwright() as p:
        b = await p.chromium.launch()
        out["chromium"] = b.version
        for preagg in (True, False):
            key = "preagg_on" if preagg else "preagg_off"
            out["runs"][key] = [await one(b, preagg) for _ in range(3)]
        await b.close()
    summ = {}
    for key, runs in out["runs"].items():
        # 第 1 筆算「暖身」（小抄開著時，這段在建立小抄）；之後才是穩定拖曳
        warm = [r["timings_ms"][0] for r in runs if r["timings_ms"]]
        rest = [x for r in runs for x in r["timings_ms"][1:]]
        summ[key] = {"first_update_ms_median": statistics.median(warm),
                     "later_updates_ms_median": statistics.median(rest),
                     "later_updates_ms_p90": sorted(rest)[int(len(rest) * 0.9) - 1],
                     "updates_measured": len(rest),
                     "load_total_ms_median": statistics.median(r["load_ms"]["total"] for r in runs)}
    out["summary"] = summ
    print(json.dumps(out, ensure_ascii=False, indent=1))

asyncio.run(main())
