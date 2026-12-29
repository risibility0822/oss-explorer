"""互動測試：三個範例 → 讀回下載的 Word（圖、尺寸、橫放頁、表格、字型）→ 自己的文件（貼上、清單裡的圖、改排法、改顏色、紙張）→ 幫我修 → 公司範本 → 壞輸入。"""
import io, re, tempfile, zipfile
from pathlib import Path
TMP = Path(tempfile.mkdtemp())
def idle(p, t=60000): p.wait_for_timeout(80); p.wait_for_function("window.WD && WD.W && !WD.busy", timeout=t); p.wait_for_timeout(60)
def say(p): return p.inner_text("#wd-say")
def dl(p, sel):
    with p.expect_download(timeout=30000) as d: p.click(sel)
    f = TMP / f"{len(list(TMP.iterdir()))}-{d.value.suggested_filename}"; d.value.save_as(f); return f
def word(p):
    z = zipfile.ZipFile(dl(p, "#wd-docx")); assert z.testzip() is None
    return z, z.read("word/document.xml").decode(), z.read("word/styles.xml").decode()
def pngs(z): return [n for n in z.namelist() if n.startswith("word/media/") and z.read(n)[:4] == b"\x89PNG"]
def put(p, text): p.fill("#wd-in", text); idle(p)
def check(page):
    log = []; page.evaluate("() => window.__qaReady"); idle(page)
    page.click("[data-eg=sop]"); idle(page); assert "3 張圖都畫好了" in say(page), say(page)
    z, x, s = word(page); assert len(pngs(z)) == 3 and "flowchart" not in x and 'w:orient="landscape"' in x and "<w:tbl>" in x and "@@SECT" not in x and "採購與付款作業說明" in x and "Microsoft JhengHei" in s
    d = page.evaluate("WD.D.map(d => [d.w * d.k, d.h * d.k])"); e = re.findall(r'<wp:extent cx="(\d+)" cy="(\d+)"', x); assert all(abs(int(a) / 9525 - w) < 1 and abs(int(b) / 9525 - h) < 1 for (a, b), (w, h) in zip(e, d)), (e, d)
    log.append("作業說明：3 張圖都在 Word 裡而且尺寸相符，組織圖自成橫放頁，表格和中文字型都在")
    n = page.frame_locator("#wd-paper-view").locator("img.wd").count(); assert n == 3; page.frame_locator("#wd-paper-view").locator("img.wd").first.click(); assert page.locator("#wd-list li.on").count() == 1
    page.click("[data-eg=spec]"); idle(page); assert page.evaluate("WD.D.map(d => d.type).join()") == "sequence,er,state"; z = zipfile.ZipFile(dl(page, "#wd-zip")); assert len(z.namelist()) == 3; b = dl(page, "#wd-list [data-do=png]").read_bytes(); assert b[:4] == b"\x89PNG"; log.append("系統設計：循序圖、資料表、狀態圖；圖片 zip 和單張 PNG 都能存")
    page.click("[data-eg=oops]"); idle(page); assert "2 張圖的語法有錯" in say(page); page.locator("[data-do=jump]").first.click(); assert "信箱或電話" in page.evaluate("(t => t.value.slice(t.selectionStart, t.selectionEnd))(document.querySelector('#wd-in'))")
    z, x, s = word(page); assert len(pngs(z)) == 1 and "sequenceDiagram" in x and "原始碼留在原位" in say(page)
    page.locator("#wd-list [data-do=mend]").first.click(); idle(page); assert "1 張圖的語法有錯" in say(page); page.click("#wd-mendall"); page.wait_for_timeout(300); idle(page); assert page.is_hidden("#wd-mendall")
    page.click("#wd-zoom"); assert "縮回" in page.inner_text("#wd-zoom"); page.click("#wd-zoom")
    assert "3 張圖都畫好了" in say(page) and '"收到申請 (信箱或電話)"' in page.input_value("#wd-in"); z, x, s = word(page); assert len(pngs(z)) == 3; log.append("AI 寫錯的：指出第幾行，單張修、一次全修都好")
    wide = "graph TD\n" + "\n".join(f"  R[總部] --> D{i}[第 {i} 處]\n" + "\n".join(f"  D{i} --> T{i}{j}[小組 {i}-{j}]" for j in range(4)) for i in range(7))
    put(page, f"# 我的報告\n\n前言 $E=mc^2$ 。\n\n1. 步驟一\n\n   ```mermaid\n   graph LR\n     甲 --> 乙\n   ```\n\n2. 步驟二\n\n```\nflowchart TD\n  X[沒寫語言] --> Y\n```\n\n## 很寬的圖\n\n```mermaid\n{wide}\n```\n\n![外部](https://example.com/a.png)\n\n<script>parent.HACK=1</script><img src=x onerror=\"parent.HACK=1\">\n\n```python\nprint(1)\n```\n\n| 甲 | 乙 |\n|---|---|\n| 上<br>下 | 二 |\n")
    assert page.evaluate("WD.D.length") == 3 and page.evaluate("window.HACK") is None, say(page); f = dl(page, "#wd-docx"); assert "我的報告" in f.name; x = zipfile.ZipFile(f).read("word/document.xml").decode(); assert "<w:br" in x and "m:oMath" in x and "print" in x and "外部圖片沒放進去" in say(page), say(page)
    k = page.evaluate("WD.D[2].pt"); assert (k < 7) == ("太小" in page.inner_text("#wd-list [data-i='2']")); log.append(f"自己的文件：清單裡的圖、沒標語言的圖、公式、程式碼都對；36 格的組織圖 {k:.1f} pt，有提醒；原始 HTML 不會執行")
    page.select_option("#wd-list [data-i='1'] select", "land"); idle(page); assert page.evaluate("WD.D[1].land") is True; page.select_option("#wd-list [data-i='1'] select", "port"); idle(page); assert page.evaluate("WD.D[1].land") is False
    a = page.evaluate("WD.D[0].png.size"); page.select_option("#wd-ink", "blue"); idle(page); assert page.evaluate("WD.D[0].png.size") != a; page.select_option("#wd-paper", "letter"); idle(page); z, x, s = word(page); assert 'w:w="12240"' in x
    page.check("#wd-src"); z, x, s = word(page); assert "附錄：圖的原始碼" in x and "沒寫語言" in x; page.uncheck("#wd-src"); page.select_option("#wd-paper", "a4"); idle(page); page.select_option("#wd-ink", "pele"); idle(page)
    b = io.BytesIO(); W = 'xmlns:w="http://schemas.openxmlformats.org/wordprocessingml/2006/main"'
    with zipfile.ZipFile(b, "w") as t:
        t.writestr("[Content_Types].xml", '<Types xmlns="http://schemas.openxmlformats.org/package/2006/content-types"><Default Extension="rels" ContentType="application/vnd.openxmlformats-package.relationships+xml"/><Default Extension="xml" ContentType="application/xml"/><Override PartName="/word/document.xml" ContentType="application/vnd.openxmlformats-officedocument.wordprocessingml.document.main+xml"/><Override PartName="/word/styles.xml" ContentType="application/vnd.openxmlformats-officedocument.wordprocessingml.styles+xml"/></Types>')
        t.writestr("_rels/.rels", '<Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships"><Relationship Id="rId1" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/officeDocument" Target="word/document.xml"/></Relationships>')
        t.writestr("word/_rels/document.xml.rels", '<Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships"><Relationship Id="rId1" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/styles" Target="styles.xml"/></Relationships>')
        t.writestr("word/styles.xml", f'<w:styles {W}><w:style w:type="paragraph" w:styleId="Heading1"><w:name w:val="heading 1"/><w:rPr><w:color w:val="C0392B"/></w:rPr></w:style></w:styles>')
        t.writestr("word/document.xml", f'<w:document {W}><w:body><w:p/><w:sectPr><w:pgSz w:w="11906" w:h="16838"/><w:pgMar w:top="1000" w:right="2200" w:bottom="1000" w:left="2200" w:header="500" w:footer="500" w:gutter="0"/></w:sectPr></w:body></w:document>')
    page.set_input_files("#wd-tpl", {"name": "公司.docx", "mimeType": "application/octet-stream", "buffer": b.getvalue()}); idle(page); assert "公司.docx" in page.inner_text("#wd-tplname") and page.is_disabled("#wd-paper"); z, x, s = word(page); assert 'w:left="2200"' in x and "C0392B" in s and 'w:styleId="Table"' in s; page.click("#wd-untpl"); idle(page); log.append("換排法、顏色、紙張、附原始碼、套公司範本（邊界和標題顏色）都有進 Word")
    # 審查抓到的：邊界不對稱的範本＋橫放圖、深層清單的寬圖、{.mermaid}、註腳裡的圖、方框裡的方括號
    page.set_input_files("#wd-tpl", {"name": "公司.docx", "mimeType": "application/octet-stream", "buffer": b.getvalue()}); idle(page); put(page, "# 寬\n\n```{.mermaid}\ngraph TD\n" + "\n".join(f"  R[總部] --> D{i}[第 {i} 分公司]" for i in range(14)) + "\n```\n"); page.select_option("#wd-list select", "land"); idle(page); z, x, s = word(page)
    assert 'w:orient="landscape"' in x and max(int(a) / 635 for a in re.findall(r'<wp:extent cx="(\d+)"', x)) <= 16838 - 4400 + 2, x; page.click("#wd-untpl"); idle(page)
    put(page, "1. 甲\n\n   - 乙\n\n     1. 丙\n\n        ```mermaid\n        gantt\n          dateFormat YYYY-MM-DD\n          section 一\n          很長的工作名稱 :a, 2027-01-01, 30d\n        ```\n"); assert page.evaluate("WD.D[0].w * WD.D[0].k") <= 602 - 144, page.evaluate("WD.D[0].w")
    put(page, "字[^1]\n\n```{.mermaid}\ngraph LR\n  A[第一行\\n第二行] --> B[陣列 arr[0]]\n```\n\n[^1]: 註\n\n    ```mermaid\n    graph LR\n      A --> B\n    ```\n"); assert "1 張圖的語法有錯" in say(page) and "另有 1 張在註腳" in say(page), say(page); page.click("#wd-mendall"); idle(page); assert "1 張圖都畫好了" in say(page), say(page); log.append("邊界不對稱的範本、深層清單、{.mermaid}、註腳、方框裡的方括號都對")
    page.set_input_files("#wd-tpl", {"name": "x.docx", "mimeType": "application/octet-stream", "buffer": b"nope"}); page.wait_for_timeout(200); assert "讀不懂這個範本" in say(page)
    for n, data, want in (("a.docx", b"PK\x03\x04", "這是 Word 檔"), ("a.md", b"a\0b", "不是文字檔")): page.set_input_files("#wd-file", {"name": n, "mimeType": "application/octet-stream", "buffer": data}); page.wait_for_timeout(150); assert want in say(page), say(page)
    page.set_input_files("#wd-file", {"name": "my.md", "mimeType": "text/markdown", "buffer": "```markdown\n# 整份包起來\n\n文字\n```".encode()}); idle(page); assert "沒有 Mermaid 圖" in say(page) and page.is_enabled("#wd-docx") and page.is_disabled("#wd-zip")
    page.click("#wd-clear"); idle(page); assert "先貼上" in say(page) and page.is_disabled("#wd-docx"); page.click("[data-eg=sop]"); idle(page); log.append("壞範本、Word 檔、二進位檔、空白、沒有圖的文件都有說明")
    return log
