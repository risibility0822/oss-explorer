"""互動測試（oss.py qa／live 會呼叫 check(page)）：
1. 放進自己寫的兩篇 Markdown（不是範例），搜尋要找到、螢光標出、分類可篩；
2. 載入範例（本站 19 集），「覽器」在每兩個字一組找得到 17 篇，切換成照詞切變 0 篇；
3. 健檢表出現三列；4. 瀏覽器裡的召回率跟 Node 實測（lab/out/result-*.json）一模一樣；
5. 下載 site-search.zip，解開後直接打開 search.html 搜尋得到結果。"""
import json
import tempfile
import zipfile
from pathlib import Path

LAB = Path(__file__).resolve().parent

MD1 = """---
title: 颱風天的停班停課怎麼查
category: 生活
---
# 颱風天的停班停課怎麼查

各縣市政府會在晚上公布停班停課消息，建議直接看人事行政總處的網站。
"""
MD2 = """---
title: 用 Python 寫網頁爬蟲
tags: [程式, 教學]
---
requests 搭配 BeautifulSoup 可以抓取網頁內容，記得遵守 robots.txt。
"""


def _ready(page):
    page.wait_for_function("document.querySelector('#pk-preview input') && !document.querySelector('#pk-preview input').disabled", timeout=30000)


def _search(page, q):
    page.fill("#pk-preview input", q)
    page.wait_for_function("(q)=>document.querySelector('#pk-preview .esw-meta').textContent.includes('找到') && document.querySelector('#pk-preview input').value===q", arg=q, timeout=10000)
    page.wait_for_timeout(150)
    meta = page.text_content("#pk-preview .esw-meta")
    n = int(meta.split("找到 ")[1].split(" 篇")[0])
    return n, meta


def check(page):
    log = []
    page.wait_for_function("window.ESPacker && window.ESPacker.ready", timeout=20000)
    # 1. 自己的資料
    page.set_input_files("#pk-files", files=[
        {"name": "typhoon.md", "mimeType": "text/markdown", "buffer": MD1.encode()},
        {"name": "crawler.md", "mimeType": "text/markdown", "buffer": MD2.encode()},
    ])
    _ready(page)
    assert "2 篇" in page.text_content("#pk-stats"), f"統計不對：{page.text_content('#pk-stats')}"
    n, meta = _search(page, "停課")
    assert n == 1, f"自己的文章搜「停課」應找到 1 篇：{meta}"
    assert "颱風天" in page.text_content("#pk-preview ol"), "結果沒有颱風那篇"
    assert page.locator("#pk-preview mark").count() >= 1, "沒有螢光標出命中的字"
    n, meta = _search(page, "網頁爬")  # 跨詞片段
    assert n == 1, f"跨詞片段「網頁爬」應找到：{meta}"
    log.append("自己的 2 篇 Markdown：停課、網頁爬 都找到，有螢光標示")
    # 2. 範例
    page.click("#pk-sample")
    page.wait_for_function("document.getElementById('pk-stats').textContent.includes('19')", timeout=30000)
    _ready(page)
    n, meta = _search(page, "覽器")
    assert n == 17, f"每兩個字一組搜「覽器」應 17 篇：{meta}"
    chips = page.locator("#pk-preview .esw-chips button")
    assert chips.count() >= 3, "應該有分類篩選"
    chips.nth(1).click()
    page.wait_for_timeout(300)
    n2 = int(page.text_content("#pk-preview .esw-meta").split("找到 ")[1].split(" 篇")[0])
    assert 0 < n2 < n, f"分類篩選後應變少：{n2}"
    page.check("#demo input[value=words]")
    page.wait_for_function("document.getElementById('pk-status').textContent.includes('完成')", timeout=30000)
    _ready(page)
    nw, meta = _search(page, "覽器")
    assert nw == 0, f"照詞切搜「覽器」應 0 篇：{meta}"
    log.append(f"範例：覽器 每兩個字一組 {n} 篇、分類篩選後 {n2} 篇、照詞切 {nw} 篇")
    page.check("#demo input[value=bigrams]")
    page.wait_for_function("document.getElementById('pk-status').textContent.includes('完成')", timeout=30000)
    _ready(page)
    # 3. 健檢
    page.click("#pk-health")
    page.wait_for_selector("#pk-health-out table tbody tr:nth-child(3)", timeout=60000)
    rows = page.locator("#pk-health-out tbody tr").all_inner_texts()
    assert "100%" in rows[0], f"健檢第一列（每兩個字一組）應 100%：{rows}"
    log.append("健檢：" + " / ".join(r.replace("\t", " ").replace("\n", " ") for r in rows))
    # 4. 對答案：瀏覽器 vs Node
    queries = json.loads((LAB / "queries.json").read_text())
    for mode, cjk, android in (("words", "words", False), ("bigrams", "bigrams", False), ("words-android", "words", True)):
        node = json.loads((LAB / "out" / f"result-{mode}.json").read_text())["summary"]["sets"]
        got = page.evaluate("""async ([qs, cjk, android]) => {
          const docs = await (await fetch('sample-oss-explorer.json')).json();
          const P = window.ESPacker, idx = P.buildIndex(docs, cjk), out = {};
          for (const set of ['words','single','random']) {
            const r = await P.evaluate(idx, docs, qs.filter(q => q.set === set).map(q => q.q), android);
            out[set] = [r.truth, r.found];
          }
          return out; }""", [queries, cjk, android])
        for s, (t, f) in got.items():
            assert (t, f) == (node[s]["truthPairs"], node[s]["found"]), f"{mode}/{s} 瀏覽器 {f}/{t} ≠ Node {node[s]['found']}/{node[s]['truthPairs']}"
        log.append(f"對答案 {mode}：" + "、".join(f"{s} {f}/{t}" for s, (t, f) in got.items()) + "（與 Node 相同）")
    # 5. 下載並打開帶走的包
    page.fill("#pk-site", "測試站")
    with page.expect_download(timeout=30000) as dl:
        page.click("#pk-download")
    d = dl.value
    assert d.suggested_filename == "site-search.zip"
    tmp = Path(tempfile.mkdtemp())
    zp = tmp / "site-search.zip"
    d.save_as(zp)
    with zipfile.ZipFile(zp) as z:
        names = sorted(z.namelist())
        assert z.testzip() is None, "zip 壞了"
        z.extractall(tmp)
    for need in ("search/search.html", "search/index.ndjson.gz", "search/es-widget.js", "search/embed.html", "search/README.txt", "search/LICENSE-edge-search.txt"):
        assert need in names, f"zip 少了 {need}：{names}"
    p2 = page.context.new_page()
    try:
        p2.goto((tmp / "search" / "search.html").as_uri())
        assert "測試站" in p2.title()
        p2.wait_for_function("document.querySelector('#site-search input') && !document.querySelector('#site-search input').disabled", timeout=20000)
        p2.fill("#site-search input", "授權")
        p2.wait_for_function("document.querySelector('#site-search .esw-meta').textContent.includes('找到')", timeout=10000)
        meta = p2.text_content("#site-search .esw-meta")
        assert "找到 19 篇" in meta, f"帶走的 search.html 搜「授權」應 19 篇：{meta}"
    finally:
        p2.close()
    log.append(f"下載 site-search.zip（{zp.stat().st_size} bytes，{len(names)} 個檔），離線打開 search.html 搜「授權」：{meta}")
    return log
