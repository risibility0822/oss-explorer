"""文章裡的圖：用原型自己的攝影棚拍。用法：python3 shots.py（先在 repo 根目錄開 http.server 8899）"""
import base64, io
from PIL import Image
from playwright.sync_api import sync_playwright
JS = """async ([id, bad, wrong]) => { const x = (await (await fetch('data/catalog.json')).json()).find(e => e.id === id), s = await __mc.studio.shoot(x, x.x.find(m => m[0] === bad)); const b = wrong ? s.wrong : s.right; return [s.gap, await new Promise(o => { const f = new FileReader(); f.onload = () => o(f.result.split(',')[1]); f.readAsDataURL(b) })] }"""
with sync_playwright() as p:
    b = p.chromium.launch(args=["--use-angle=swiftshader", "--enable-unsafe-swiftshader"]); pg = b.new_page(); pg.goto("http://localhost:8899/ep-028-talktofit/"); pg.evaluate("() => window.__qaReady")
    for w in (True, False):
        gap, d = pg.evaluate(JS, ["barbell-bench-press", "hips", w]); im = Image.open(io.BytesIO(base64.b64decode(d))).crop((0, 250, 460, 560)); im.save(f"../bench-{'wrong' if w else 'right'}.jpg", quality=90); print(gap)
    b.close()
