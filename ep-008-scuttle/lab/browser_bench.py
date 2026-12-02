"""在真的 Chromium 裡量 scuttle WebAssembly 的速度（封／拆各 30 次中位數，跑 3 輪）。
用法：python3 -m http.server -d ep-008-scuttle 8765 & ; python3 ep-008-scuttle/lab/browser_bench.py"""
import json, pathlib, platform
from playwright.sync_api import sync_playwright

out = {"rounds": []}
with sync_playwright() as p:
    b = p.chromium.launch()
    pg = b.new_page()
    pg.goto("http://127.0.0.1:8765/index.html")
    pg.evaluate("window.__qaReady")
    for _ in range(3):
        out["rounds"].append(pg.evaluate("(()=>{const k=window.__demo.keys;return scuttle.bench(k.pub,k.seed,30)})()"))
    out["browser"] = b.version
    b.close()
out["machine"] = platform.platform()
s = sorted(r["seal"] for r in out["rounds"]); o = sorted(r["open"] for r in out["rounds"])
out["median_seal_ms"], out["median_open_ms"] = s[1], o[1]
pathlib.Path(__file__).with_name("browser_bench.json").write_text(json.dumps(out, indent=2, ensure_ascii=False))
print(json.dumps(out, indent=2, ensure_ascii=False))
