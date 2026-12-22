"""互動測試：1. 範例有 5 個太細；2. 自動找最小字高；3. 自己的名單、缺字、超出繡框；4. 選項；5. ZIP 內容；6. 單檔；7. 空名單與壞字型。"""
import csv, io, struct, tempfile, zipfile
from pathlib import Path

LAB = Path(__file__).resolve().parent


def idle(p):
    p.wait_for_function("window.NM && !NM.busy && !document.getElementById('nm-fix').disabled", timeout=90000)


def states(p):
    return p.evaluate("[...document.querySelectorAll('#nm-list button')].map(b=>b.dataset.st)")


def fill(p, t):
    p.fill("#nm-names", t); idle(p)


def dl(p, sel):
    with p.expect_download(timeout=60000) as d:
        p.click(sel)
    f = Path(tempfile.mkdtemp()) / d.value.suggested_filename
    d.value.save_as(f)
    return f


def check(page):
    log = []
    page.evaluate("() => window.__qaReady"); idle(page)
    page.click("#nm-sample"); idle(page)
    s = states(page)
    assert len(s) == 8 and s.count("thin") == 5, s
    page.click("#nm-fix"); idle(page)
    s = states(page); v = float(page.input_value("#nm-size"))
    assert s.count("ok") == 8 and 11 <= v <= 14, (s, v)
    log.append(f"範例 8 個名字：5 個太細，自動放大到字級 {v} 後全部過關（{page.inner_text('#nm-verdict')}）")
    fill(page, "翁\n蘇"); page.evaluate("()=>{const s=document.getElementById('nm-size');s.value=10;s.dispatchEvent(new Event('input'))}"); idle(page)
    page.click("#nm-fix"); idle(page)
    assert states(page) == ["ok", "ok"], (states(page), page.input_value("#nm-size"))
    log.append(f"翁＋蘇：放大後重查，字級 {page.input_value('#nm-size')} 兩個都過關")
    # 自己的名單：缺字、超出繡框、特殊字元、空白行
    fill(page, "吳柏翰\n\n  𠮷田\nAlexander-Johnson\n=1+1/蔡\n")
    s = states(page)
    assert s == ["ok", "no", "no", "ok"], s
    assert "𠮷" in page.inner_text("#nm-list button:nth-child(2) small")
    page.select_option("#nm-hoop", "260x160"); idle(page)
    assert states(page) == ["ok", "no", "ok", "ok"], states(page)
    log.append("自己的名單：缺字的擋下來；太寬的換大繡框就放得下")
    page.click("#nm-list button:nth-child(3)")
    assert "Alexander" in page.inner_text("#nm-info")
    page.click("#nm-play"); page.wait_for_function("NM.drawn === NM.rows[NM.sel].d.pts.length/2", timeout=9000)
    a = page.evaluate("NM.rows[0].d.stitches"); page.select_option("#nm-fabric", "pile"); idle(page)
    b = page.evaluate("NM.rows[0].d.stitches"); assert b > a, (a, b)
    page.click("#nm-threads button:nth-child(4)"); assert page.evaluate("NM.color") == "#0e1f7c"
    log.append(f"再繡一次、換布料（{a} → {b} 針）、換線色都有作用")
    page.select_option("#nm-fmt", "dst")
    z = zipfile.ZipFile(dl(page, "#nm-zip")); assert z.testzip() is None
    n = z.namelist(); assert n == ["01-吳柏翰.dst", "03-Alexander-Johnson.dst", "04-=1+1_蔡.dst", "製作單.csv"], n
    d = z.read(n[0]); assert d[:3] == b"LA:" and int(d[23:30].decode()) > b, d[:40]
    rows = list(csv.reader(io.StringIO(z.read("製作單.csv").decode("utf-8-sig")))); assert len(rows) == 5 and int(rows[1][4]) == b and rows[4][1].startswith("'="), rows
    page.select_option("#nm-fmt", "pes"); page.check("#nm-plain"); page.click("#nm-list button:nth-child(1)")
    f = dl(page, "#nm-one"); assert f.name == "01.pes" and f.read_bytes()[:4] == b"#PES"
    log.append("ZIP：3 個 DST＋製作單，內容正確；單獨下載 01.pes")
    page.set_input_files("#nm-own", str(LAB / "README.md")); page.wait_for_function("document.getElementById('nm-fontmsg').textContent.includes('不是')")
    fill(page, ""); assert page.is_disabled("#nm-zip") and "名單" in page.inner_text("#nm-verdict")
    log.append("壞字型檔、空名單都有說明")
    page.uncheck("#nm-plain"); page.select_option("#nm-fabric", "standard"); page.select_option("#nm-hoop", "100x100"); page.click("#nm-threads button:nth-child(1)"); page.click("#nm-sample"); idle(page)
    return log
