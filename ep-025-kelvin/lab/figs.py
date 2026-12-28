"""頁面上的圖：三個範例的外殼，直接截原型的 3D 畫面。用法：python3 lab/figs.py <網址>"""
import io, sys
from pathlib import Path
from PIL import Image
from playwright.sync_api import sync_playwright
H = Path(__file__).resolve().parent.parent; ims = []
with sync_playwright() as p:
    b = p.chromium.launch(); g = b.new_page(viewport={"width": 1280, "height": 1000}, device_scale_factor=2); g.goto(sys.argv[1]); g.evaluate("() => window.__qaReady")
    g.evaluate("() => { const c = document.getElementById('kc-cv'); c.parentElement.style.width = '500px'; c.style.height = '460px'; }"); g.wait_for_timeout(300)
    for k in ("usb-c-switch", "glove-controller", "esp32-c3"):
        g.click(f"[data-eg={k}]"); g.wait_for_timeout(100); g.wait_for_function("!KC.busy && KC.res", timeout=60000); g.click("#kc-home"); g.wait_for_timeout(200); ims.append(Image.open(io.BytesIO(g.locator("#kc-stage").screenshot())).convert("RGB"))
    b.close()
w, h = ims[0].size; W = Image.new("RGB", (w * 3, h))
for i, x in enumerate(ims): W.paste(x, (i * w, 0))
W = W.resize((1500, round(1500 * h / (w * 3))), Image.LANCZOS); W.save(H / "fig-cases.webp", quality=86); print(W.size)
