"""第 013 集互動測試：unkernel 真的在頁面裡開機（出現 Alpine 提示字元、開機紀錄有 Run /init），
每個指令按鈕都打進終端機並得到正確輸出、輸入框送出的指令會執行、重新開機會開出一台新的（之前存的檔案消失）。"""
import re, time


def wait_text(page, start, pattern, timeout=60):
    t0 = time.time()
    while time.time() - t0 < timeout:
        txt = page.evaluate("window.__demoState.text")[start:]
        if re.search(pattern, txt):
            return txt
        page.wait_for_timeout(200)
    raise AssertionError(f"{timeout} 秒內終端機沒出現 {pattern!r}；最後輸出：{page.evaluate('window.__demoState.text')[-300:]!r}")


def mark(page):
    return page.evaluate("window.__demoState.text.length")


def check(page):
    log = []
    page.wait_for_function("window.__demoState && (window.__demoState.ready || window.__demoState.error)", timeout=90000)
    st = page.evaluate("({...window.__demoState, text: undefined})")
    assert not st.get("error"), f"開機失敗：{st}"
    assert st["bootMs"] and st["bootMs"] > 0, "沒有記錄開機時間"
    assert st["kernelS"] and 0 < st["kernelS"] < 5, f"開機紀錄裡找不到合理的 Run /init 時間：{st['kernelS']}"
    full = page.evaluate("window.__demoState.text")
    assert "Welcome to Alpine Linux" in full, "沒看到 Alpine 的歡迎訊息"
    assert "秒" in page.text_content("#demoBoot") and "秒" in page.text_content("#demoKernel")
    assert "已開機" in page.text_content("#demoStatus")
    log.append(f"開機：提示字元 {st['bootMs']:.0f} ms，核心 Run /init {st['kernelS']} 秒；下載欄：{page.text_content('#demoBytes')}")

    expect = {
        "uname -a": r"Linux unkernel 7\.\d+\.\d+.*aarch64",
        "ps": r"PID\s+USER.*\n(?:.*\n)*.*kthreadd",
        "hello.txt": r"你好，.*\d{4}[\s\S]*hello\.txt",
        "busybox true": r"real\s+0m [\d.]+s",
        "sha256sum": r"9e21c61969cd3e077a1b2b58ddb583b175e13c6479d2d83912eaddc23c0cdd52",
    }
    for b in page.query_selector_all("#demo .demo-cmds button"):
        cmd = b.get_attribute("data-cmd")
        key = next(k for k in expect if k in cmd)
        n = mark(page)
        b.click()
        txt = wait_text(page, n, expect[key], timeout=90)
        wait_text(page, n + txt.find(re.search(expect[key], txt).group(0)), "⇒", timeout=30)
        log.append(f"按鈕「{b.text_content()}」：輸出符合 {expect[key][:40]}")

    n = mark(page)
    page.fill("#demoInput", "cat /etc/alpine-release")
    page.press("#demoInput", "Enter")
    wait_text(page, n, r"3\.24\.\d+")
    assert page.input_value("#demoInput") == "", "送出後輸入框要清空"
    log.append("輸入框：cat /etc/alpine-release → 3.24.x")

    # 直接在終端機打字（xterm 的隱藏輸入框）
    n = mark(page)
    page.click("#demoTerm")
    page.keyboard.type("echo typed-$((6*7))\n")
    wait_text(page, n, r"typed-42")
    log.append("直接在終端機打字：echo typed-$((6*7)) → typed-42")

    # 重新開機：新的一台，剛剛的 hello.txt 不見了
    boots = page.evaluate("window.__demoState.boots")
    page.click("#demoReboot")
    page.wait_for_function(f"window.__demoState.boots === {boots + 1} && window.__demoState.ready", timeout=90000)
    n = mark(page)
    page.fill("#demoInput", "ls hello.txt || echo gone-ok")
    page.press("#demoInput", "Enter")
    wait_text(page, n, r"gone-ok")
    log.append("重新開機後是一台新的：hello.txt 不見了")
    return log
