"""第 005 集互動測試：DuckDB 真的在瀏覽器裡載入 300 萬班、預設按鈕與拖曳會重算、數字和 lab 的 DuckDB 結果一致、小抄開關可用、機制圖從第 1 步開始。"""


def _stats(page):
    return page.evaluate("JSON.stringify(window.__demo.stats)")


def _wait_n(page, n, timeout=30000):
    page.wait_for_function(f"window.__demo.stats && window.__demo.stats.n === {n}", timeout=timeout)


def check(page):
    log = []
    page.wait_for_function("window.__demo && (window.__demo.ready || window.__demo.error)", timeout=180000)
    err = page.evaluate("window.__demo.error || ''")
    assert not err, f"Demo 載入失敗：{err}"
    _wait_n(page, 3000000)
    assert page.text_content("#demoN").strip() == "3,000,000", f"一開始應顯示 3,000,000 班：{page.text_content('#demoN')}"
    assert page.text_content("#demoLate").strip() == "20.0%", f"全部航班誤點率應是 20.0%（lab/by_hour.json）：{page.text_content('#demoLate')}"
    page.wait_for_function("document.querySelectorAll('#demoPlots .demo-chart svg').length === 3", timeout=30000)
    charts = page.locator("#demoPlots .demo-chart svg").count()
    assert charts == 3, f"應該有 3 張長條圖，實際 {charts}"
    log.append("載入 300 萬班、3 張圖、全部誤點率 20.0%")
    # 預設按鈕：晚上 7 點以後 → 與 python duckdb 算的一致
    page.click("button[data-range='19,24']")
    _wait_n(page, 532592)
    assert page.text_content("#demoLate").strip() == "29.8%", f"晚上 7 點以後誤點率應是 29.8%：{page.text_content('#demoLate')}"
    assert page.get_attribute("button[data-range='19,24']", "aria-pressed") == "true"
    log.append("「晚上 7 點以後」：532,592 班、29.8%（與 DuckDB 1.4.2 一致）")
    page.click("button[data-range='6,9']")
    _wait_n(page, 600575)
    log.append("「早上 6–9 點」：600,575 班")
    page.click("#demoClear")
    _wait_n(page, 3000000)
    log.append("全部清除：回到 3,000,000 班")
    # 真的用滑鼠在「飛行距離」圖上拖曳
    svg = page.locator('#demoPlots [data-field="distance"] .plot')
    svg.scroll_into_view_if_needed()
    bb = svg.bounding_box()
    x0, y = bb["x"] + 60, bb["y"] + bb["height"] * 0.4
    page.mouse.move(x0, y)
    page.mouse.down()
    for k in range(1, 9):
        page.mouse.move(x0 + k * 12, y)
        page.wait_for_timeout(60)
    page.mouse.up()
    page.wait_for_function("window.__demo.stats.n < 3000000 && window.__demo.stats.n > 0", timeout=30000)
    page.wait_for_function("window.__demo.lastMs !== null", timeout=30000)
    log.append(f"拖曳距離圖：選中 {page.text_content('#demoN')} 班，重算 {page.text_content('#demoMs')}")
    # 小抄開關
    page.uncheck("#demoPre")
    assert page.evaluate("window.__demo.app.coord.preaggregator.enabled") is False, "關掉小抄沒有生效"
    page.check("#demoPre")
    assert page.evaluate("window.__demo.app.coord.preaggregator.enabled") is True
    log.append("小抄開關正常")
    # 機制圖
    assert page.text_content("#mPos").strip() == "1 / 4", "機制圖應從第 1 步開始"
    assert page.evaluate("document.querySelectorAll('#mechSvg .st.off').length") == 3
    page.click("#mNext")
    assert page.evaluate("getComputedStyle(document.querySelector('#mechSvg [data-only]')).display") == "none", "第 2 步後黑盒子的？要消失"
    page.evaluate("window.__mech.go(4)")
    assert page.evaluate("document.querySelectorAll('#mechSvg .st.off').length") == 0
    log.append("機制圖：1/4 起始、步驟正常")
    # 發現一的小長條
    assert page.locator("#fxHours i").count() == 19
    return log
