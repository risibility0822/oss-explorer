"""用 Whisper（faster-whisper，base.en）聽 tiny-voca 產生的 WAV，算每句的字錯率（WER）。
用法：python asr_check.py <WAV 資料夾（含 lines.json）> <輸出 json>
WER 先把大小寫、標點拿掉再比；專有名詞另外列出 Whisper 聽成什麼。"""
import json, re, sys, time
from pathlib import Path
from faster_whisper import WhisperModel
import jiwer, wave
import numpy as np
from scipy.signal import resample_poly

def load(path):
    # tiny-voca 輸出 24 kHz 單聲道 16-bit；Whisper 要 16 kHz float（24→16 用 resample_poly 2/3）
    with wave.open(str(path)) as w:
        assert w.getframerate() == 24000 and w.getnchannels() == 1 and w.getsampwidth() == 2
        x = np.frombuffer(w.readframes(w.getnframes()), dtype='<i2').astype(np.float32) / 32768
    return resample_poly(x, 2, 3).astype(np.float32)

src, dst = Path(sys.argv[1]), Path(sys.argv[2])
meta = json.loads((src / "lines.json").read_text())
model = WhisperModel("base.en", device="cpu", compute_type="int8")
ONES = "zero one two three four five six seven eight nine ten eleven twelve thirteen fourteen fifteen sixteen seventeen eighteen nineteen".split()
TENS = "_ _ twenty thirty forty fifty sixty seventy eighty ninety".split()
def say(n):  # 0–99 的數字寫成英文字（Whisper 會把 twenty 寫成 20）
    n = int(n)
    return ONES[n] if n < 20 else TENS[n // 10] + ("" if n % 10 == 0 else " " + ONES[n % 10])
def norm(s):  # 小寫、去標點與撇號（Storm's＝Storms）、數字改寫成字
    s = s.lower().replace("’", "").replace("'", "")
    s = re.sub(r"\b\d{1,2}\b", lambda m: say(m.group()), s)
    return re.sub(r"\s+", " ", re.sub(r"[^a-z0-9 ]", " ", s)).strip()
rows = []
for r in meta["rows"]:
    t = time.time()
    segs, _ = model.transcribe(load(src / f"{r['id']}.wav"), language="en", beam_size=5, temperature=0)
    heard = " ".join(s.text.strip() for s in segs)
    w = jiwer.wer(norm(r["text"]), norm(heard))
    rows.append({"diff": [w for w in norm(r["text"]).split() if w not in norm(heard).split()], "id": r["id"], "speaker": r["speaker"], "text": r["text"], "spoken": r.get("spoken"), "heard": heard, "wer": round(w, 4)})
    print(f"{r['id']} WER {w:.2f} | {heard}")
ref = " ".join(norm(r["text"]) for r in rows); hyp = " ".join(norm(r["heard"]) for r in rows)
out = {"model": "faster-whisper base.en int8", "overall_wer": round(jiwer.wer(ref, hyp), 4), "words": len(ref.split()), "rows": rows}
dst.write_text(json.dumps(out, ensure_ascii=False, indent=1))
print("overall WER", out["overall_wer"], "words", out["words"])
