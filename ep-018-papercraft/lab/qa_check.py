"""互動測試（oss.py qa／live 會呼叫 check(page)）：
1. 用自己的資料：換成「海邊」主題、打祝福語與收件人、直式 9:16，做卡片，確認舞台的設定真的換了；
2. 下載 PNG，檢查是 PNG 且尺寸是直式；
3. 下載影片（?qa 模式：小尺寸、2 秒，省時間），檢查是 MP4／WebM、有聲音軌（翻紙聲數量 > 0）；
4. 複製分享連結，用連結重開，設定要還原；
5. 載入範例（冬日小鎮）。"""
from pathlib import Path


def check(page):
    log = []
    url = page.url.split("#")[0].split("?")[0]
    page.goto(url + "?qa")
    page.wait_for_selector("#btnBuild")
    # 1. 自己的資料
    page.click(".demo-chip[data-theme=seaside]")
    page.fill("#msg", "畢業快樂！夏天見")
    page.fill("#to", "Mia")
    page.select_option("#fmt", "v")
    page.select_option("#mood", "golden")
    page.click("#btnBuild")
    page.wait_for_function("!document.getElementById('btnVideo').disabled && document.getElementById('status').textContent.includes('卡片做好了')", timeout=180000)
    card = page.evaluate("document.getElementById('stage').contentWindow.__card")
    assert card["theme"] == "seaside" and card["msg"] == "畢業快樂！夏天見" and card["to"] == "Mia", f"舞台沒套用設定：{card}"
    assert card["pieces"] >= 10, f"紙片太少：{card}"
    st = page.inner_text("#status")
    assert "卡片做好了" in st, st
    log.append(f"自己的資料：海邊／直式／黃昏，{card['pieces']} 片紙")
    # 2. PNG
    with page.expect_download() as d:
        page.click("#btnPng")
    png = Path(d.value.path()).read_bytes()
    assert png[:8] == b"\x89PNG\r\n\x1a\n", "下載的不是 PNG"
    w = int.from_bytes(png[16:20], "big"); h = int.from_bytes(png[20:24], "big")
    assert h > w, f"直式圖片尺寸不對：{w}x{h}"
    import zlib
    assert len(set(png[100:4000])) > 50, "PNG 看起來是空白圖"
    log.append(f"PNG：{w}x{h}，{len(png)/1e3:.0f} KB")
    # 3. 影片
    with page.expect_download(timeout=600000) as d:
        page.click("#btnVideo")
    vid = Path(d.value.path()).read_bytes()
    info = page.evaluate("window.__lastVideo")
    if info["fmt"] == "mp4":
        assert vid[4:8] == b"ftyp", "MP4 檔頭不對"
    else:
        assert vid[:4] == b"\x1a\x45\xdf\xa3", "WebM 檔頭不對"
    assert info["flaps"] > 0, f"影片沒有翻紙聲：{info}"
    if info["fmt"] == "mp4":
        assert vid.count(b"trak") >= 2 and (b"Opus" in vid or b"mp4a" in vid), "MP4 裡沒有聲音軌"
    assert info["h"] > info["w"], f"影片不是直式：{info}"
    assert len(vid) == info["bytes"] and len(vid) > 10000, f"影片大小不對：{len(vid)}"
    log.append(f"影片：{info['fmt']} {info['w']}x{info['h']}，{info['frames']} 格，{info['flaps']} 聲翻紙，{len(vid)/1e3:.0f} KB，{info['sec']} 秒做完")
    # 4. 分享連結
    page.context.grant_permissions(["clipboard-read", "clipboard-write"])
    page.click("#btnLink")
    page.wait_for_function("document.getElementById('status').textContent.includes('連結')")
    link = page.evaluate("navigator.clipboard.readText().catch(()=>document.getElementById('out').textContent)")
    assert "#card=" in link, f"分享連結不對：{link}"
    page.goto("about:blank")
    page.goto(link.replace(url, url + "?qa") if "?qa" not in link else link)
    page.wait_for_function("!document.getElementById('btnVideo').disabled", timeout=180000)
    assert page.input_value("#msg") == "畢業快樂！夏天見" and page.input_value("#fmt") == "v", "分享連結沒還原設定"
    assert page.get_attribute(".demo-chip[data-theme=seaside]", "aria-pressed") == "true", "分享連結沒還原主題"
    log.append("分享連結重開後主題、祝福語、形狀都還原，卡片自動做好")
    # 5. 範例
    page.click("#btnSample")
    page.wait_for_function("!document.getElementById('btnVideo').disabled && document.getElementById('stage').contentWindow.__card && document.getElementById('stage').contentWindow.__card.theme==='winter'", timeout=180000)
    log.append("載入範例：冬日小鎮做好")
    return log
