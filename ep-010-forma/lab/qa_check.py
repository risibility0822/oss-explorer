"""第 010 集互動測試：官方 forma-3d WASM 在瀏覽器裡真的算出零件並畫圖；四個範例、四個視角都能切換；
改數字會重畫且三角形數改變；寫錯會保留上一張圖；「故意弄壞」會被引擎擋下並退回（頂點數不變）；STL 可下載。"""
import hashlib


def _img(page):
    return page.evaluate("document.getElementById('demoImg').src")


def _wait_run(page, n):
    page.wait_for_function(f"window.__demo.runs>{n}", timeout=20000)


def check(page):
    log = []
    page.evaluate("window.__qaReady")
    page.wait_for_function("window.__demo && window.__demo.state==='ready'", timeout=30000)
    d = page.evaluate("({...window.__demo})")
    assert d["last"] == "flange" and d["tris"] > 100, f"法蘭應該畫好了：{d}"
    assert _img(page).startswith("blob:"), "圖應該是引擎現場畫的（blob 網址）"
    names = page.evaluate("performance.getEntriesByType('resource').map(e=>e.name)")
    assert any(n.endswith("forma/forma.wasm") for n in names), "應該下載本集資料夾裡的 forma.wasm"
    log.append(f"引擎載入 {d.get('loadMs')} ms，法蘭 {d['tris']} 個三角形，算＋畫 {d['lastMs']:.1f} ms")

    # 四個範例
    for ex, part in [("mug", "mug"), ("gear", "g"), ("bolt", "bolt"), ("flange", "flange")]:
        n = page.evaluate("window.__demo.runs")
        page.click(f"#demo [data-ex={ex}]")
        _wait_run(page, n)
        s = page.evaluate("({...window.__demo})")
        assert s["last"] == part and s["error"] is None, f"{ex} 應該成功：{s}"
        assert page.get_attribute(f"#demo [data-ex={ex}]", "aria-pressed") == "true"
        log.append(f"{ex}：{s['tris']} 個三角形，{s['lastMs']:.1f} ms")
    assert "✓" in page.text_content("#demoWt")

    # 改數字（大孔 0.5 → 0.8）會重畫、三角形數不同
    tris0 = page.evaluate("window.__demo.tris")
    src0 = _img(page)
    n = page.evaluate("window.__demo.runs")
    code = page.input_value("#demoCode").replace("cyl(0.5, 1)", "cyl(0.8, 1)")
    page.fill("#demoCode", code)
    _wait_run(page, n)
    assert _img(page) != src0, "改數字後應該重畫"
    assert page.evaluate("window.__demo.tris") != tris0, "大孔改大後三角形數應該改變"
    log.append(f"大孔改成 0.8 後自動重畫（三角形 {tris0} → {page.evaluate('window.__demo.tris')}）")

    # 寫錯：保留上一張圖
    src1 = _img(page)
    page.fill("#demoCode", "flange = box(4, 2")
    page.click("#demoRun")
    page.wait_for_function("window.__demo.error!==null", timeout=5000)
    assert _img(page) == src1, "寫錯時應保留上一張圖"
    assert "沒成功" in page.text_content("#demoMsg")
    log.append("語法寫錯時顯示錯誤、保留上一張圖")

    # 故意弄壞：引擎擋下並退回
    page.click("#demo [data-ex=flange]")
    page.wait_for_function("window.__demo.error===null && window.__demo.last==='flange'", timeout=10000)
    tris_before = page.evaluate("window.__demo.tris")
    page.click("#demoBreak")
    page.wait_for_function("window.__demo.rolledBack===true", timeout=5000)
    assert "empty result" in page.evaluate("window.__demo.error"), page.evaluate("window.__demo.error")
    assert "還是" in page.text_content("#demoMsg")
    assert f"之前 {tris_before} 個三角形，現在還是 {tris_before} 個" in page.text_content("#demoMsg"), page.text_content("#demoMsg")
    log.append("故意弄壞：引擎回報 empty result，三角形數不變（已退回）")

    # 換視角
    for v in ["quad", "front", "top", "iso"]:
        before = _img(page)
        page.click(f"#demo [data-view={v}]")
        page.wait_for_function(f"document.getElementById('demoImg').src!=={before!r}", timeout=5000)
    log.append("四個視角都會重畫")

    # STL 下載
    with page.expect_download() as dl:
        page.click("#demoStl")
    path = dl.value.path()
    data = open(path, "rb").read()
    assert dl.value.suggested_filename == "flange.stl" and len(data) > 1000, (dl.value.suggested_filename, len(data))
    log.append(f"STL 下載 {len(data)} bytes，md5 {hashlib.md5(data).hexdigest()[:8]}")

    ok = page.evaluate("[...document.querySelectorAll('.strip img,.undo img')].every(i=>i.complete&&i.naturalWidth>0)")
    assert ok, "主線的步驟圖沒有載入"
    log.append("主線步驟圖載入正常")
    return log
