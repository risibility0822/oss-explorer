"""互動測試（oss.py qa／live 會呼叫 check(page)）：
1. 上傳自己寫的 Markdown（不是範例），問問題，證據包要找到那一段；
2. 載入虛構年報，按範例問題，點頁碼看原頁面，取消勾選，下載 .md 並檢查內容，複製；
3. 中文問題要出現提醒；4. 三欄公報讀得進來。"""
from pathlib import Path

MD = """# Team handbook

## Holidays
Everyone gets 25 paid holidays per year. Unused holidays expire on 31 March.

## Laptops
The company replaces laptops every four years. Broken screens are repaired by the IT desk on floor 3.

## Expenses
Taxi rides after 22:00 are reimbursed without approval up to 40 euros.
"""


def _wait_doc(page, name):
    page.wait_for_function("(n)=>document.getElementById('docName').textContent===n && !document.getElementById('docBox').hidden", arg=name, timeout=60000)


def _wait_pack(page, q):
    page.wait_for_function("(q)=>window.__pack() && window.__pack().query===q && document.getElementById('out').value.includes(q)", arg=q, timeout=20000)


def check(page):
    log = []
    page.evaluate("window.__qaReady")
    page.wait_for_function("document.getElementById('status').textContent.includes('準備好了')", timeout=90000)
    # 1. 自己的資料
    page.set_input_files("#file", files=[{"name": "handbook.md", "mimeType": "text/markdown", "buffer": MD.encode()}])
    _wait_doc(page, "handbook.md")
    facts = page.text_content("#docFacts")
    assert "段" in facts and "token" in facts, f"文件摘要不對：{facts}"
    page.fill("#q", "taxi reimbursed")
    page.press("#q", "Enter")
    _wait_pack(page, "taxi reimbursed")
    out = page.input_value("#out")
    assert "40 euros" in out and "Expenses" in out, f"自己的文件沒找到報帳那段：{out[:300]}"
    assert page.locator("#list .demo-pg").first.is_disabled(), "Markdown 沒有原頁面，頁碼按鈕應停用"
    log.append(f"自己的 Markdown：{facts}；問 taxi reimbursed 找到 Expenses 段")
    # 2. 範例年報
    page.click("#btnSampleA")
    _wait_doc(page, "northwind-annual-report-2025.pdf")
    assert not page.locator("#chips").is_hidden(), "範例問題沒出現"
    page.click("#chips .demo-chip >> nth=0")
    q = "How much was spent on property, plant and equipment in 2025?"
    _wait_pack(page, q)
    out = page.input_value("#out")
    assert "36.7 million" in out and "〔第 " in out, f"證據包缺答案段或頁碼：{out[:400]}"
    assert "請只根據下面的摘錄回答" in out, "預設要附給 AI 的指示"
    n0 = int(page.text_content("#sumN"))
    tok0 = int(page.text_content("#sumTok").replace(",", ""))
    assert 3 <= n0 <= 40 and 0 < tok0 <= 1000, f"段數或 token 不合理：{n0} 段 {tok0} token"
    # 點頁碼：畫出原頁面，框要有顏色
    btn = page.locator("#list .demo-item .demo-pg").first
    btn.click()
    page.wait_for_function("!document.getElementById('preview').hidden && document.getElementById('pageCanvas').width>100", timeout=10000)
    px = page.evaluate("""()=>{const c=document.getElementById('pageCanvas'),d=c.getContext('2d').getImageData(0,0,c.width,c.height).data;
      let white=0,dark=0,color=0;for(let i=0;i<d.length;i+=16){const r=d[i],g=d[i+1],b=d[i+2];if(r>245&&g>245&&b>245)white++;else if(r<90&&g<90&&b<90)dark++;else if(Math.max(r,g,b)-Math.min(r,g,b)>60)color++}
      return {white,dark,color,w:c.width,h:c.height}}""")
    assert px["white"] > px["dark"] > 0 and px["color"] > 50, f"原頁面預覽不像有字有框的頁面：{px}"
    assert "第" in page.text_content("#previewCap")
    log.append(f"範例年報：{n0} 段、{tok0} token，含 36.7 million；點頁碼畫出 {px['w']}×{px['h']} 的頁面與螢光框")
    # 取消勾選一段
    page.locator("#list .demo-item input[type=checkbox]").first.uncheck()
    n1 = int(page.text_content("#sumN"))
    assert n1 == n0 - 1, f"取消勾選後段數應少 1：{n0}→{n1}"
    # 換上限：500 token 要更少
    page.select_option("#budget", "500")
    page.wait_for_function("(t)=>{const v=+document.getElementById('sumTok').textContent.replace(/,/g,'');return v>0&&v<=500}", arg=tok0, timeout=10000)
    # 下載
    with page.expect_download() as d:
        page.click("#btnDl")
    dl = d.value
    text = Path(dl.path()).read_text(encoding="utf-8")
    assert dl.suggested_filename.startswith("evidence-pack-northwind") and dl.suggested_filename.endswith(".md"), dl.suggested_filename
    assert text.startswith("# 證據包：") and "〔第 " in text and "northwind-annual-report-2025.pdf" in text, f"下載內容不對：{text[:200]}"
    page.click("#btnCopy")
    page.wait_for_function("document.getElementById('copied').textContent.length>0", timeout=5000)
    log.append(f"取消勾選 {n0}→{n1} 段；上限 500 後 {page.text_content('#sumTok')} token；下載 {dl.suggested_filename}（{len(text)} 字）；複製有回應")
    # 3. 中文提醒
    page.fill("#q", "押金")
    page.click("#btnAsk")
    page.wait_for_function("!document.getElementById('err').hidden && document.getElementById('err').textContent.includes('中文')", timeout=10000)
    log.append("中文問題出現切詞提醒")
    # 4. 三欄公報
    page.click("#btnSampleB")
    _wait_doc(page, "federal-register-2020-17221.pdf")
    facts = page.text_content("#docFacts")
    assert facts.startswith("15 頁") and "455 段" in facts, f"三欄公報摘要不對：{facts}"
    page.click("#chips .demo-chip >> nth=0")
    _wait_pack(page, "When must comments be received?")
    assert "September 21" in page.input_value("#out"), "公報證據包應含截止日"
    log.append(f"三欄公報：{facts}")
    # 收尾：回到年報狀態，讓截圖有內容
    page.click("#btnSampleA")
    _wait_doc(page, "northwind-annual-report-2025.pdf")
    page.click("#chips .demo-chip >> nth=1")
    _wait_pack(page, "Revenue from Germany")
    return log
