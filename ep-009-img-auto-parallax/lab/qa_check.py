"""第 009 集互動測試：img-auto-parallax 真的用預先算好的深度圖畫出來、游標／視角滑桿會讓畫面錯開、
換照片／換模型／看深度圖／調幅度都生效，機制圖步驟可以前後切換。"""
import hashlib


def _shot(page):
    return hashlib.md5(page.locator("#demoView").screenshot()).hexdigest()


def _diff(page):
    """把同一個畫面左右各推到底各截一次，回傳兩張是否不同。"""
    page.evaluate("document.getElementById('demoPic').setPointer(-1,0)")
    page.wait_for_timeout(900)
    a = _shot(page)
    page.evaluate("document.getElementById('demoPic').setPointer(1,0)")
    page.wait_for_timeout(900)
    b = _shot(page)
    return a != b


def check(page):
    log = []
    page.evaluate("window.__qaReady")
    page.wait_for_function("window.__demo && window.__demo.state==='ready'", timeout=30000)
    d = page.evaluate("window.__demo")
    assert d["renderer"] in ("webgl", "webgpu"), f"應該用 GPU 畫：{d}"
    s = page.evaluate("document.getElementById('demoPic').stats")
    assert s["depthSource"] == "precompiled", f"深度應該來自預先算好的檔案：{s}"
    log.append(f"元件就緒：{d['renderer']}，深度來源 {s['depthSource']}")

    # 沒有任何請求去抓模型或 wasm
    names = page.evaluate("performance.getEntriesByType('resource').map(e=>e.name)")
    bad = [n for n in names if n.endswith(".onnx") or n.endswith(".wasm")]
    assert not bad, f"不該下載模型或 wasm：{bad}"
    log.append("沒有下載任何 .onnx／.wasm")

    assert _diff(page), "左右推到底，畫面應該不同（視差沒有作用）"
    log.append("setPointer 左右推，畫面確實錯開")

    # 視角滑桿（手機用）
    page.fill("#demoTilt", "-1")
    page.dispatch_event("#demoTilt", "input")
    page.wait_for_timeout(900)
    a = _shot(page)
    page.fill("#demoTilt", "1")
    page.dispatch_event("#demoTilt", "input")
    page.wait_for_timeout(900)
    assert a != _shot(page), "視角滑桿沒有讓畫面錯開"
    log.append("視角滑桿有作用")

    # 換照片
    for key in ["astronaut", "motorcycle", "coffee", "rocket", "chelsea"]:
        page.click(f"#demo [data-pic={key}]")
        page.wait_for_function(f"window.__demo.src==='img/{key}.jpg' && window.__demo.state==='ready'", timeout=15000)
        assert page.get_attribute(f"#demo [data-pic={key}]", "aria-pressed") == "true"
        assert page.evaluate("window.__demo.depth") == f"img/{key}.da.png"
    assert "照片 35 KB" in page.text_content("#demoMini"), page.text_content("#demoMini")
    log.append("5 張照片都能切換並就緒，下載大小跟著更新")

    # 換小模型
    page.click("#demo [data-model=fd]")
    page.wait_for_function("window.__demo.depth==='img/chelsea.fd.png' && window.__demo.state==='ready'", timeout=15000)
    assert "KB" in page.text_content("#fDepthKB") and page.text_content("#fDepthKB").strip() == "6 KB"
    page.click("#demo [data-model=da]")
    page.wait_for_function("window.__demo.depth==='img/chelsea.da.png'", timeout=15000)
    log.append("大／小模型深度圖切換，檔案大小跟著變（小模型 6 KB）")

    # 看深度圖
    before = _shot(page)
    page.click("#demo [data-view=depth]")
    page.wait_for_function("window.__demo.view==='depth'", timeout=5000)
    page.wait_for_timeout(900)
    assert _shot(page) != before, "切到深度圖畫面沒變"
    assert "越亮越近" in page.text_content("#demoBadge")
    page.click("#demo [data-view=image]")
    log.append("切到深度圖畫面改變，標籤顯示「越亮越近」")

    # 幅度 0 時左右推不該動
    page.fill("#demoStr", "0")
    page.dispatch_event("#demoStr", "input")
    assert page.text_content("#demoStrOut").strip() == "0%"
    page.wait_for_timeout(600)
    assert not _diff(page), "幅度 0 時畫面不該錯開"
    page.fill("#demoStr", "0.06")
    page.dispatch_event("#demoStr", "input")
    log.append("幅度調到 0 時畫面不動，調回 6% 恢復")
    page.evaluate("document.getElementById('demoPic').setPointer(null)")

    # 機制圖
    page.evaluate("window.__mech.go(1)")
    assert page.evaluate("document.querySelector('#mechSvg [data-only]').classList.contains('off')") is False
    page.click("#mNext")
    assert page.evaluate("window.__mech.step") == 2
    assert page.evaluate("document.querySelector('#mechSvg [data-only]').classList.contains('off')") is True
    for k in range(1, 5):
        page.evaluate(f"window.__mech.go({k})")
        hidden = page.evaluate(f"[...document.querySelectorAll('#mechSvg .st')].filter(g=>+g.dataset.s<={k}&&!g.dataset.only&&g.classList.contains('off')).length")
        assert hidden == 0, f"第 {k} 步有 {hidden} 個該出現的群組被藏起來"
    assert page.is_disabled("#mNext")
    page.evaluate("window.__mech.go(1)")
    log.append("機制圖 1→2 黑盒子消失；每一步之前的群組都還在，可走到第 4 步")
    return log
