"""在 Playwright 的 Chromium 打開本集頁面（本機 http 伺服器），用頁面上同一個 WebAssembly
解 3 種元素 × 7 種段數（高寬各 2 層），各 3 次取中位數，跟官方 Linux 版的尖端下垂對答案。
用法：python3 browser_bench.py > browser_bench.json（在本集資料夾的上一層找 index.html）"""
import json, os, statistics, subprocess, sys, time
from playwright.sync_api import sync_playwright

EP = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
HERE = os.path.dirname(os.path.abspath(__file__))
native = {(r["kind"], r["incompatible"], r["nx"]): r for r in json.load(open(os.path.join(HERE, "sweep_native.json")))["rows"] if r["nz"] == 2}
srv = subprocess.Popen([sys.executable, "-m", "http.server", "8765", "--bind", "127.0.0.1", "--directory", EP], stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL)
time.sleep(1)
out = {"rows": []}
try:
    with sync_playwright() as p:
        b = p.chromium.launch()
        pg = b.new_page()
        pg.goto("http://127.0.0.1:8765/index.html")
        pg.wait_for_function("window.__fc && window.__fc.last", timeout=120000)
        out["browser"] = b.version
        out["wasm_load_ms"] = pg.evaluate("window.__fcLoadMs")
        out["wasm_bytes"] = os.path.getsize(os.path.join(EP, "fcmini_bg.wasm"))
        for key, (kind, inc) in {"plain": ("hex8", False), "inc": ("hex8", True), "h20": ("hex20", False)}.items():
            for nx in (1, 2, 3, 5, 10, 20, 40):
                runs = [pg.evaluate(f"(()=>{{const r=window.__fc.solve('{key}',{nx});return {{ms:r.ms,tip:r.tip,dofs:r.dofs}}}})()") for _ in range(3)]
                n = native.get((kind, inc, nx))
                row = {"kind": kind, "incompatible": inc, "nx": nx, "dofs": runs[0]["dofs"], "tip": runs[0]["tip"],
                       "ms_median": statistics.median(r["ms"] for r in runs), "ratio": runs[0]["tip"] / pg.evaluate("window.__fc.REF")}
                if n:
                    row["native_tip"] = -n["tip_uz"]
                    row["rel_diff"] = abs(row["tip"] + n["tip_uz"]) / abs(n["tip_uz"])
                out["rows"].append(row)
                print(key, nx, round(row["ms_median"], 1), row.get("rel_diff"), file=sys.stderr)
        b.close()
finally:
    srv.terminate()
print(json.dumps(out, indent=1))
