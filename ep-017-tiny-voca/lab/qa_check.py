"""互動測試（oss.py qa／live 會呼叫 check(page)）：
1. 自己打一份台詞表（含一句中文），確認角色出現、中文句被提醒並略過；
2. 載入範例，產生 8 句配音，試聽一句，下載 ZIP，檢查 ZIP 內容與 WAV 標頭。"""
import io, struct, zipfile
from pathlib import Path


def check(page):
    log = []
    page.evaluate("window.__qaReady")
    page.wait_for_function("!document.querySelector('#status').textContent.includes('正在下載')", timeout=60000)
    # 1. 自己的台詞表
    page.fill("#script", "id,speaker,text\nq_01,ROBOT,Hello there. Systems online.\nq_02,ROBOT,這句是中文。\nq_03,CAT,Meow? Fine, I will help.")
    page.wait_for_function("document.querySelectorAll('#cast li').length===2")
    warn = page.inner_text("#warn")
    assert "只會英文" in warn, f"中文句沒有提醒：{warn!r}"
    page.select_option("#cast li[data-sp=CAT] select[data-k=voice]", "F2")
    page.select_option("#cast li[data-sp=CAT] select[data-k=pitch]", "0.2")
    page.click("#btnGo")
    page.wait_for_function("window.__voLast && window.__voLast.rows.length===3 && !document.querySelector('#btnGo').disabled", timeout=60000)
    takes = page.evaluate("window.__vo.takes.map(k=>({id:k.id,ok:!!k.audio,sec:k.seconds||0,voice:k.voice,pitch:k.pitch}))")
    assert [t["ok"] for t in takes] == [True, False, True], f"自己的台詞表結果不對：{takes}"
    assert takes[2]["voice"] == "F2" and takes[2]["pitch"] == 0.2, f"角色設定沒套用：{takes[2]}"
    assert all(t["sec"] > 0.8 for t in takes if t["ok"]), f"音訊太短：{takes}"
    log.append(f"自己的台詞表：3 句，2 句有聲音（{takes[0]['sec']:.2f}s、{takes[2]['sec']:.2f}s），中文句被略過並提醒")
    # 2. 範例劇本
    page.click("#btnSample")
    page.wait_for_function("document.querySelectorAll('#cast li').length===3")
    assert "Ysolde" in page.input_value("#gloss"), "範例沒有帶入念法替換"
    page.click("#btnGo")
    page.wait_for_function("window.__voLast && window.__voLast.rows.length===8 && !document.querySelector('#btnZip').disabled", timeout=120000)
    n = page.locator("#takes li").count()
    assert n == 8, f"範例應有 8 句，畫面上 {n} 句"
    assert page.locator("#takes li mark").count() >= 1, "念法替換的字沒有標出來"
    ph = " ".join(page.evaluate("window.__voLast.rows[2].phonemes"))
    assert "iː s" in ph and "aɪ s" not in ph, f"念法替換沒有改到音素：{ph}"
    log.append("念法替換生效：lh_003 的 Ysolde 念成 iː s oʊ l d")
    sec = page.evaluate("window.__voLast.sec")
    assert 15 < sec < 40, f"範例總長不合理：{sec}"
    page.click("#takes li:first-child .demo-play")
    page.wait_for_function("document.querySelector('#takes li:first-child').classList.contains('now') || document.querySelector('#status').textContent.includes('擋住')", timeout=5000)
    log.append(f"範例：8 句、{sec:.1f} 秒語音；試聽按鈕有反應")
    with page.expect_download() as d:
        page.click("#btnZip")
    data = Path(d.value.path()).read_bytes()
    z = zipfile.ZipFile(io.BytesIO(data))
    names = z.namelist()
    assert len([x for x in names if x.endswith(".wav")]) == 8 and "lines.csv" in names and "README.txt" in names, f"ZIP 內容不對：{names}"
    w = z.read("lh_001.wav")
    assert w[:4] == b"RIFF" and w[8:12] == b"WAVE", "WAV 標頭不對"
    ch, rate = struct.unpack("<HI", w[22:28])
    assert ch == 1 and rate == 24000, f"WAV 格式不對：{ch} 聲道、{rate} Hz"
    csv = z.read("lines.csv").decode("utf-8-sig").splitlines()
    assert csv[0].startswith("id,speaker,voice") and len(csv) == 9, f"lines.csv 不對：{csv[:2]}"
    log.append(f"ZIP：{len(names)} 個檔（{len(data)/1e6:.2f} MB），WAV 24 kHz 單聲道，lines.csv 9 行")
    return log
