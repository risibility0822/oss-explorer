"""互動測試：oss.py qa／live 會呼叫 check(page)。用範例和自己的課表把原型走完一次。"""
import base64, json, re, tempfile
from pathlib import Path

def say(p): return p.inner_text("#mc-say")
def idle(p): p.wait_for_function("() => document.querySelector('#mc-bar').hidden && !/正在/.test(document.querySelector('#mc-say').textContent)", timeout=90000)
def cards(p): return p.locator("#mc-list .mc-card").count()
def names(p): return [re.sub(r"^\d+\.\s*", "", t) for t in p.locator("#mc-list .mc-name").all_inner_texts()]
def go(p, text, title="測試"):
    p.fill("#mc-in", text); p.fill("#mc-title", title); p.click("#mc-go"); idle(p)

def check(page):
    log = []; page.evaluate("() => window.__qaReady"); idle(page)
    page.click("[data-eg=gym]"); idle(page)
    assert cards(page) == 6 and "6 個動作排好了" in say(page) and names(page)[0] == "槓鈴深蹲", say(page)
    assert page.locator("#mc-list .mc-img img").count() == 23 and page.evaluate("[...document.querySelectorAll('#mc-list img')].every(i => i.complete && i.naturalWidth === 600)")
    assert page.locator("#mc-list .mc-card").first.locator(".mc-sets span").count() == 3
    # 照片真的有畫東西、錯和對不是同一張
    ink = page.evaluate("""async () => { const out = []; for (const i of [...document.querySelectorAll('#mc-list img')].slice(0, 4)) { const c = new OffscreenCanvas(150, 170), g = c.getContext('2d'); g.drawImage(i, 0, 0, 150, 170); const d = g.getImageData(0, 0, 150, 170).data; let n = 0, red = 0; for (let k = 0; k < d.length; k += 4) { if (d[k] < 225) n++; if (d[k] > 170 && d[k + 1] < 110) red++ } out.push([n, red]) } return out }""")
    assert all(n > 1500 for n, _ in ink) and ink[2][1] > 50 and ink[3][1] == 0, ink
    log.append("新手課表：6 個動作、23 張照片都拍出來，錯誤示範有紅色標記")
    # 換錯誤示範、換動作、搜尋
    a = page.locator("#mc-list .mc-card").first.locator(".bad img").get_attribute("src")
    page.locator("#mc-list .mc-card").first.locator("select").nth(1).select_option(index=1); idle(page); want = page.locator("#mc-list .mc-card").first.locator("select").nth(1).evaluate("e => e.selectedOptions[0].textContent.split('：')[1]")
    first = page.locator("#mc-list .mc-card").first; assert first.locator(".bad img").get_attribute("src") != a and want in first.locator(".bad").inner_text()
    first.locator("select").first.select_option("?"); page.fill("#mc-q", "高腳杯"); assert page.locator("#mc-hits li").count() >= 5; page.locator("#mc-hits button", has_text="壺鈴高腳杯深蹲").click(); idle(page); assert names(page)[0] == "壺鈴高腳杯深蹲"
    # 轉角度
    old = page.locator("#mc-list .mc-card").first.locator("img").first.get_attribute("src")
    page.locator("#mc-list .mc-card").first.locator("button", has_text="轉角度").click(); page.wait_for_function("() => /按住拖動/.test(document.querySelector('#mc-tsay').textContent)")
    page.locator("#mc-live").scroll_into_view_if_needed(); b = page.locator("#mc-live").bounding_box(); before = page.evaluate("__mc.live.camera.position.x"); page.mouse.move(b["x"] + 150, b["y"] + 150); page.mouse.down(); page.mouse.move(b["x"] + 260, b["y"] + 160, steps=5); page.mouse.up(); page.wait_for_timeout(200); assert abs(page.evaluate("__mc.live.camera.position.x") - before) > 0.05
    page.locator("#mc-forms button").nth(1).click(); assert page.is_disabled("#mc-use"); page.locator("#mc-forms button").first.click(); page.click("#mc-slow"); page.click("#mc-use"); idle(page)
    assert page.locator("#mc-list .mc-card").first.locator("img").first.get_attribute("src") != old; log.append("換錯誤示範、搜尋換動作、轉角度重拍都有效")
    # 自己的課表：中英混寫、標題、找不到、惡意字串
    go(page, "週一 推\n1. BP 60kg 5/5/4\n- DB Lateral Raise 3×15\n卧推 4组8次\n健腹輪 3x10\n<img src=x onerror=window.HACK=1> 3x5\nDay 2:\n3x10 goblet squats", "我的<b>課表")
    assert names(page)[:4] == ["槓鈴臥推", "啞鈴側平舉", "槓鈴臥推", "健腹輪"] and page.locator(".mc-head").count() == 2 and "2 個找不到" in say(page), (names(page), say(page))
    assert page.evaluate("window.HACK") is None
    page.evaluate("() => { navigator.clipboard.writeText = async (t) => { window.__link = t } }"); page.click("#mc-link"); page.wait_for_function("() => window.__link")
    link = page.evaluate("window.__link"); d = json.loads(base64.urlsafe_b64decode(link.split("#p=")[1] + "===")); assert d["t"] == "我的<b>課表" and "goblet" in d["x"]
    page.click("[data-eg=home]"); idle(page); page.fill("#mc-in", "深蹲 3x5"); assert page.input_value("#mc-title") == ""   # 換成自己的課表，範例標題不留
    # 審查抓到的：寫在後面的限定詞、方向詞、每腳
    go(page, "# 腿日 1/2\n引體向上 3x8（反手）\n槓鈴臥推 3x8（上斜）\nLow to high cable fly 3x12\n弓箭步 每腳 12 下\n臥推 60 kg x 8 x 3"); assert names(page) == ["反手引體向上", "槓鈴上斜臥推", "滑輪低到高夾胸", "前跨弓箭步", "槓鈴臥推"], names(page)
    assert "5 個沒寫清楚" in say(page) and "3x8(反手)" in page.inner_text("#mc-list") and page.locator(".mc-card").last.locator(".mc-sets span").count() == 3
    if page.is_visible("#mc-more"): page.click("#mc-more"); assert page.locator(".mc-card").last.is_visible()
    page.evaluate("t => { document.querySelector('#mc-in').value = t; document.querySelector('#mc-title').value = '我的<b>課表' }", "週一 推\n1. BP 60kg 5/5/4\n- DB Lateral Raise 3×15\n卧推 4组8次\n健腹輪 3x10\n<img src=x onerror=window.HACK=1> 3x5\nDay 2:\n3x10 goblet squats"); page.click("#mc-go"); idle(page)
    # 帶走：離線檔（打開來看，不連網）、列印
    with page.expect_download(timeout=90000) as dl: page.click("#mc-html")
    f = Path(tempfile.mkdtemp()) / "a.html"; dl.value.save_as(f); t = f.read_text(); assert "我的" in dl.value.suggested_filename and t.count('class="v scr"') == 4 and "Mustafa Cihat Aykaş" in t and "devteamdrew" in t and not re.search(r'src="(?!data:)', t) and "&#60;b&#62;" in t
    q = page.context.new_page(); q.route("http*://**", lambda r: r.abort()); q.goto(f.as_uri()); assert q.evaluate("[...document.images].every(i => i.complete && i.naturalWidth > 0)") and q.evaluate("window.HACK") is None and q.evaluate("document.documentElement.scrollWidth <= innerWidth"); q.locator(".s label").first.click(); assert q.locator(".s input").first.is_checked(); q.close()
    idle(page); page.click("#mc-print"); page.wait_for_selector("#mc-frame", state="attached"); page.wait_for_function("() => /列印視窗/.test(document.querySelector('#mc-say').textContent)"); assert page.evaluate("document.querySelector('#mc-frame').contentDocument.querySelectorAll('article').length") == 6
    log.append(f"自己的課表：中英混寫都對到，離線檔 {f.stat().st_size / 1e6:.1f} MB 不連網也打得開，列印版 6 個動作")
    page.click("#mc-clear"); assert page.is_visible("#mc-empty") and page.is_disabled("#mc-print") and "先貼上" in say(page)
    page.click("[data-eg=coach]"); idle(page); assert cards(page) == 7 and page.locator(".mc-head").count() == 2, say(page); log.append("空白時會說先做什麼；英文課表 7 個動作都對到")
    return log
