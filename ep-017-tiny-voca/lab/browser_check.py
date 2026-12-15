"""在真的 Chromium 裡操作原型：載入範例 → 產生配音 → 下載 ZIP，
把 ZIP 裡每個 WAV 跟 Node 版（lines.mjs，同一份範例、同樣角色設定與念法替換）逐位元組比對；跑三次取計算時間中位數。
用法：python3 browser_check.py <repo 根目錄> <Node 版 WAV 資料夾> <輸出 json>"""
import hashlib, http.server, io, json, statistics, sys, threading, zipfile, functools
from pathlib import Path
from playwright.sync_api import sync_playwright

root, ref_dir, dst = Path(sys.argv[1]), Path(sys.argv[2]), Path(sys.argv[3])
H = functools.partial(http.server.SimpleHTTPRequestHandler, directory=str(root))
http.server.SimpleHTTPRequestHandler.log_message = lambda *a: None
srv = http.server.ThreadingHTTPServer(("127.0.0.1", 0), H)
threading.Thread(target=srv.serve_forever, daemon=True).start()
url = f"http://127.0.0.1:{srv.server_port}/ep-017-tiny-voca/"
runs = []
with sync_playwright() as p:
    b = p.chromium.launch()
    for n in range(3):
        page = b.new_page()
        page.goto(url)
        page.evaluate("window.__qaReady")
        page.click("#btnSample")
        page.wait_for_function("document.querySelectorAll('#cast li').length===3")
        page.click("#btnGo")
        page.wait_for_function("window.__voLast && !document.querySelector('#btnZip').disabled", timeout=120000)
        last = page.evaluate("window.__voLast")
        with page.expect_download() as d:
            page.click("#btnZip")
        z = zipfile.ZipFile(io.BytesIO(Path(d.value.path()).read_bytes()))
        same = {}
        for name in z.namelist():
            if name.endswith(".wav"):
                a = z.read(name); ref = (ref_dir / name).read_bytes()
                same[name] = hashlib.sha256(a).hexdigest() == hashlib.sha256(ref).hexdigest()
        runs.append({"run": n + 1, "audioSeconds": last["sec"], "computeMs": last["ms"], "wallMs": last["wall"] * 1000,
                     "rows": last["rows"], "zipFiles": z.namelist(), "identicalToNode": same,
                     "csvHead": z.read("lines.csv").decode("utf-8-sig").splitlines()[:3]})
        print(f"run {n+1}: {last['sec']:.2f}s audio, compute {last['ms']/1000:.2f}s, wall {last['wall']:.2f}s, identical {sum(same.values())}/{len(same)}")
        page.close()
    ver = b.version
    b.close()
srv.shutdown()
med = statistics.median(r["computeMs"] for r in runs)
per = [{"id": r["id"], "seconds": r["seconds"], "ms": statistics.median(x["rows"][i]["ms"] for x in runs)} for i, r in enumerate(runs[0]["rows"])]
out = {"chromium": ver, "medianComputeMs": med, "audioSeconds": runs[0]["audioSeconds"], "realtimeFactor": runs[0]["audioSeconds"] / (med / 1000),
       "allIdentical": all(all(r["identicalToNode"].values()) for r in runs), "rows": per, "runs": runs}
dst.write_text(json.dumps(out, ensure_ascii=False, indent=1))
print(json.dumps({k: out[k] for k in ("chromium", "medianComputeMs", "audioSeconds", "realtimeFactor", "allIdentical")}))
