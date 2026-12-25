"""互動測試：範例 → PDF／ZIP 下載並讀回；中文鳥單、錯字建議、沒收錄的原因；eBird CSV；自己的圖；點貼紙拿掉；每個選項；大名單；壞檔與空單。"""
import json, sys, tempfile
from pathlib import Path
from PIL import Image, ImageDraw
LAB = Path(__file__).resolve().parent; sys.path.insert(0, str(LAB))
TMP = Path(tempfile.mkdtemp())
def idle(p, ms=60): p.wait_for_timeout(ms); p.wait_for_function("window.SM && !SM.busy", timeout=90000)
def fill(p, t): p.fill("#sm-list", t); p.wait_for_timeout(620); idle(p)
def total(p): return p.evaluate("SM.layout ? SM.layout.pages.reduce((a, q) => a + q.length, 0) : 0")
def say(p): return p.inner_text("#sm-say")
def dl(p, sel):
    with p.expect_download(timeout=90000) as d: p.click(sel)
    f = TMP / f"{len(list(TMP.iterdir()))}-{d.value.suggested_filename}"; d.value.save_as(f); idle(p); return f
def check(page):
    try: from check_pdf import check_pdf, check_zip
    except ImportError: check_pdf = check_zip = None  # 沒裝 PyMuPDF／pikepdf 時只檢查檔案有下載
    log, rec = [], {}; page.evaluate("() => window.__qaReady"); idle(page)
    page.click("[data-set=world]"); idle(page); assert total(page) == 32 and page.evaluate("SM.layout.pages.length") == 1 and page.evaluate("SM.layout.shelf.pages") == 2, say(page)
    for line in ("print", "spot", "none"):
        page.select_option("#sm-line", line); f = dl(page, "#sm-pdf"); assert f.read_bytes()[:5] == b"%PDF-"
        if check_pdf: rec[line] = check_pdf(f, line, 32, (210, 297)); assert rec[line]["credit"]
    f = dl(page, "#sm-zip")
    if check_zip: rec["zip"] = check_zip(f, 32, (210, 297))
    page.select_option("#sm-line", "print"); log.append("世界名鳥 32 張一頁；三種切線的 PDF 與切割機 ZIP 都讀回檢查" + ("" if check_pdf else "（缺套件，只確認有下載）"))
    for s in ("tw", "us"): page.click(f"[data-set={s}]"); idle(page); assert total(page) == 20 and page.evaluate("SM.miss.length") == 0
    fill(page, "1. 八色鳥\n- 麻雀 x3\n臺灣藍鵲\nAtlantic Pufin\nGull sp.\n麻雀"); assert total(page) == 4, say(page); page.wait_for_function("document.querySelectorAll('#sm-missl li').length === 3")
    page.click("#sm-misst"); t = page.inner_text("#sm-missl"); assert "參考照片禁止商用" in t and "不是單一種鳥" in t, t
    page.click("#sm-missl button"); idle(page, 100); assert total(page) == 5 and "北極海鸚" in page.input_value("#sm-list"), page.input_value("#sm-list"); page.click("#sm-misst")
    fill(page, "Atlantic Pufin x4\n2x 麻雀"); assert total(page) == 2; page.wait_for_selector("#sm-missl button", state="attached"); page.click("#sm-misst"); page.click("#sm-missl button"); idle(page, 100); assert total(page) == 6 and not page.is_visible("#sm-miss"), say(page)
    log.append("中文鳥單：編號、重複都處理，x3 印三張；臺灣藍鵲說明沒收錄的原因；錯字給建議，點了就補上")
    # eBird 樣本：欄位名稱照 birdsync 與 tim-birds 讀的格式，內容是自己編的
    csv = TMP / "MyEBirdData.csv"; csv.write_text("Submission ID,Common Name,Scientific Name,Taxonomic Order,Count,State/Province,County,Location ID,Location,Latitude,Longitude,Date\n" + "".join(f'S{i},{c},{s},{i},2,TW-TPE,,L1,"Park, Taipei",25.0,121.5,2026-12-0{i}\n' for i, (c, s) in enumerate([("Eurasian Tree Sparrow", "Passer montanus"), ("Little Egret", "Egretta garzetta"), ("Little Egret", "Egretta garzetta"), ("Mallard (Northern)", "Anas platyrhynchos platyrhynchos"), ("Black Drongo", "Dicrurus macrocercus"), ("duck sp.", "Anatidae sp.")], 1)))
    page.set_input_files("#sm-file", str(csv)); idle(page, 400); assert total(page) == 4 and page.evaluate("SM.miss.length") == 1, (say(page), page.evaluate("SM.miss"))
    log.append("eBird CSV：6 筆紀錄變成 4 種，亞種併回本種")
    im = Image.new("RGBA", (600, 500)); d = ImageDraw.Draw(im); d.ellipse((30, 30, 300, 300), fill=(200, 60, 40, 255)); d.ellipse((330, 330, 580, 480), fill=(40, 60, 200, 255)); im.save(TMP / "我的貓.png")
    page.set_input_files("#sm-file", str(TMP / "我的貓.png")); idle(page, 400); assert total(page) == 5; a = page.evaluate("[...SM.art].find(([k]) => k.startsWith('own'))[1].pieces"); assert a == 1, "分開的兩塊應該連成一張"
    fill(page, ""); assert total(page) == 1 and not page.evaluate("SM.layout.credit"); f = dl(page, "#sm-pdf")
    if check_pdf: r = check_pdf(f, "print", 1, (210, 297)); assert not r["credit"]
    log.append("自己的圖：分開的兩塊連成一張；只有自己的圖就不印鳥的署名")
    page.click("[data-set=tw]"); idle(page); page.locator("#sm-sheet").scroll_into_view_if_needed(); bx = page.locator("#sm-sheet").bounding_box(); k = bx["width"] / 210
    q = page.evaluate("(() => { const i = SM.layout.pages[0][0], a = SM.art.get(i.key); return [10 + i.x + a.W / 2, 10 + i.y + a.H / 2]; })()"); page.locator("#sm-sheet").click(position={"x": q[0] * k, "y": q[1] * k}); assert page.is_visible("#sm-one"); page.click("#sm-more"); idle(page); assert total(page) == 21
    page.click("#sm-less"); idle(page); page.click("#sm-less"); idle(page); assert total(page) == 19 and page.is_disabled("#sm-less"); page.click("#sm-more"); idle(page); assert total(page) == 20
    log.append("點一張貼紙：多印、少印、拿掉、放回")
    page.select_option("#sm-copies", "3"); idle(page); assert total(page) == 60; page.check("#sm-fill"); idle(page); assert total(page) > 60 and "補滿多印" in page.inner_text("#sm-facts"); page.uncheck("#sm-fill"); page.select_option("#sm-copies", "1")
    for v, wh in (("letter", (215.9, 279.4)), ("a5", (148, 210)), ("a4", (210, 297))):
        page.select_option("#sm-paper", v); idle(page); f = dl(page, "#sm-pdf")
        if check_pdf: check_pdf(f, "print", 20, wh)
    for v in ("en", "sci", "ja", "zh-Hans", "es", "fr", "de", "none"): page.select_option("#sm-lang", v); idle(page); assert total(page) == 20 and page.evaluate("[...SM.list.keys()].every(k => SM.art.get(k).pieces === 1)"), v
    for v in ("1", "2.5"): page.select_option("#sm-border", v); idle(page); assert total(page) == 20
    for v in ("20", "90"): page.evaluate("v => { const e = document.getElementById('sm-size'); e.value = v; e.dispatchEvent(new Event('input')); }", v); idle(page, 320); assert total(page) == 20 and page.evaluate("[...SM.list.keys()].every(k => SM.art.get(k).pieces === 1)")
    assert "dpi" in page.inner_text("#sm-facts"); page.click("#sm-next"); assert page.inner_text("#sm-pno").startswith("2／"); page.click("#sm-prev")
    page.evaluate("() => { const e = document.getElementById('sm-size'); e.value = 40; e.dispatchEvent(new Event('input')); }"); page.select_option("#sm-border", "1.6"); page.select_option("#sm-lang", "zh-Hant"); idle(page, 320)
    log.append("紙張、名牌語言、白邊、2 到 9 公分、每種 3 張、補滿、翻頁都正常")
    fill(page, page.evaluate("[...SM.DB().values()].slice(100, 350).map(b => b.sci).join('\\n')")); assert total(page) == 250; f = dl(page, "#sm-pdf"); n = page.evaluate("SM.layout.pages.length"); log.append(f"250 種：{n} 頁，PDF {f.stat().st_size / 1e6:.1f} MB")
    page.reload(); page.evaluate("() => window.__qaReady"); idle(page); fill(page, ""); assert "先貼上鳥單" in say(page) and page.is_disabled("#sm-pdf") and page.is_disabled("#sm-zip")
    fill(page, "qwertyuiop"); assert "一隻都沒對上" in say(page); page.set_input_files("#sm-file", {"name": "x.png", "mimeType": "image/png", "buffer": b"nope"}); page.wait_for_function("document.getElementById('sm-say').textContent.includes('不是圖片')")
    page.set_input_files("#sm-file", {"name": "ebird.zip", "mimeType": "application/zip", "buffer": b"PK"}); page.wait_for_function("document.getElementById('sm-say').textContent.includes('先解開')")
    page.click("[data-set=world]"); idle(page); assert total(page) == 32; log.append("空單、亂打、壞檔、壓縮檔都有說明，下載鎖住")
    if rec: (LAB / "out/pdf-check.json").write_text(json.dumps(rec, ensure_ascii=False, indent=1))
    return log
