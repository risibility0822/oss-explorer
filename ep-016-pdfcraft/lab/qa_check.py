"""第 016 集互動測試：塗黑健檢。
用自己的檔案（lab/samples 裡的測試樣本，不是「載入範例」）走完整個流程：上傳 → 標出洩漏 → 透視 →
真的刪掉 → 下載乾淨的 PDF → 把下載的檔再丟回去檢查要是 0 → 下載報告；再試範例、乾淨檔與錯的檔案類型。"""
import os, tempfile
HERE = os.path.dirname(os.path.abspath(__file__))
S = os.path.join(HERE, "samples")


def wait_count(page, n=None):
    page.wait_for_function("!document.getElementById('out').hidden && document.getElementById('count').textContent !== ''", timeout=60000)
    if n is not None:
        page.wait_for_function(f"document.getElementById('count').textContent === '{n}'", timeout=60000)
    return int(page.text_content("#count"))


def check(page):
    log = []
    page.evaluate("window.__qaReady")
    page.wait_for_function("!document.getElementById('btnSample').disabled", timeout=120000)
    assert wait_count(page, 5) == 5, "打開頁面要自動跑範例，找到 5 處"
    page.wait_for_function("document.getElementById('status').textContent.includes('下面是範例')", timeout=60000)
    log.append("引擎載入後自動檢查範例：5 處")

    # 1. 自己的檔案：粗黑線劃掉的手機號碼
    page.set_input_files("#file", os.path.join(S, "04-marker-line.pdf"))
    assert wait_count(page, 1) == 1, "粗黑線樣本應找到 1 處"
    assert "0912-345-678" in page.text_content("#list"), "清單要列出框底下的字"
    page.wait_for_selector(".demo-hit", timeout=30000)
    assert page.locator(".demo-hit").count() == 1, "預覽上要有 1 個標示框"
    if page.get_attribute("#xray", "aria-pressed") != "true":
        page.click("#xray")
    assert page.get_attribute("#xray", "aria-pressed") == "true"
    if page.viewport_size["width"] > 760:
        assert page.locator(".demo-hit .see").first.is_visible(), "透視打開後要看得到框底下的字"
    page.click("#xray")
    assert page.get_attribute("#xray", "aria-pressed") == "false", "透視要能關掉"
    page.click("#xray")
    log.append("上傳 04-marker-line.pdf：找到 1 處，透視顯示 0912-345-678")

    # 2. 真的刪掉
    assert page.is_enabled("#btnFix")
    page.click("#btnFix")
    page.wait_for_function("!document.getElementById('done').hidden", timeout=60000)
    assert page.text_content("#count") == "0", "刪除後重新檢查要是 0"
    assert "刪掉了" in page.text_content("#done")
    page.wait_for_selector(".demo-hit.done", timeout=30000)
    assert page.locator(".demo-hit.done").count() == 1, "刪除後預覽的框要變成實線"
    with page.expect_download() as d:
        page.click("#btnPdf")
    dl = d.value
    assert dl.suggested_filename == "04-marker-line-redacted.pdf", dl.suggested_filename
    data = open(dl.path(), "rb").read()
    assert data[:5] == b"%PDF-" and len(data) > 500, "下載的應該是 PDF"
    import base64  # 用 pdf.js（另一套程式）在頁面裡讀下載的檔：祕密要不見、公開那行要在
    txt = page.evaluate("b => window.__pdfText(b)", base64.b64encode(data).decode())
    assert "0912-345-678" not in txt and "Public line stays readable." in txt, f"下載的檔用 pdf.js 讀：{txt[:80]}"
    log.append("pdf.js 讀下載的檔：祕密不見、公開文字還在")
    with page.expect_download() as d2:
        page.click("#btnReport")
    rep = open(d2.value.path(), encoding="utf-8").read()
    assert "刪除後重新檢查：0 處讀得到" in rep and "0912-345-678" in rep, "報告要有原本的洩漏和刪除後的結果"
    log.append(f"真的刪掉 → 0 處；下載 PDF {len(data)} 位元組與報告")

    # 3. 把下載的乾淨檔丟回去，要找不到東西
    tmp = os.path.join(tempfile.mkdtemp(), "again.pdf"); open(tmp, "wb").write(data)
    page.set_input_files("#file", tmp)
    page.wait_for_function("document.getElementById('status').textContent.includes('again.pdf') === false && document.getElementById('status').textContent.includes('檢查完成')", timeout=60000)
    assert page.text_content("#count") == "0", "下載的乾淨檔再檢查要是 0"
    assert page.is_disabled("#btnFix")
    log.append("下載的乾淨檔再檢查：0 處")

    # 4. 範例：5 處，只勾 3 處刪掉，剩 2 處
    page.click("#btnSample")
    assert wait_count(page, 5) == 5, "範例應有 5 處"
    page.wait_for_function("document.querySelectorAll('.demo-hit').length === 5", timeout=60000)
    page.uncheck("#f0"); page.uncheck("#f1")
    assert "3 處" in page.text_content("#btnFix")
    page.click("#btnFix")
    page.wait_for_function("!document.getElementById('done').hidden", timeout=60000)
    assert page.text_content("#count") == "2", "只刪 3 處，應剩 2 處"
    log.append("範例：5 處，只刪 3 處後剩 2 處")

    # 5. 真塗黑過的檔：0 處
    page.set_input_files("#file", os.path.join(S, "11-proper-redaction.pdf"))
    page.wait_for_function("document.getElementById('status').textContent.includes('11-proper')===false && document.getElementById('count').textContent==='0' && document.getElementById('status').textContent.includes('檢查完成')", timeout=60000)
    assert "沒找到假塗黑" in page.text_content("#verdict")
    log.append("真塗黑樣本：0 處，提醒掃描檔看不出來")

    # 6. 錯的檔案類型
    bad = os.path.join(tempfile.mkdtemp(), "notes.txt"); open(bad, "w").write("hello")
    page.set_input_files("#file", bad)
    assert "請選 PDF" in page.text_content("#err")
    log.append("非 PDF：提示請選 PDF")
    return log
