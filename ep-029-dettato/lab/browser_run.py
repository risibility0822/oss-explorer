"""用真的 Chromium 跑本集的 app/engine.js（主機的 .venv，等於讀者的瀏覽器）。
  python browser_run.py examples        三個範例先算好 → data/*.maps.bin（gzip：格數、調音倍率、uint16 機率）
  python browser_run.py exam <資料夾>    考題 WAV → 同資料夾 *.browser.json，並記時間 → out/browser-time.json
"""
import base64, functools, glob, gzip, http.server, json, struct, sys, threading
from pathlib import Path
from playwright.sync_api import sync_playwright
P = Path(__file__).resolve().parents[1]; L = P / "lab"
class H(http.server.SimpleHTTPRequestHandler):
    def log_message(self, *a): pass
srv = http.server.ThreadingHTTPServer(("127.0.0.1", 0), functools.partial(H, directory=str(P.parent))); threading.Thread(target=srv.serve_forever, daemon=True).start()
JS = """async ([b64, keep]) => { const u = Uint8Array.from(atob(b64), c => c.charCodeAt(0)), c = new OfflineAudioContext(1, 1, 44100), b = await c.decodeAudioData(u.buffer), x = new Float32Array(b.length);
 for (let h = 0; h < b.numberOfChannels; h++) { const d = b.getChannelData(h); for (let i = 0; i < x.length; i++) x[i] += d[i] / b.numberOfChannels }
 await Engine.load(() => {}); const t = performance.now(), m = await Engine.listen(x, b.sampleRate), s = (performance.now() - t) / 1000, n = Engine.decode(m).map(q => [q.on, q.off, q.p]);
 let maps = null; if (keep) { const q = new Uint8Array(new Uint16Array(m.data, 0).map((_, i) => Math.round(m.data[i] * 65535)).buffer); let z = ''; for (let i = 0; i < q.length; i += 32768) z += String.fromCharCode(...q.subarray(i, i + 32768)); maps = btoa(z) }
 return { s, n, T: m.T, r: m.r, cents: m.cents, maps, sec: x.length / b.sampleRate, w: Engine.workers } }"""
mode = sys.argv[1]
files = [P / f"data/{k}.mp3" for k in ("entertainer", "satie-piano", "satie-guitar")] if mode == "examples" else [Path(f) for f in sorted(glob.glob(sys.argv[2] + "/*.wav"))]
with sync_playwright() as p:
    b = p.chromium.launch(); g = b.new_page(); g.route("**/blank.html", lambda r: r.fulfill(body='<script src="app/engine.js"></script>', content_type="text/html")); g.goto(f"http://127.0.0.1:{srv.server_port}/{P.name}/blank.html"); times = []
    for f in files:
        o = g.evaluate(JS, [base64.b64encode(f.read_bytes()).decode(), mode == "examples"]); times.append(dict(file=f.name, audio=round(o["sec"], 1), seconds=round(o["s"], 1), workers=o["w"], notes=len(o["n"]), cents=round(o["cents"], 1))); print(times[-1], flush=True)
        if mode == "examples": (P / f"data/{f.stem}.maps.bin").write_bytes(gzip.compress(struct.pack("<If", o["T"], o["r"]) + base64.b64decode(o["maps"]), 9, mtime=0))
        if mode == "examples": (L / "out/browser").mkdir(exist_ok=True); (L / f"out/browser/{f.stem}.examples.json").write_text(json.dumps(o["n"]))
        else: f.with_suffix(".browser.json").write_text(json.dumps(o["n"]))
    (L / f"out/browser-{mode}.json").write_text(json.dumps(times, indent=1)); b.close()
