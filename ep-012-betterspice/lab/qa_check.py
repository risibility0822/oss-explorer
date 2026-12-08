"""第 012 集互動測試：BetterSPICE 的 WebAssembly 引擎在頁面裡真的有算（每次滑桿變動都重算、點數跟 lab 一致），
頁面算出的「兩邊最大差距」跟 lab/out/compare.json（Node 裡同一份引擎＋ngspice 47）一致；三種電路、每個數值、整流的兩種時間步都走一遍。"""
import json, os

HERE = os.path.dirname(os.path.abspath(__file__))


def check(page):
    log = []
    page.wait_for_function("window.__demoState && window.__demoState.points > 0", timeout=60000)
    lab = json.load(open(os.path.join(HERE, "out", "compare.json")))["results"]
    by = {}
    for r in lab:
        by.setdefault(r["circuit"], []).append(r)
    worst = 0.0
    for c in ["rc", "rect", "lc"]:
        page.click(f"#demo .demo-tabs button[data-c='{c}']")
        assert page.get_attribute(f"#demo .demo-tabs button[data-c='{c}']", "aria-pressed") == "true"
        steps = [("rect", "0.0002"), ("rectfine", "0.00005")] if c == "rect" else [(c, None)]
        assert page.is_visible("#demoStep") == (c == "rect"), "時間步切換只在整流電路出現"
        for key, ms in steps:
            if ms:
                page.click(f"#demoStep button[data-ms='{ms}']")
            rows = by[key]
            n = int(page.get_attribute("#demoVal", "max")) + 1
            assert n == len(rows), f"{key} 滑桿應有 {len(rows)} 格，實際 {n}"
            for i, row in enumerate(rows):
                page.fill("#demoVal", str(i))
                page.dispatch_event("#demoVal", "input")
                st = page.evaluate("({...window.__demoState})")
                assert st["circuit"] == key and abs(st["value"] - row["value"]) < 1e-12, f"{key} 第 {i} 格狀態不對：{st}"
                assert st["points"] == row["bsPoints"], f"{key} {row['value']}：瀏覽器算了 {st['points']} 點，lab 是 {row['bsPoints']}"
                d = abs(st["errPct"] - row["maxErrGridPct"])
                worst = max(worst, d)
                assert d < 0.002, f"{key} {row['value']}：頁面差距 {st['errPct']:.4f}% 跟 lab {row['maxErrGridPct']:.4f}% 不一致"
                n_poly = page.evaluate("document.querySelectorAll('#demoSvg polyline').length")
                assert n_poly == 2, "示波器上應該有兩條線"
            log.append(f"{key}：{len(rows)} 個數值，瀏覽器點數與差距都跟 lab 一致")
    # 整流 0.2 ms 的最差那格要看得出差距、0.05 ms 要幾乎重疊
    page.click("#demo .demo-tabs button[data-c='rect']")
    page.click("#demoStep button[data-ms='0.0002']")
    page.fill("#demoVal", "2"); page.dispatch_event("#demoVal", "input")
    coarse = page.evaluate("window.__demoState.errPct")
    page.click("#demoStep button[data-ms='0.00005']")
    fine = page.evaluate("window.__demoState.errPct")
    assert coarse > 0.5 and fine < 0.001, f"整流 100 µF：0.2 ms 應 >0.5%、0.05 ms 應 <0.001%，實際 {coarse}、{fine}"
    txt = page.text_content("#demoX")
    assert " V" in txt and "ngspice" in txt, f"整流要顯示漣波：{txt}"
    log.append(f"整流 100 µF：每格 0.2 ms 差 {coarse:.3f}%，0.05 ms 差 {fine:.4f}%；漣波欄 {txt}")
    log.append(f"頁面與 lab 的差距最多相差 {worst:.5f} 個百分點")
    assert "引擎已載入" in page.text_content("#demoStatus")
    return log
