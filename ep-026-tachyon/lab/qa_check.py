"""互動測試：範例 → 燈號 → 選候選 → 下載 CSV／GeoJSON／PNG 並讀回；自己的清單（真的下載索引、真的查）；表格、錯字、改寫、國家限制；空的和壞的檔案。"""
import csv, io, json, tempfile
from pathlib import Path
TMP = Path(tempfile.mkdtemp())
def idle(p, t=90000): p.wait_for_timeout(60); p.wait_for_function("window.GZ && !GZ.busy", timeout=t)
def say(p): return p.inner_text("#gz-say")
def lights(p): return p.evaluate("GZ.R.map((_, i) => GZ.light(i))")
def dl(p, sel):
    with p.expect_download(timeout=30000) as d: p.click(sel)
    f = TMP / f"{len(list(TMP.iterdir()))}-{d.value.suggested_filename}"; d.value.save_as(f); return f
def table(p): return list(csv.DictReader(io.StringIO(dl(p, "#gz-csv").read_bytes().decode("utf-8-sig"))))
def ask(p, text): p.fill("#gz-in", text); p.click("#gz-go"); idle(p)
def put(p, name, data): p.set_input_files("#gz-file", {"name": name, "mimeType": "application/octet-stream", "buffer": data}); p.wait_for_timeout(150); idle(p)
def near(r, lat, lon, d=0.4): return r["lat"] and abs(float(r["lat"]) - lat) < d and abs(float(r["lon"]) - lon) < d
def check(page):
    log = []; page.evaluate("() => window.__qaReady"); idle(page)
    page.click("[data-eg=messy]"); idle(page); n = page.evaluate("GZ.R.length"); c = lights(page); assert n == 25 and c.count("none") == 1 and c.count("bad") == 1 and c.count("look") >= 5, c
    t = table(page); by = {r["地名"]: r for r in t}; assert len(t) == 25 and near(by["台北"], 25.05, 121.53) and near(by["Londn"], 51.5, -0.13) and by["Londn"]["status"] == "請確認" and by["Wakanda"]["lat"] == "" and near(by["Cape Twon"], -33.9, 18.4), by["Londn"]
    page.locator("#gz-list .gz-line", has_text="Springfield").first.click(); page.locator(".gz-cand button", has_text="Illinois").first.click(); r = {x["地名"]: x for x in table(page)}["Springfield"]; assert r["region"] == "Illinois" and r["status"] == "你確認的", r
    page.locator("#gz-list .gz-line", has_text="Gotham City").click(); page.get_by_role("button", name="不要這列").click(); assert lights(page).count("skip") == 1; log.append("亂糟糟的清單：25 列、錯字請確認、選伊利諾州的 Springfield、不要 Gotham City，CSV 讀回正確")
    g = json.loads(dl(page, "#gz-geo").read_text()); assert g["type"] == "FeatureCollection" and len(g["features"]) == 22 and "GeoNames" in g["attribution"]; b = dl(page, "#gz-png").read_bytes(); assert b[:4] == b"\x89PNG" and len(b) > 20000
    page.click("[data-eg=cup]"); idle(page); t = table(page); assert len(t) == 16 and all(r["status"] == "確定" for r in t) and "球場" in t[0] and page.is_visible("#gz-cols"); assert page.is_visible("#gz-zoom"); a = page.evaluate("GZ.at(0)"); page.click("#gz-zoom"); assert page.evaluate("GZ.at(0)") != a; page.click("#gz-zoom")
    b = page.locator("#gz-map").bounding_box(); xy = page.evaluate("GZ.at(15)"); page.locator("#gz-map").click(position={"x": xy[0], "y": xy[1]}); assert page.locator("#gz-list [data-i='15'] .gz-more").count() == 1; log.append("世界盃表格：16 列全確定、原欄位都在；看全世界、點地圖上的點都有反應；GeoJSON 和 PNG 正常")
    page.click("[data-eg=twins]"); idle(page); assert lights(page).count("look") >= 10; page.locator("#gz-lights button", has_text="請看一眼").click(); assert page.locator("#gz-list li").count() == lights(page).count("look")
    ask(page, "Gdansk\nKaohsiung\nWarszwa\nLima, Peru\nParis, Texas\nPortland, OR\nXqzvbn"); t = table(page); by = {r["地名"]: r for r in t}
    assert near(by["Gdansk"], 54.35, 18.65) and near(by["Kaohsiung"], 22.62, 120.31) and near(by["Warszwa"], 52.23, 21.01) and near(by["Lima, Peru"], -12.04, -77.03) and near(by["Paris, Texas"], 33.66, -95.56) and near(by["Portland, OR"], 45.52, -122.68) and by["Xqzvbn"]["status"] == "找不到", t
    log.append("自己的清單（現場下載索引再查）：7 列座標都對，錯字 Warszwa 認得，亂打的說找不到：" + say(page))
    ask(page, "Taipei City\nTaipei City, Taiwan\nTokyo City\nOsaka City\nTainan City, Taiwan\n中壢\n台北市信義區\n台東\n豐原\n新店\n馬祖\nLeón\nGeorgia\nMadras\ntest\nN/A"); t = table(page)
    for r, (la, lo) in zip(t, ((25.05, 121.55), (25.05, 121.55), (35.69, 139.69), (34.69, 135.5), (22.99, 120.21), (24.97, 121.22), (25.03, 121.57))): assert r["status"] == "確定" and near(r, la, lo), r
    assert all(r["status"] == "請確認" for r in t[7:14]) and all(r["status"] == "找不到" and not r["lat"] for r in t[14:]), t; log.append("審查抓到的寫法：Taipei City、Tokyo City、中壢都對；台東、豐原、新店、馬祖、León、Georgia 會提醒；test、N/A 不當地名")
    D = {"台中市大安區": (24.37, 120.58), "基隆市信義區": (25.13, 121.77), "基隆市中山區": (25.15, 121.73), "台中市東區": (24.14, 120.70), "新竹市東區": (24.80, 120.99), "台南市東區": (22.98, 120.22), "Kansas City, KS": (39.11, -94.63)}
    ask(page, "\n".join(D) + "\n大同\n朝陽\n信義區\n中山區\n台北市信義區松仁路100號"); t = table(page)
    for r in t[:7]: assert r["status"] == "確定" and near(r, *D[r["地名"]], 0.06), r
    assert t[6]["region"] == "Kansas" and all(r["status"] == "請確認" for r in t[7:]), t; log.append("縣市＋區都對到正確縣市；大同、朝陽、信義區、中山區會提醒同名；有門牌的說只查到區")
    ask(page, "Osaka\nXqzvbn"); page.locator("#gz-list .gz-line", has_text="Xqzvbn").click(); page.fill(".gz-again input", "Osaka"); page.get_by_role("button", name="再查").click(); idle(page); assert "pick" in lights(page) and near(table(page)[1], 34.69, 135.5)
    ask(page, "板橋"); assert table(page)[0]["country_code"] != "TW"; page.select_option("#gz-home", "tw"); idle(page); assert table(page)[0]["country_code"] == "TW", table(page); page.select_option("#gz-home", ""); idle(page)
    put(page, "stores.csv", "id,City,Country,note\r\n1,Lyon,France,\"a, b\"\r\n2,Porto,Portugal,x\r\n3,Osaka,Japan,y\r\n".encode()); t = table(page); assert [r["country_code"] for r in t] == ["FR", "PT", "JP"] and t[0]["note"] == "a, b" and "note_2" in t[0] and t[1]["id"] == "2", t
    page.select_option("#gz-place", "3"); idle(page); assert lights(page) != ["ok"] * 3; page.select_option("#gz-place", "1"); idle(page); assert lights(page) == ["ok"] * 3
    put(page, "b5.csv", "城市,店名\n高雄,甲\n臺南,乙\n".encode("big5")); t = table(page); assert near(t[0], 22.62, 120.31) and near(t[1], 22.99, 120.21) and t[0]["店名"] == "甲"; log.append("改寫地名再查、限定台灣、開 CSV、換欄位、Big5 檔都正常")
    ask(page, "\n".join(["Berlin", "Madrid", "Oslo", "Hanoi"] * 500)); assert page.evaluate("GZ.R.length") == 2000 and page.locator("#gz-list li").count() == 120; page.click("#gz-moreb"); assert page.locator("#gz-list li").count() == 720; log.append("2,000 列：" + say(page))
    page.fill("#gz-in", "Rome"); assert "清單改過了" in say(page) and page.is_disabled("#gz-csv"); page.click("#gz-clear"); page.click("#gz-go"); assert "先貼上地名" in say(page) and page.is_disabled("#gz-csv")
    for name, data, want in (("a.xlsx", b"PK", "另存新檔"), ("a.txt", b"a\0b", "不是文字檔")): put(page, name, data); assert want in say(page), say(page)
    page.click("[data-eg=messy]"); idle(page); assert page.is_enabled("#gz-csv"); log.append("空清單、Excel 檔、壞檔都有說明，下載鎖住")
    return log
