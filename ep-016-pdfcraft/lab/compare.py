"""Run both detectors on every sample and record raw output.
pdfcraft: the native build of our wrapper (same Rust code the page compiles to WASM).
x-ray: Free Law Project's detector (PyMuPDF). Ground truth: is the secret still extractable?"""
import json, subprocess, sys, os, time, asyncio, inspect as _insp
import fitz, xray
S = sys.argv[1]; RC = sys.argv[2]
cases = json.load(open(os.path.join(S, "cases.json")))
rows = []
for c in cases:
    p = os.path.join(S, c["file"])
    txt = "".join(pg.get_text() for pg in fitz.open(p))
    extractable = ("0912-345-678" in txt) or ("A123456789" in txt)
    t = time.perf_counter(); pc = json.loads(subprocess.run([RC, "audit", p], capture_output=True, text=True).stdout); tp = time.perf_counter() - t
    try:
        xr = xray.inspect(p)
        if _insp.iscoroutine(xr): xr = asyncio.run(xr)
        xerr = None
    except Exception as e: xr = {}; xerr = repr(e)
    rows.append({**c, "secret_extractable": extractable,
                 "pdfcraft": {"flag": bool(pc.get("findings")), "kinds": [f["kind"] for f in pc.get("findings", [])],
                              "text": [f["covered_text"] for f in pc.get("findings", [])], "ok": pc.get("ok"), "ms": round(tp*1000,1)},
                 "xray": {"flag": bool(xr), "text": [b.get("text") for v in xr.values() for b in v], "error": xerr}})
json.dump(rows, open("compare.json", "w"), ensure_ascii=False, indent=1)
for r in rows:
    print(f'{r["file"]:28} 預期={r["expect"]:5} 可抽出={r["secret_extractable"]!s:5} pdfcraft={r["pdfcraft"]["flag"]!s:5} {r["pdfcraft"]["kinds"]} {r["pdfcraft"]["text"]} | xray={r["xray"]["flag"]!s:5} {r["xray"]["text"]} {r["xray"]["error"] or ""}')
