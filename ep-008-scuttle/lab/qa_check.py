"""第 008 集互動測試：scuttle 的 WebAssembly 真的能封存、四種開法的結果都對、範例切換、速度量測、機制圖步驟。"""


def _try(page, key):
    page.click(f"#demo [data-try={key}]")
    page.wait_for_function(f"document.getElementById('demoOut').dataset.last==='{key}'", timeout=10000)
    return page.evaluate("({st:document.getElementById('demoOut').dataset.st,t:document.getElementById('demoOut').textContent,code:(document.querySelector('#demoOut code')||{}).textContent||''})")


def check(page):
    log = []
    page.evaluate("window.__qaReady")
    page.wait_for_function("!document.getElementById('demoSeal').disabled", timeout=60000)
    k = page.evaluate("window.__demo.keys")
    assert k["pubLen"] == 1216 and k["seedLen"] == 32, f"金鑰大小不對：{k['pubLen']}／{k['seedLen']}"
    assert page.text_content("#demoPubLen").strip() == "1,216"
    log.append("WASM 載入，公開金鑰 1,216 bytes、種子 32 bytes")

    # 載入後會自動封存第 1 筆（預設範例）
    page.wait_for_function("window.__demo.rows.length===1", timeout=10000)
    r = page.evaluate("window.__demo.rows[0]")
    assert r["leafLen"] == 1168, f"封套應為 1168 bytes：{r['leafLen']}"
    assert page.locator("#demoRows tr").count() == 1 and page.is_visible("#demoAct")
    plain = page.input_value("#demoText")
    assert plain[:10] not in bytes.fromhex(r["ct"]).decode("latin-1"), "密文裡看得到原文"
    assert "已經先替你封好" in page.text_content("#demoOut")
    log.append(f"自動封存第 1 筆：原文 {r['ptLen']} → 密文 {r['ctLen']} ＋ 封套 {r['leafLen']}")

    # 四種開法
    a = _try(page, "pub");   assert a["st"] == "fail" and "32" in a["t"], f"公開金鑰不該打得開：{a}"
    b = _try(page, "other"); assert b["st"] == "fail" and "will not open" in b["t"], f"別的私鑰不該打得開：{b}"
    g = _try(page, "flip");  assert g["st"] == "fail" and "will not open" in g["code"] and "keyring does not hold" not in g["code"], f"改過的密文不該打得開：{g}"
    c = _try(page, "move");  assert c["st"] == "fail" and "will not open" in c["t"], f"搬到別的客戶不該打得開：{c}"
    d = _try(page, "vault"); assert d["st"] == "ok" and "A1029" in d["t"], f"真正的種子應該打得開：{d}"
    log.append("公開金鑰／別人的種子／改 1 byte／改客戶編號都打不開；真種子讀回原文")

    # 換範例：長對話，壓縮後密文比原文小
    page.click("#demo [data-sample='2']")
    assert page.get_attribute("#demo [data-sample='2']", "aria-pressed") == "true"
    page.click("#demoSeal")
    page.wait_for_function("window.__demo.rows.length===2", timeout=10000)
    r2 = page.evaluate("window.__demo.rows[1]")
    assert r2["ctLen"] < r2["ptLen"], f"長對話壓縮後應變小：{r2['ptLen']} → {r2['ctLen']}"
    e = _try(page, "vault"); assert e["st"] == "ok" and "#20" in e["t"], "長對話讀不回來"
    log.append(f"長對話：{r2['ptLen']} → {r2['ctLen']}（壓縮後更小），讀回正常")

    # 自己輸入（含中文）
    page.fill("#demoText", "測試：自己打的字 🔐")
    page.click("#demoSeal")
    page.wait_for_function("window.__demo.rows.length===3", timeout=10000)
    f = _try(page, "vault"); assert "自己打的字 🔐" in f["t"], f"自訂文字讀回不一致：{f['t']}"
    log.append("自訂中文＋emoji 封存讀回一致")

    # 速度量測
    page.click("#demoBench")
    page.wait_for_function("window.__bench && window.__bench.ok", timeout=60000)
    bn = page.evaluate("window.__bench")
    assert 0 < bn["seal"] < 200 and 0 < bn["open"] < 200, f"速度不合理：{bn}"
    log.append(f"瀏覽器速度：封 {bn['seal']:.2f} ms、拆 {bn['open']:.2f} ms")

    # 機制圖
    assert page.text_content("#mPos").strip() == "1 / 4"
    assert page.evaluate("document.querySelector('#mechSvg [data-only]').classList.contains('off')") is False
    page.click("#mNext")
    assert page.evaluate("document.querySelector('#mechSvg [data-only]').classList.contains('off')") is True, "第 2 步黑盒子要消失"
    page.evaluate("window.__mech.go(4)")
    assert page.evaluate("document.querySelectorAll('#mechSvg .st.off').length") == 1, "最後一步只有黑盒子是隱藏的"
    page.evaluate("window.__mech.go(1)")
    log.append("機制圖 1/4 起始、黑盒子只在第 1 步、步驟正常")
    return log
