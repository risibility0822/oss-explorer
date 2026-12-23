"""互動測試：1. 貓的範例 16 張都合規；2. 自己的圖（檔案上傳）；3. 打字；4. 拖曳、縮放、外形；5. 換色、換平台；6. ZIP 與單張下載（Pillow 讀回）；7. 壞檔、空字、全透明；8. 暫停。"""
import io, sys, tempfile, zipfile
from pathlib import Path
from PIL import Image, ImageDraw

LAB = Path(__file__).resolve().parent
sys.path.insert(0, str(LAB))
from verify_gif import verify

KEYS = ["burning", "disintegrate", "electrified", "charmed", "freeze", "rage", "confused", "resurrection", "stunned", "petrified", "sleep", "glitch", "poisoned", "soul", "halo", "warp"]


def idle(p):
    p.wait_for_function("window.EM && !EM.busy", timeout=90000)


def sig(p, k):
    return p.evaluate("k => { const b = EM.out[k].bytes; let h = 0; for (const x of b) h = (h * 31 + x) | 0; return b.length + ':' + h }", k)


def dl(p, sel):
    with p.expect_download(timeout=60000) as d:
        p.click(sel)
    f = Path(tempfile.mkdtemp()) / d.value.suggested_filename
    d.value.save_as(f)
    return f


def pack(p, target):
    f = dl(p, "#em-zip"); z = zipfile.ZipFile(f); assert z.testzip() is None and len(z.namelist()) == 16, z.namelist()
    return f.name, {n: verify(z.read(n), target) for n in z.namelist()}


def check(page):
    log = []
    page.evaluate("() => window.__qaReady"); idle(page)
    if page.evaluate("EM.paused"): page.click("#em-pause")
    page.click("#em-cat"); idle(page)
    name, r = pack(page, "slack")
    assert name == "cat-slack.zip" and set(r) == {f"cat-{k}.gif" for k in KEYS}, (name, r)
    log.append(f"貓：16 張都通過 Slack 規定，最大 {max(v['bytes'] for v in r.values())} 位元組、最多 {max(v['frames'] for v in r.values())} 格（Pillow 讀回）")
    # 自己的圖：紅藍各半的去背三角形，檔名有中文和空白
    im = Image.new("RGBA", (500, 300)); d = ImageDraw.Draw(im); d.polygon([(250, 10), (480, 290), (20, 290)], fill=(220, 40, 40, 255)); d.rectangle((0, 200, 499, 299), fill=(0, 0, 0, 0)); d.ellipse((200, 150, 300, 250), fill=(40, 60, 220, 255))
    f = Path(tempfile.mkdtemp()) / "我的 Logo_01.png"; im.save(f); page.set_input_files("#em-file", str(f)); page.wait_for_function("document.getElementById('em-name').value === 'logo_01'"); idle(page)
    assert page.input_value("#em-shape") == "cut", "有透明背景的圖應該照原樣"
    name, r = pack(page, "slack"); assert name == "logo_01-slack.zip" and "logo_01-warp.gif" in r
    log.append("自己的去背 PNG：自動用原本的外形，16 張合規，檔名去掉中文")
    page.select_option("#em-shape", "square"); idle(page); a = sig(page, "halo")
    page.evaluate("()=>{const z=document.getElementById('em-zoom');z.value=2.5;z.dispatchEvent(new Event('input'))}"); idle(page); b = sig(page, "halo"); assert a != b
    page.locator("#em-crop").scroll_into_view_if_needed(); bx = page.locator("#em-crop").bounding_box(); x, y = bx["x"] + bx["width"] / 2, bx["y"] + bx["height"] / 2
    page.mouse.move(x, y); page.mouse.down(); page.mouse.move(x + 30, y + 12, steps=4); page.mouse.up(); idle(page); c = sig(page, "halo"); assert c != b
    page.focus("#em-crop"); page.keyboard.press("ArrowLeft"); idle(page); assert sig(page, "halo") != c
    log.append("外形、放大、拖曳、方向鍵都會重畫")
    page.click("#em-mode [data-m=text]"); page.fill("#em-text", "準時下班"); idle(page); a = sig(page, "rage")
    page.fill("#em-text", "+1"); idle(page); assert sig(page, "rage") != a
    page.click("#em-wall [data-key=rage]"); assert page.inner_text("#em-title") == "火大"
    others = sig(page, "halo"); a = sig(page, "rage"); page.click("#em-ramp [data-r=green]"); idle(page)
    assert sig(page, "rage") != a and sig(page, "halo") == others, "換色只該影響選中的那張"
    page.fill("#em-name", "Plus One!"); assert page.inner_text("#em-code") == ":plusone-rage:"
    one = dl(page, "#em-one"); assert one.name == "plusone-rage.gif"; verify(one.read_bytes(), "slack")
    log.append("打字、換色、改檔名、單張下載都對")
    s = page.evaluate("Object.values(EM.out).reduce((a,o)=>a+o.bytes.length,0)"); page.check("input[value=discord]"); idle(page)
    t = page.evaluate("Object.values(EM.out).reduce((a,o)=>a+o.bytes.length,0)"); assert t >= s and "256 KB" in page.inner_text("#em-facts"); pack(page, "discord")
    log.append(f"改成 Discord：總共 {s // 1000} → {t // 1000} KB，畫質放寬")
    page.fill("#em-text", ""); idle(page); assert "1 到 4 個字" in page.inner_text("#em-say") and page.is_disabled("#em-zip") and page.is_disabled("#em-one")
    page.set_input_files("#em-file", str(LAB / "README.md")); page.wait_for_function("document.getElementById('em-say').textContent.includes('不是瀏覽器讀得懂')")
    f = Path(tempfile.mkdtemp()) / "x.png"; Image.new("RGBA", (50, 50)).save(f); page.set_input_files("#em-file", str(f)); page.wait_for_function("document.getElementById('em-say').textContent.includes('全透明')")
    log.append("空字、壞檔、全透明都有說明，下載鎖住")
    page.check("input[value=slack]"); page.click("#em-rocket"); idle(page); page.click("#em-pause"); assert page.get_attribute("#em-wall [data-key=halo] img", "src").startswith("data:image/png"); page.click("#em-pause")
    page.click("#em-cat"); idle(page); page.click("#em-wall [data-key=burning]"); assert page.is_enabled("#em-zip")
    log.append("火箭範例、暫停與播放正常")
    return log
