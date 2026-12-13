"""第 015 集互動測試：回信解碼器。
用自己準備的資料（不是「載入範例」）走完整個流程：填資料 → 搜尋並選公司 → 寫第一封信並下載 .eml
→ 貼上自己寫的回信解碼 → 逐一點 7 個範例回信，判讀結果要跟 CPython 跑原專案的結果一樣 → 下載回覆信。"""
import re

# 7 個範例在 CPython 3.13 跑 replies.classify 的結果（見 lab/README.md）
EXPECT = ["wants_id", "use_form", "wants_details", "refused", "refused", "received", "done"]
ZH = {"wants_id": "要你交證件", "use_form": "叫你去填表", "wants_details": "要更多個資", "refused": "拒絕", "received": "只是收到了", "done": "說已刪除"}


def read_download(dl):
    path = dl.path()
    return open(path, encoding="utf-8").read()


def check(page):
    log = []
    page.wait_for_function("window.__fdb && window.__fdb.ready", timeout=180000)
    n = page.evaluate("window.__fdb.brokers.length")
    assert n == 970, f"名單應有 970 家（合併重複後），實際 {n}"
    assert page.locator("#pPlace option").count() == 23, "所在地應有 23 個選項"
    assert "準備好了" in page.text_content("#status")
    log.append("Pyodide 載入完成：970 家公司、23 個地區")

    # 第一次來：不用填任何資料，預設就蓋好一個範例章
    page.wait_for_function("window.__fdb.last && !document.getElementById('out').hidden")
    assert page.evaluate("window.__fdb.last.kind") == "wants_id" and "要你交證件" in page.text_content("#stamp")
    assert page.locator("#exTag").is_visible(), "預設結果要標「範例」"
    assert page.locator("#replyShow mark").text_content().lower() == "passport"
    assert page.locator("#nextNeed").is_visible() and page.locator("#nextBtns").is_hidden(), "沒填資料時要提示填「2 你和對方」才能寫回覆"
    log.append("空狀態：預設蓋好「要你交證件」章、螢光筆標出 passport、提示填資料才寫回覆")
    # 沒填資料也能判讀；但寫第一封信要資料
    page.fill("#reply", "Your request has been denied.")
    page.click("#btnDecode")
    page.wait_for_function("window.__fdb.last.kind === 'refused'")
    assert page.locator("#exTag").is_hidden()
    page.click("#btnFirst")
    assert "英文全名" in page.text_content("#err"), "沒填名字時要提示"
    page.fill("#pName", "Mei Lin")
    page.fill("#pEmail", "mei.lin@example.org")
    page.select_option("#pPlace", "eu")
    assert "GDPR" in page.text_content("#lawHint"), "選地區後要顯示會引用的法律"
    page.click("#btnFirst")
    assert "選一家公司" in page.text_content("#err"), "沒選公司時要提示"

    # 搜尋並選公司（模擬中文輸入法以外的一般輸入）
    page.fill("#bq", "acxiom")
    page.wait_for_function("document.querySelectorAll('#bHits button').length > 0")
    first_hit = page.locator("#bHits button").first
    name = first_hit.locator("span").text_content()
    first_hit.click()
    assert name in page.text_content("#bPicked"), "選了公司要顯示在下方"
    assert first_hit.get_attribute("aria-pressed") == "true"
    page.wait_for_function("window.__fdb.letters.next !== undefined")
    assert page.locator("#nextBtns").is_visible() and page.locator("#nextNeed").is_hidden(), "填好資料、選好公司後，回覆要自動寫好"
    assert "Mei Lin" in page.text_content("#nextPre")
    log.append(f"搜尋 acxiom → 選了 {name}；回覆信自動寫好")

    # 第一封信
    page.click("#btnFirst")
    pre = page.text_content("#firstPre")
    assert "Mei Lin" in pre and "GDPR Article 17" in pre and re.search(r"req-[0-9a-f]{8}", pre), f"第一封信內容不對：{pre[:200]}"
    with page.expect_download() as d:
        page.click("[data-dl=first]")
    eml = read_download(d.value)
    assert d.value.suggested_filename.endswith("-first.eml")
    assert "Subject: =?UTF-8?B?" in eml and "Mei Lin" in eml and "From: mei.lin@example.org" in eml, "下載的 .eml 內容不對"
    assert page.get_attribute("#firstMail", "href").startswith("mailto:")
    log.append("第一封信（GDPR）產生並下載 .eml 成功")

    # 自己寫的回信
    page.fill("#reply", "Thanks for reaching out. Your request is logged as CASE-48213. Our privacy team will review your request within 45 days.")
    page.click("#btnDecode")
    page.wait_for_function("window.__fdb.last && !document.getElementById('out').hidden")
    assert page.evaluate("window.__fdb.last.kind") == "received"
    assert "CASE-48213" in page.text_content("#meta"), "要抓出對方的案件編號"
    assert "催促" in page.text_content("#nextH")
    log.append("自己寫的回信 → 只是收到了，抓到案件編號 CASE-48213")

    # 7 個範例
    for i, want in enumerate(EXPECT):
        page.locator("#samples button").nth(i).click()
        page.wait_for_function(f"window.__fdb.last && window.__fdb.last.kind === '{want}' && document.getElementById('reply').value.length > 0")
        stamp = page.text_content("#stamp")
        assert ZH[want] in stamp, f"範例 {i}：章應該是 {ZH[want]}，畫面是 {stamp}"
        if want not in ("received",):
            assert page.locator("#replyShow mark").count() == 1, f"範例 {i}：應該用螢光筆標出觸發的字"
        if want == "done":
            assert page.locator("#nextBtns").is_hidden() and "結案" in page.text_content("#nextH")
        else:
            assert page.locator("#nextBtns").is_visible() and "Mei Lin" in page.text_content("#nextPre")
        if want in ("refused", "wants_id"):
            assert page.locator("#finalOut").is_visible(), "拒絕或要證件時要提供最後通知"
    log.append("7 個範例的判讀都跟 CPython 一樣：" + "、".join(EXPECT))

    # 帶走回覆信
    page.locator("#samples button").nth(0).click()
    page.wait_for_function("window.__fdb.last.kind === 'wants_id'")
    assert "identity document" in page.text_content("#nextPre")
    with page.expect_download() as d:
        page.click("[data-dl=next]")
    eml = read_download(d.value)
    assert "identity document" in eml and d.value.suggested_filename.endswith("-next.eml")
    log.append("要證件 → 婉拒信下載 .eml 成功")

    # 台灣讀者最可能選的「其他地區」：拒絕時沒有主管機關，不能有最後通知，也不能壞掉
    page.select_option("#pPlace", "other")
    page.locator("#samples button").nth(4).click()
    page.wait_for_function("window.__fdb.last.kind === 'refused'")
    nxt = page.text_content("#nextPre")
    assert "You have declined this request" in nxt and "GDPR" not in nxt and "Commission" not in nxt, nxt[:200]
    assert page.locator("#finalOut").is_hidden(), "其他地區沒有投訴管道，不該有最後通知"
    # 英國：拒絕 → 最後通知可下載
    page.select_option("#pPlace", "uk")
    page.locator("#samples button").nth(3).click()
    page.wait_for_function("window.__fdb.last.kind === 'refused' && !document.getElementById('finalOut').hidden")
    with page.expect_download() as d:
        page.click("[data-dl=final]")
    eml = read_download(d.value)
    assert "complaint" in eml and "(ICO)" in eml, "英國的最後通知要提到向 ICO 投訴"
    log.append("其他地區：拒絕時不提供最後通知；英國：最後通知（ICO）下載成功")
    assert page.locator("#waffle i").count() == 564, "圖 2 應有 564 格"
    return log
