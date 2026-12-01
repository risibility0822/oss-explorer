"""第 006 集互動測試：Demo 回放的件數要跟 lab 原始輸出一致（預設 32 件、修正後 3 件），
重複按同一顆不會重複計數、清空可用、成本滑桿用官方單價算對、機制圖從第 1 步開始。"""


def _idle(page):
    page.wait_for_function("window.__demoState && !document.querySelector('#demo .demo-bug:disabled')", timeout=30000)


def _num(page, sel):
    return int(page.text_content(sel).strip())


def check(page):
    log = []
    page.evaluate("window.__qaReady")
    _idle(page)
    assert _num(page, "#demoEv") == 180 and _num(page, "#demoIs") == 32, \
        f"載入後應回放 180 則、32 件（traffic_A.json）：{_num(page, '#demoEv')} 則 {_num(page, '#demoIs')} 件"
    assert page.locator("#demoList li").count() == 32
    assert page.locator("#demoList li.demo-dup").count() == 30, "30 件商品名應標成被拆開"
    assert not page.locator("#demoLegend").is_hidden()
    log.append("載入：180 則 → 32 件，30 件標為被拆開")
    page.click("#demo .demo-bug[data-bug='bug2']")
    _idle(page)
    assert _num(page, "#demoEv") == 180, "再按一次同一批不應重複計數"
    assert "user 2 not found" in page.text_content("#demoEnv"), "應顯示真實事件內容"
    log.append("重按「查不存在的會員」：仍是 180 則，信封內容顯示正確")
    page.click("#demo .demo-mode button[data-mode='B']")
    _idle(page)
    assert _num(page, "#demoIs") == 3 and _num(page, "#demoEv") == 180, f"修正後應是 3 件：{_num(page, '#demoIs')}"
    assert page.locator("#demoLegend").is_hidden()
    log.append("切到「加 3 行修正」：180 則 → 3 件（traffic_B.json）")
    page.click("#demoReset")
    assert _num(page, "#demoEv") == 0 and _num(page, "#demoIs") == 0
    page.click("#demo .demo-bug[data-bug='bug3']")
    _idle(page)
    assert _num(page, "#demoEv") == 30 and _num(page, "#demoIs") == 1
    page.click("#demo .demo-mode button[data-mode='A']")
    _idle(page)
    assert _num(page, "#demoEv") == 30 and _num(page, "#demoIs") == 30, "預設分組下 30 個商品名應是 30 件"
    log.append("清空後只送商品：修正 1 件、預設 30 件")
    page.click("#demoAll")
    _idle(page)
    assert _num(page, "#demoEv") == 180 and _num(page, "#demoIs") == 32
    log.append("三個一起送：回到 180 則、32 件")
    # 成本滑桿：50 萬則 → 26 + 50000×0.0003625 + 400000×0.0002188 = 131.645
    c = page.evaluate("window.__cost.sentry(500000)")
    assert abs(c - 131.645) < 0.01, f"Sentry 月費算錯：{c}"
    assert page.text_content("#fxSv").strip() == "$132", page.text_content("#fxSv")
    page.fill("#fxN", "0")
    assert page.text_content("#fxNv").strip() == "1 萬" and page.text_content("#fxSv").strip() == "$26"
    page.fill("#fxN", "9")
    assert page.text_content("#fxNv").strip() == "1,000 萬"
    log.append("成本滑桿：50 萬則 $132、1 萬則 $26（官方單價表）")
    assert page.text_content("#mPos").strip() == "1 / 5", "機制圖應從第 1 步開始"
    assert page.evaluate("document.querySelectorAll('#mechSvg .st.off').length") == 4
    page.click("#mNext")
    assert page.evaluate("getComputedStyle(document.querySelector('#mechSvg [data-only]')).display") == "none"
    page.evaluate("window.__mech.go(5)")
    assert page.evaluate("document.querySelectorAll('#mechSvg .st.off').length") == 0
    log.append("機制圖：1/5 起始、步驟正常")
    return log
