"""互動測試：三個範例 → 3MF／STEP／STL／程式碼下載並讀回；拖動、掀蓋；改開口、孔、高度、牆厚；自己的板子；壞檔都要說清楚。"""
import re, struct, tempfile, zipfile
from pathlib import Path
TMP = Path(tempfile.mkdtemp())
def idle(p, ms=80): p.wait_for_timeout(ms); p.wait_for_function("window.KC && !KC.busy", timeout=60000)
def say(p): return p.inner_text("#kc-say")
def dl(p, f):
    with p.expect_download(timeout=60000) as d: p.click(f"[data-fmt='{f}']")
    x = TMP / f"{len(list(TMP.iterdir()))}-{d.value.suggested_filename}"; d.value.save_as(x); idle(p); return x
def mesh3mf(f):
    t = zipfile.ZipFile(f).read("3D/3dmodel.model").decode(); assert 'unit="millimeter"' in t; objs = re.findall(r"<object .*?</object>", t, re.S); out = []
    for o in objs:
        v = [tuple(float(x) for x in m) for m in re.findall(r'<vertex x="([^"]+)" y="([^"]+)" z="([^"]+)"', o)]; tri = [tuple(int(x) for x in m) for m in re.findall(r'<triangle v1="(\d+)" v2="(\d+)" v3="(\d+)"', o)]
        if not tri: continue
        e = {}
        for a, b, c in tri:
            for q in ((a, b), (b, c), (c, a)): e[q] = e.get(q, 0) + 1
        assert all(e.get((b, a)) == n for (a, b), n in e.items()), "3MF 有破面"; out.append([max(p[i] for p in v) - min(p[i] for p in v) for i in range(3)] + [min(p[2] for p in v)])
    return out
def board(w, h, holes, gap=0.0, extra=""):
    ln = lambda a, b: f'(gr_line (start {a[0]} {a[1]}) (end {b[0]} {b[1]}) (stroke (width 0.1) (type solid)) (layer "Edge.Cuts"))'
    hs = "".join(f'(footprint "MountingHole:MountingHole_3.2mm_M3" (layer "F.Cu") (at {x} {y}) (property "Reference" "H{i}" (at 0 0) (layer "F.SilkS")) (pad "" np_thru_hole circle (at 0 0) (size 3.2 3.2) (drill 3.2) (layers "*.Cu" "*.Mask")))' for i, (x, y) in enumerate(holes, 1))
    return f'(kicad_pcb (version 20241229) (generator "pcbnew") (generator_version "9.0") (general (thickness 1.6)) (paper "A4") (layers (0 "F.Cu" signal) (2 "B.Cu" signal) (25 "Edge.Cuts" user)) (net 0 "") {ln((10,10),(10+w,10))}{ln((10+w,10),(10+w,10+h))}{ln((10+w,10+h),(10,10+h))}{ln((10,10+h),(10,10+gap))}{hs}{extra})'
