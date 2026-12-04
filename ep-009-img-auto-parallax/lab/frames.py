"""第 009 集：用真的 img-auto-parallax 元件截圖（頁面圖 1 的「游標在左／在右」兩格，以及錯開幅度 15% 的邊緣）。
用法：在 repo 根目錄 python3 ep-009-img-auto-parallax/lab/frames.py
輸出：ep-009-img-auto-parallax/img/cat-left.webp、cat-right.webp、lab/out/strength-15.webp、lab/out/frames.json（鼻子與背景的位移量）"""
import functools, http.server, io, json, socketserver, threading
from pathlib import Path
from PIL import Image, ImageChops
from playwright.sync_api import sync_playwright

ROOT = Path(__file__).resolve().parents[2]; EP = ROOT / "ep-009-img-auto-parallax"
class Q(http.server.SimpleHTTPRequestHandler):
    def log_message(self, *a): pass
srv = socketserver.ThreadingTCPServer(("127.0.0.1", 0), functools.partial(Q, directory=str(ROOT)))
threading.Thread(target=srv.serve_forever, daemon=True).start()
URL = f"http://127.0.0.1:{srv.server_address[1]}/ep-009-img-auto-parallax/"

def shot(pg, x):
    pg.evaluate(f"document.getElementById('demoPic').setPointer({x},0)"); pg.wait_for_timeout(1200)
    return Image.open(io.BytesIO(pg.locator("#demoPic").screenshot())).convert("RGB")

def shift(a, b, box):
    """box 內 a→b 的水平位移（像素）：在 ±40px 內找差異最小的平移。"""
    ca = a.crop(box).convert("L"); best = (1e18, 0)
    for dx in range(-40, 41):
        cb = b.crop((box[0] + dx, box[1], box[2] + dx, box[3])).convert("L")
        d = sum(ImageChops.difference(ca, cb).getdata()); best = min(best, (d, dx))
    return best[1]

with sync_playwright() as p:
    b = p.chromium.launch(); pg = b.new_page(viewport={"width": 1100, "height": 900})
    pg.goto(URL); pg.evaluate("window.__qaReady"); pg.wait_for_function("window.__demo && window.__demo.state==='ready'", timeout=30000)
    pg.evaluate("document.getElementById('demoBadge').style.display='none'")
    pg.evaluate("document.getElementById('demoPic').setAttribute('strength','0.1')"); pg.evaluate("document.getElementById('demoPic').setAttribute('idle','none')")
    L, R = shot(pg, -1), shot(pg, 1)
    w, h = L.size
    nose = (int(w * .40), int(h * .55), int(w * .58), int(h * .80))    # 貓鼻子附近（深度圖最亮）
    back = (int(w * .02), int(h * .05), int(w * .14), int(h * .30))    # 左上背景（深度圖最暗）
    res = {"strength": 0.1, "size": [w, h], "noseShiftPx": shift(L, R, nose), "backShiftPx": shift(L, R, back)}
    for im, name in ((L, "cat-left"), (R, "cat-right")):
        im.thumbnail((640, 640)); im.save(EP / "img" / f"{name}.webp", quality=82)
    pg.evaluate("document.getElementById('demoPic').setAttribute('strength','0.15')")
    s15 = shot(pg, 1); s15.thumbnail((800, 800)); s15.save(EP / "lab" / "out" / "strength-15.webp", quality=85)
    (EP / "lab" / "out" / "frames.json").write_text(json.dumps(res, ensure_ascii=False, indent=1) + "\n")
    print(res); b.close()
srv.shutdown()
