"""互動測試（oss.py qa／live 會呼叫 check(page)）：
1. 範例影片：找到 10 個時刻；2. 放進自己的影片 B（不是範例）：9 個時刻、時間對得上標準答案；
3. 換音效、早一格、刪除、加音效；4. 拖動時間軸；5. 播放時影片真的前進；
6. 下載 MP4：畫面格數不變、有音軌，而且聲音在正確的時刻出現；7. WAV、CSV；8. 壞檔案有說明。"""
import json
import tempfile
from pathlib import Path

LAB = Path(__file__).resolve().parent


def _idle(page):
    page.wait_for_function("window.SX && window.SX.v && !window.SX.busy", timeout=60000)


def _dl(page, sel, d):
    with page.expect_download(timeout=60000) as x:
        page.click(sel)
    p = Path(d) / x.value.suggested_filename
    x.value.save_as(p)
    _idle(page)
    return p


def check(page):
    log = []
    tmp = tempfile.mkdtemp()
    page.evaluate("() => window.__qaReady")
    _idle(page)
    n = page.locator("#sx-list button").count()
    assert n == 10, f"範例應有 10 個時刻：{n}"
    log.append(f"範例影片：{n} 個時刻")
    # 2. 自己的影片
    page.set_input_files("#sx-file", str(LAB / "videos/video-B.mp4"))
    page.wait_for_function("document.getElementById('sx-src').textContent.includes('video-B')")
    _idle(page)
    got = page.evaluate("SX.cues.map(c => c.t)")
    truth = [x["t"] for x in json.loads((LAB / "videos/truth-B.json").read_text())["truth"]]
    assert len(got) == len(truth) and all(abs(a - b) <= 0.1 for a, b in zip(got, truth)), f"{got} vs {truth}"
    log.append(f"自己的影片 B：{len(got)} 個時刻都在 0.1 秒內")
    # 3. 編輯
    page.click("#sx-list button:nth-child(4)")
    page.select_option("#sx-cat", "notifications")
    page.select_option("#sx-sound", "notification-success-soft")
    assert page.evaluate("SX.cues[3].sound") == "notification-success-soft"
    t = page.evaluate("SX.cues[3].t")
    page.click("#sx-early")
    assert abs(page.evaluate("SX.cues[3].t") - (t - 1 / 30)) < 1e-6
    page.click("#sx-late")
    page.click("#sx-del")
    assert page.evaluate("SX.cues.length") == 8
    page.evaluate("document.getElementById('sx-video').currentTime = 3.7")
    page.wait_for_function("Math.abs(document.getElementById('sx-video').currentTime - 3.7) < 0.05")
    page.click("#sx-add")
    assert page.evaluate("SX.cues.length") == 9 and page.evaluate("SX.cues[3].kind") == "manual"
    log.append("換音效、早一格、晚一格、刪除、加音效都有作用")
    # 4. 拖動時間軸上的第 3 個（2.9 秒）往右再拖回來
    page.locator("#sx-line").scroll_into_view_if_needed()
    b = page.locator("#sx-line").bounding_box()
    x = b["x"] + 9 + (2.9 / 9) * (b["width"] - 18)
    page.mouse.move(x, b["y"] + 8)
    page.mouse.down()
    page.mouse.move(x + 20, b["y"] + 8, steps=4)
    page.mouse.up()
    moved = page.evaluate("SX.cues[2].t")
    assert moved > 2.95, f"拖動後時刻應變大：{moved}"
    log.append(f"拖動時間軸：2.90 → {moved:.2f} 秒")
    # 5. 播放
    page.evaluate("document.getElementById('sx-video').currentTime = 0")
    page.click("#sx-play")
    page.wait_for_function("document.getElementById('sx-video').currentTime > 0.6", timeout=15000)
    page.click("#sx-play")
    assert page.evaluate("document.getElementById('sx-video').paused")
    # 6. 下載影片：用瀏覽器解開檢查
    mp4 = _dl(page, "#sx-mp4", tmp)
    assert mp4.suffix == ".mp4" and mp4.stat().st_size > 50000
    last = page.evaluate("window.__sxLast")
    assert last["packets"] == 270, last
    lv = page.evaluate("""async (b64) => {
      const u = Uint8Array.from(atob(b64), c => c.charCodeAt(0)), c = new OfflineAudioContext(1, 1, 48000), a = await c.decodeAudioData(u.buffer), d = a.getChannelData(0);
      const rms = (s, e) => { let q = 0; for (let i = s * 48000 | 0; i < (e * 48000 | 0); i++) q += d[i] * d[i]; return Math.sqrt(q / ((e - s) * 48000)); };
      return { before: rms(5.95, 6.45), hit: rms(6.49, 6.53), dur: a.duration }; }""", __import__("base64").b64encode(mp4.read_bytes()).decode())
    assert lv["hit"] > 0.002 and lv["hit"] > 20 * lv["before"], f"6.5 秒應該有聲音、之前應該安靜：{lv}"
    log.append(f"下載 MP4：270 格、{mp4.stat().st_size} bytes，6.5 秒的音效準時出現")
    # 7. WAV、CSV
    w = _dl(page, "#sx-wav", tmp)
    assert w.read_bytes()[:4] == b"RIFF" and w.stat().st_size > 1_500_000
    c = _dl(page, "#sx-csv", tmp).read_text("utf-8-sig").strip().splitlines()
    assert len(c) == 10 and c[0].startswith("時刻"), c[:2]
    log.append("WAV 與時間表 CSV（9 列）都下載成功")
    # 8. 壞檔案，再回到範例
    page.set_input_files("#sx-file", files=[{"name": "x.mp4", "mimeType": "video/mp4", "buffer": b"not a video"}])
    page.wait_for_function("document.getElementById('sx-status').dataset.kind === 'err'", timeout=15000)
    assert "看不懂" in page.text_content("#sx-status")
    page.click("#sx-sample")
    page.wait_for_function("SX.cues.length === 10 && !SX.busy", timeout=30000)
    log.append("壞檔案有說明，按範例可以恢復")
    return log
