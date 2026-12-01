"""登入本機 Rustrak 看板，截下 issue 列表（頁面用的真實截圖）。
用法：python3 shots.py <rustrak_url> <輸出檔.png>"""
import sys
from playwright.sync_api import sync_playwright
RT, OUT = sys.argv[1], sys.argv[2]
with sync_playwright() as p:
    b = p.chromium.launch()
    pg = b.new_page(viewport={"width": 1280, "height": 860}, device_scale_factor=1)
    pg.goto(RT + "/")
    pg.wait_for_selector("input[type=password]", timeout=15000)
    pg.fill("input[type=email], input[name=email]", "jack@example.com")
    pg.fill("input[type=password]", "lab-only-password")
    pg.keyboard.press("Enter")
    pg.wait_for_url("**/projects**", timeout=15000)
    pg.goto(RT + "/projects/1/issues")
    pg.wait_for_timeout(3000)
    pg.screenshot(path=OUT)
    print("url:", pg.url)
    b.close()
