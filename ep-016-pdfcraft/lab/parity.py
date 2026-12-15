"""Browser vs native: run the WebAssembly build inside real Chromium on every sample and compare
with the native build's raw output (native.json, made by `redcheck audit|fix`). Also times the
built-in example (3 runs, median). Run from the repo root: python3 ep-016-pdfcraft/lab/parity.py <native redcheck binary>"""
import json, subprocess, sys, os, threading, statistics, functools, http.server, socketserver
from playwright.sync_api import sync_playwright
HERE = os.path.dirname(os.path.abspath(__file__)); ROOT = os.path.dirname(os.path.dirname(HERE))
RC = sys.argv[1]
cases = json.load(open(os.path.join(HERE, "samples", "cases.json")))
native = {}
for c in cases:
    p = os.path.join(HERE, "samples", c["file"])
    a = json.loads(subprocess.run([RC, "audit", p], capture_output=True, text=True).stdout)
    f = json.loads(subprocess.run([RC, "fix", p, "/dev/null"], capture_output=True, text=True).stdout)
    native[c["file"]] = {"audit": a, "fix": {k: f.get(k) for k in ("ok", "glyphs_removed", "marks_added", "bytes")}}
json.dump(native, open(os.path.join(HERE, "native.json"), "w"), ensure_ascii=False, indent=1)
class Q(http.server.SimpleHTTPRequestHandler):
    def log_message(self, *a): pass
srv = socketserver.TCPServer(("127.0.0.1", 0), functools.partial(Q, directory=ROOT)); port = srv.server_address[1]
threading.Thread(target=srv.serve_forever, daemon=True).start()
with sync_playwright() as pw:
    b = pw.chromium.launch(); pg = b.new_page()
    pg.goto(f"http://127.0.0.1:{port}/ep-016-pdfcraft/"); pg.evaluate("window.__qaReady")
    res = pg.evaluate("""async (files) => { const out = {};
      for (const f of files) { const bytes = new Uint8Array(await (await fetch('lab/samples/' + f)).arrayBuffer());
        const a = JSON.parse(wasm_bindgen.audit(bytes, '')); let fx = null;
        const o = wasm_bindgen.fix(bytes, '', ''); const r = JSON.parse(wasm_bindgen.last_report());
        fx = {ok: r.ok, glyphs_removed: r.glyphs_removed ?? null, marks_added: r.marks_added ?? null, bytes: r.bytes ?? null};
        out[f] = {audit: a, fix: fx}; } return out; }""", [c["file"] for c in cases])
    times = pg.evaluate("""async () => { const bytes = new Uint8Array(await (await fetch('sample-agreement.pdf')).arrayBuffer());
      const A = [], F = []; for (let i = 0; i < 3; i++) { let t = performance.now(); wasm_bindgen.audit(bytes, ''); A.push(performance.now() - t);
        t = performance.now(); wasm_bindgen.fix(bytes, '', ''); F.push(performance.now() - t); } return {A, F, size: bytes.length}; }""")
    ver = b.version; b.close()
srv.shutdown()
rows = []
for c in cases:
    n, w = native[c["file"]], res[c["file"]]
    rows.append({"file": c["file"], "same_audit": n["audit"] == w["audit"], "same_fix": n["fix"] == w["fix"]})
same = sum(r["same_audit"] and r["same_fix"] for r in rows)
json.dump({"chromium": ver, "same": same, "total": len(rows), "rows": rows, "browser": res}, open(os.path.join(HERE, "parity.json"), "w"), ensure_ascii=False, indent=1)
t = {"chromium": ver, "file": "sample-agreement.pdf", "bytes": times["size"], "audit_ms": times["A"], "fix_ms": times["F"],
     "audit_median_ms": statistics.median(times["A"]), "fix_median_ms": statistics.median(times["F"]), "note": "2 CPU cloud workspace, headless Chromium; fix includes re-audit of the output"}
json.dump(t, open(os.path.join(HERE, "browser_timing.json"), "w"), indent=1)
print(f"parity {same}/{len(rows)}", t["audit_median_ms"], t["fix_median_ms"], ver)
