"""門檻改變時，三個範例的音數差多少（主機 .venv 的 Chromium，跑本集的 app/engine.js）→ out/threshold.json"""
import functools, http.server, json, threading
from pathlib import Path
from playwright.sync_api import sync_playwright
P = Path(__file__).resolve().parents[1]
class H(http.server.SimpleHTTPRequestHandler):
    def log_message(self, *a): pass
srv = http.server.ThreadingHTTPServer(("127.0.0.1", 0), functools.partial(H, directory=str(P.parent))); threading.Thread(target=srv.serve_forever, daemon=True).start(); out = {}
with sync_playwright() as p:
    b = p.chromium.launch(); g = b.new_page(); g.goto(f"http://127.0.0.1:{srv.server_port}/{P.name}/"); g.evaluate("() => window.__qaReady")
    for e, f in (("rag", "entertainer"), ("satie", "satie-piano"), ("guitar", "satie-guitar")):
        g.click(f"[data-eg={e}]"); g.wait_for_function("e => document.querySelector(`[data-eg=${e}]`).ariaPressed === 'true' && /已經算好/.test(document.querySelector('#sp-say').textContent)", arg=e)
        out[f] = g.evaluate("Object.fromEntries([.1, .25, .5, .7].map(t => [t, Engine.decode(__sp.S.maps, t).length]))"); print(f, out[f])
    b.close()
(P / "lab/out/threshold.json").write_text(json.dumps(out, indent=1))