def unknown(): return board(60, 40, [(14, 14), (66, 14), (14, 46), (66, 46)], 0, '(footprint "My:Mystery_Module" (layer "F.Cu") (at 40 30) (property "Reference" "U9" (at 0 0) (layer "F.SilkS")) (fp_rect (start -8 -8) (end 8 8) (stroke (width 0.1) (type solid)) (fill none) (layer "F.CrtYd")) (pad "1" smd rect (at 0 0) (size 1 1) (layers "F.Cu")))')
def put(p, name, text): p.set_input_files("#kc-file", {"name": name, "mimeType": "application/octet-stream", "buffer": text.encode()}); idle(p, 200)
def check(page):
    log = []; page.evaluate("() => window.__qaReady"); idle(page); st = lambda e: page.evaluate(e)
    assert "沒查到零件卡到" in say(page), say(page); assert st("KC.pl.openings.map(o => o.id).sort().join()") == "J1,J2,SW1" and st("KC.pl.holes.length") == 2
    m = mesh3mf(dl(page, "3mf")); assert len(m) == 2 and all(abs(x[3]) < .01 for x in m), m; w, d = st("KC.pl.size"); assert abs(m[0][0] - (w + 6)) < .05 and abs(m[0][1] - (d + 6)) < .05, m
    s = dl(page, "step").read_text(); assert s.startswith("ISO-10303-21") and s.count("MANIFOLD_SOLID_BREP") >= 2, s[:80]
    b = dl(page, "stl").read_bytes(); n = struct.unpack("<I", b[80:84])[0]; assert len(b) == 84 + 50 * n and n > 500; c = dl(page, "sculta").read_text(); assert "base = extrude2d" in c and "lid = " in c
    log.append("USB-C 切換器：3 個開口、2 根螺絲柱；3MF 兩件都封閉、貼平底面、長寬＝板子＋6 公釐；STEP、STL、程式碼都讀回")
    for k in ("glove-controller", "esp32-c3"): page.click(f"[data-eg={k}]"); idle(page, 150); assert "做好了" in say(page), say(page); assert len(mesh3mf(dl(page, "3mf"))) == 2
    assert st("KC.pl.openings.filter(o => o.plug).every(o => o.w >= 12.8 && o.z1 - o.z0 >= 7)"); assert "沒有固定孔" in page.inner_text("#kc-notes") and st("KC.plan.posts.every(p => p.ear)"); page.click("[data-eg=glove-controller]"); idle(page, 150); un = st("KC.pl.parts.filter(p => p.ask).map(p => p.id)"); lst = page.locator("#kc-tall").inner_text(); assert all(u in lst for u in un); assert "10 個 是往上插線" in page.inner_text("#kc-notes"); page.locator("#kc-tall button").click(); assert page.locator("#kc-tall input:visible").count() == st("KC.pl.parts.filter(p => !/^(R|C)_\\d{4}/.test(p.lib)).length + 1"); assert "4.69" in page.inner_text("#kc-notes") and st("KC.pl.t") == 1.6; tk = page.locator("#kc-tall input").first; z0 = st("KC.plan.z.zT"); tk.fill("2"); tk.press("Tab"); idle(page); assert abs(st("KC.plan.z.zT") - z0 - .4) < .01 and "4.69" not in page.inner_text("#kc-notes"); page.set_input_files("#kc-file", {"name": "u.kicad_pcb", "mimeType": "x/y", "buffer": unknown().encode()}); idle(page, 200); assert "U9" in page.inner_text("#kc-notes") and page.locator("#kc-tall li").nth(1).inner_text().startswith("U9"), page.locator("#kc-tall").inner_text(); log.append("認不得高度的零件排在清單最前面，可以改；USB-C 開口都留了插頭的空間"); log.append("另外兩個範例都做得出來；沒有固定孔的板子改用耳朵")
    page.click("[data-eg=usb-c-switch]"); idle(page, 150); z = st("KC.view().lidZ"); assert z > 5; page.evaluate("() => { const e = document.getElementById('kc-lift'); e.value = 0; e.dispatchEvent(new Event('input')); }"); assert st("KC.view().lidZ") == 0; page.evaluate("() => { const e = document.getElementById('kc-lift'); e.value = 100; e.dispatchEvent(new Event('input')); }")
    page.locator("#kc-cv").scroll_into_view_if_needed(); bx = page.locator("#kc-cv").bounding_box(); a = st("document.getElementById('kc-cv').toDataURL()"); page.mouse.move(bx["x"] + 150, bx["y"] + 130); page.mouse.down(); page.mouse.move(bx["x"] + 240, bx["y"] + 150, steps=6); page.mouse.up(); assert st("document.getElementById('kc-cv').toDataURL()") != a; page.click("#kc-home")
    vol = lambda: st("KC.res.solid.reduce((a, s) => a + s.volume, 0)"); v0 = vol(); q = page.locator("#kc-open input[type=checkbox]").first; q.uncheck(); idle(page); assert vol() > v0; assert "卡到" in say(page) or "做好了" in say(page); q.check(); idle(page); assert abs(vol() - v0) < 1
    h = page.locator("#kc-tall input").nth(1); t0 = st("KC.plan.z.zT"); h.fill("20"); h.press("Tab"); idle(page); assert st("KC.plan.z.zT") > t0 + 5; w_ = page.locator("#kc-open input[type=number]").first; w_.fill("20"); w_.press("Tab"); idle(page); assert vol() != v0
    for sel, vs in (("#kc-shape", ("box", "fit")), ("#kc-gap", ("0.4", "1", "0.6")), ("#kc-wall", ("2", "3.2", "2.4"))):
        for v in vs: page.select_option(sel, v); idle(page); assert "做好了" in say(page), (sel, v, say(page)); assert st("KC.res.solid.every(s => s.watertight && !s.bad && s.pieces === 1)")
    v1 = vol(); page.check("#kc-vents"); idle(page); assert vol() < v1; page.uncheck("#kc-vents"); idle(page); log.append("拖動旋轉、掀蓋；關開口、改開口寬度、改高度、外形、間隙、牆厚、散熱孔都會重做，每次都封閉")
    put(page, "mine.kicad_pcb", board(60, 40, [(14, 14), (66, 14), (14, 46), (66, 46)])); assert st("KC.pl.size.join()") == "60,40" and st("KC.pl.holes.length") == 4, say(page); f = dl(page, "3mf"); assert "mine-case" in f.name; m = mesh3mf(f); assert abs(m[0][0] - 66) < .05 and abs(m[0][1] - 46) < .05, m
    log.append("自己做的 60×40 板子、四個 M3 孔：下載的外殼量出來是 66×46 公釐")
    for name, text, want in (("open.kicad_pcb", board(60, 40, [], 0.5), "沒有封閉的外框"), ("a.kicad_sch", "(kicad_sch (version 1))", "線路圖"), ("x.kicad_pcb", "hello", "不是 KiCad"), ("bad.kicad_pcb", "(kicad_pcb (version 20241229) (general", "讀不懂"), ("new.kicad_pcb", board(30, 30, []).replace("20241229", "20991231"), "更新版")):
        put(page, name, text); assert want in say(page), (name, say(page)); assert page.locator(".kc-dl:disabled").count() == 4
    log.append("外框沒接上、放錯檔、壞檔、太新的檔：都說明原因並鎖住下載"); page.click("[data-eg=usb-c-switch]"); idle(page, 150); assert "做好了" in say(page)
    return log
