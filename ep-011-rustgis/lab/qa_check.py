"""第 011 集互動測試：7 個投影按鈕都會換成本集資料夾裡 RustGIS 畫的圖（真的載入成功），
比例尺與數字跟 lab/out/measure.json 一致；猜猜看滑桿與「看答案」會顯示真實比例並切到 Equal Earth。"""
import json, os

HERE = os.path.dirname(os.path.abspath(__file__))
FILES = ["mercator", "equirectangular", "robinson", "winkelTripel", "equalEarth", "mollweide", "globe"]


def check(page):
    log = []
    m = json.load(open(os.path.join(HERE, "out", "measure.json")))["projections"]
    for i, f in enumerate(FILES):
        page.click(f"#demo .demo-proj button[data-p='{i}']")
        page.wait_for_function(
            "f => document.getElementById('demoImg').src.endsWith(`maps/${f}.webp`) && document.getElementById('demoImg').complete && document.getElementById('demoImg').naturalWidth>0",
            arg=f, timeout=10000)
        st = page.evaluate("({...window.__demoState})")
        assert st["f"] == f, f"按第 {i} 個按鈕應該換成 {f}：{st}"
        assert page.get_attribute(f"#demo .demo-proj button[data-p='{i}']", "aria-pressed") == "true"
        assert page.evaluate("document.getElementById('demoImg').naturalWidth") == 1200, f"{f} 的圖沒載入"
        pct = page.text_content("#demoPct")
        if f in m:
            want = round(m[f]["greenland_over_africa_on_map"] * 100, 1)
            assert abs(st["r"] - want) < 0.051, f"{f} 頁面數字 {st['r']} 跟 measure.json {want} 不一致"
            assert pct == f"{st['r']:.1f}%", f"{f} 大字應該顯示 {st['r']:.1f}%，實際 {pct}"
            w = page.evaluate("parseFloat(document.getElementById('demoBar').style.width)")
            assert w > 0, f"{f} 長條寬度應該 > 0"
            log.append(f"{f}：圖上格陵蘭／非洲 {pct}，長條 {w:.1f}%")
        else:
            assert pct == "—", "地球儀不應該顯示比例"
            log.append(f"{f}：不比較（顯示 —）")
    # 墨卡托的長條要比 Equal Earth 長很多
    page.click("#demo .demo-proj button[data-p='0']")
    w0 = page.evaluate("parseFloat(document.getElementById('demoBar').style.width)")
    page.click("#demo .demo-proj button[data-p='4']")
    w4 = page.evaluate("parseFloat(document.getElementById('demoBar').style.width)")
    assert w0 > 10 * w4, f"墨卡托長條 {w0} 應該是 Equal Earth {w4} 的 10 倍以上"
    # 猜猜看
    page.fill("#demoGuess", "60")
    assert page.text_content("#demoGuessOut") == "60%", "滑桿數字沒更新"
    page.click("#demo .demo-proj button[data-p='0']")
    page.click("#demoReveal")
    ans = page.text_content("#demoAns")
    assert "7.4%" in ans and "8.1 倍" in ans, f"答案應該寫真實 7.4% 與『是真實的 8.1 倍』：{ans}"
    assert page.evaluate("window.__demoState.f") == "equalEarth", "看答案後應該切到 Equal Earth"
    log.append(f"猜 60% → {ans[:40]}…；已切到 Equal Earth")
    return log
