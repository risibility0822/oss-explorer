"""互動測試：點按鈕、拖滑桿，確認拆解與燈號跟 lab/findings.json 的真實數字一致。"""


def check(page):
    log = []
    page.wait_for_function("window.__demo && window.__demo.n === 669", timeout=15000)
    log.append("power.json 載入 669 天")
    page.get_by_role("button", name="最緊的一天").click()
    assert "2025/9/23" in page.locator("#dDate").inner_text(), "按『最緊的一天』沒有跳到 2025/9/23"
    assert page.locator("#dPct").inner_text() == "6.08", "最緊的一天備轉率不是 6.08"
    assert page.locator("#dLamp").get_attribute("data-l") == "yellow", "6.08% 應該亮黃燈"
    log.append("最緊的一天：2025/9/23、6.08%、黃燈")
    page.get_by_role("button", name="最後一天有核電").click()
    nuc = page.locator('#dLeg li[data-k=nuc] b').inner_text()
    assert nuc == "77.7", f"2025/5/17 核能應該是 77.7，拿到 {nuc}"
    log.append("2025/5/17 核能 77.7 萬瓩")
    page.locator("#dRange").fill("0")
    assert "2025/1/1" in page.locator("#dDate").inner_text(), "滑桿拉到最左不是 2025/1/1"
    assert page.locator('#dLeg li[data-k=sun] b').inner_text() == "0.0", "元旦尖峰時太陽能應該是 0"
    log.append("滑桿到 2025/1/1，太陽能 0")
    box = page.locator("#dStrip").bounding_box()
    page.mouse.click(box["x"] + box["width"] * 0.5, box["y"] + box["height"] / 2)
    i = page.evaluate("+document.getElementById('dRange').value")
    assert 320 <= i <= 350, f"點日柱中間應該選到中間那天，拿到第 {i} 天"
    log.append(f"點日柱中間 → 第 {i} 天")
    return log
