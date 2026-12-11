"""第 014 集互動測試：FieldCraft 計算核心（WebAssembly）真的在頁面裡解梁，
三種元素 × 每個段數的尖端下垂都要跟官方 Linux 版（lab/sweep_native.json，高寬各 2 層）一致，
畫面上的百分比、文字、網格格數要跟著變。"""
import json, os, re

HERE = os.path.dirname(os.path.abspath(__file__))
NXS = [1, 2, 3, 5, 10, 20, 40]
KIND = {"plain": ("hex8", False), "inc": ("hex8", True), "h20": ("hex20", False)}


def native_table():
    p = os.path.join(HERE, "sweep_native.json")
    rows = json.load(open(p, encoding="utf-8"))["rows"]
    return {(r["kind"], r["incompatible"], r["nx"]): r["tip_uz"] for r in rows if r["nz"] == 2}


def check(page):
    log = []
    page.wait_for_function("window.__fc && window.__fc.last", timeout=120000)
    native = native_table()
    first = page.evaluate("window.__fc.last")
    assert first["kKey"] == "plain" and first["nx"] == 5, f"預設應該是直邊小塊 5 段：{first}"
    pct = page.text_content("#pct")
    assert pct.strip() == "33%", f"直邊小塊 5 段應顯示 33%，畫面是 {pct!r}"
    assert "少了 67%" in page.text_content("#readTxt"), "應顯示「少了 67%」"
    polys = page.locator("#beamFig svg path[fill='var(--pal-1-soft)']").count()
    assert polys == 5 * 2, f"5 段 × 2 層應畫 10 格，畫了 {polys}"
    log.append(f"載入後自動解：直邊小塊 5 段＝{pct}，{polys} 格")

    maxdiff = 0.0
    for key, btn in (("plain", 0), ("inc", 1), ("h20", 2)):
        page.locator("#demo .demo-seg button").nth(btn).click()
        for i, nx in enumerate(NXS):
            page.locator("#nx").fill(str(i))
            page.wait_for_function(f"window.__fc.last && window.__fc.last.kKey==='{key}' && window.__fc.last.nx==={nx}", timeout=60000)
            last = page.evaluate("window.__fc.last")
            assert page.locator("#demo .demo-seg button").nth(btn).get_attribute("aria-pressed") == "true"
            assert page.text_content("#nxOut").strip() == str(nx)
            n = native.get((*KIND[key], nx))
            if n is not None:
                d = abs(-last["tip"] - n) / abs(n)
                maxdiff = max(maxdiff, d)
                assert d < 1e-9, f"{key} {nx} 段：瀏覽器 {last['tip']} vs 原生 {-n}"
            shown = page.text_content("#pct").strip()
            want = last["tip"] / page.evaluate("window.__fc.REF") * 100
            assert re.fullmatch(r"\d+(\.\d)?%", shown), shown
            assert abs(float(shown[:-1]) - want) < 1, f"百分比 {shown} 跟計算值 {want:.2f} 不符"
            cells = page.locator("#beamFig svg path[fill='var(--pal-1-soft)']").count()
            assert cells == nx * 2, f"{nx} 段應畫 {nx*2} 格，畫了 {cells}"
        log.append(f"{key}：7 種段數都解出來，畫面百分比與格數正確")
    log.append(f"跟官方 Linux 版 18 組對答案，最大相對差 {maxdiff:.1e}")
    assert page.evaluate("document.querySelectorAll('#examGrid i').length") == 634
    assert page.evaluate("document.querySelectorAll('#examGrid i.x').length") == 9
    assert page.locator("#convChart svg circle").count() == 18
    log.append("圖 1 有 18 個點、考卷 634 格其中 9 格沒過")
    return log
