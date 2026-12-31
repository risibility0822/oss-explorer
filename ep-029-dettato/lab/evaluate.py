"""考試：用公有領域樂譜 MIDI 合成鋼琴錄音（所以知道標準答案），比三種做法抓對多少音。

  python evaluate.py render            產生題目（乾淨版＋模擬手機在房間錄的版本）
  python evaluate.py full  a,b,c       dettato 完整四段（順便記第一段的結果）
  python evaluate.py basic             Spotify Basic Pitch 0.4（預設參數）
  python evaluate.py score             算分數
給分：起音誤差 50 毫秒以內、同一個琴鍵才算對（mir_eval，不看音長）。
"""
import sys, json, os, glob
import numpy as np, soundfile as sf
SEC = 16
os.makedirs("ev", exist_ok=True)
mode = sys.argv[1]
wavs = lambda: sorted(glob.glob("ev/*.wav"))

if mode == "render":
    import tinysoundfont, pretty_midi
    from scipy.signal import butter, sosfilt, fftconvolve
    SF2 = glob.glob("venv/lib/python3*/site-packages/pretty_midi/TimGM6mb.sf2")[0]; sr = 44100; rng = np.random.default_rng(29)
    for f in sorted(glob.glob("midi/*.mid")):
        k = os.path.basename(f)[:-4]; pm = pretty_midi.PrettyMIDI(f); ns = [n for i in pm.instruments if not i.is_drum for n in i.notes]
        t0 = min(n.start for n in ns); hum = {}
        rows = []
        for n in sorted(ns, key=lambda n: (n.start, n.pitch)):       # 加一點人味：起音 ±15 毫秒、力度不一
            a = n.start - t0 + .5 + rng.normal(0, .008); b = a + max(.08, (n.end - n.start) * .95)
            if a < SEC - 1: rows.append([round(a, 4), round(min(b, SEC), 4), n.pitch, int(np.clip(rng.normal(76, 10), 45, 110))])
        s = tinysoundfont.Synth(samplerate=sr, gain=-6); sid = s.sfload(SF2); s.program_select(0, sid, 0, 0)
        ev = sorted([(r[0], 1, r[2], r[3]) for r in rows] + [(r[1], 0, r[2], 0) for r in rows]); out = []; t = 0
        for at, on, p, v in ev + [(SEC, 0, 0, 0)]:
            n = int(at * sr) - t
            if n > 0: out.append(np.frombuffer(bytes(s.generate(n)), np.float32).reshape(-1, 2).mean(1)); t += n
            if p: s.noteon(0, p, v) if on else s.noteoff(0, p)
        x = np.concatenate(out); x = x / np.abs(x).max() * .7
        sf.write(f"ev/{k}.clean.wav", x, sr)
        n = int(.5 * sr); ir = rng.normal(0, 1, n) * np.exp(-np.arange(n) / sr / .11); ir /= np.sqrt((ir ** 2).sum()); w = fftconvolve(x, ir)[:len(x)]
        y = x + .7 * w; y = sosfilt(butter(2, [150, 6000], "band", fs=sr, output="sos"), y); y = y / np.abs(y).max() * .5; y += rng.normal(0, .5 * 10 ** (-32 / 20) * .3, len(y))
        sf.write(f"ev/{k}.room.wav", y.astype(np.float32), sr)
        json.dump(rows, open(f"ev/{k}.truth.json", "w")); print(k, len(rows), "notes")

elif mode == "full":
    import torch; torch.set_num_threads(2)
    from dettato import Dettato
    from dettato import audio as A
    m = Dettato.from_pretrained("cpu")
    for f in sys.argv[2].split(","):
        a = A.load(f); x = a.at(16000); rep, res, ri, groups, gi = m.pitched(x); drums = m.drums.transcribe(a.at(44100)) if a.rate >= 40000 else []
        k = os.path.basename(f)[:-4]
        json.dump(dict(stage1=[[float(o), float(e), int(p)] for o, e, p in zip(res["onset"], res["offset"], res["pitch"])],
                       repaired=[[float(o), float(e), int(p)] for o, e, p in zip(rep["onset"], rep["offset"], rep["pitch"])],
                       tracks=[[g["instrument"], len(g["notes"])] for g in groups], drums=len(drums), cents=gi.get("tuning_cents"), seconds=a.seconds), open(f"ev/{k}.full.json", "w"))
        print(k, [(g["instrument"], len(g["notes"])) for g in groups], "drums", len(drums), flush=True)

elif mode == "basic":
    from basic_pitch.inference import predict, Model
    M = Model(glob.glob("venv/lib/python3*/site-packages/basic_pitch/**/nmp.onnx", recursive=True)[0])
    for f in wavs():
        _, _, ev = predict(f, M); json.dump([[float(e[0]), float(e[1]), int(e[2])] for e in ev], open(f[:-4] + ".basic.json", "w")); print(f, len(ev), flush=True)

elif mode == "score":
    import mir_eval
    hz = lambda p: 440 * 2 ** ((np.asarray(p, float) - 69) / 12)
    def f1(ref, est):
        r, e = np.array([q[:3] for q in ref], float), np.array([q[:3] for q in est], float).reshape(-1, 3); e[:, 1] = np.maximum(e[:, 1], e[:, 0] + .01)
        P, R, F, _ = mir_eval.transcription.precision_recall_f1_overlap(r[:, :2], hz(r[:, 2]), e[:, :2], hz(e[:, 2]), onset_tolerance=.05, offset_ratio=None)
        return [round(float(v) * 100, 1) for v in (P, R, F)]
    out = {}
    for f in wavs():
        k = f[3:-4]; ref = json.load(open(f"ev/{k.split('.')[0]}.truth.json")); d = {"truth": len(ref)}
        for name, p in (("full", f"ev/{k}.full.json"), ("browser", f"ev/{k}.browser.json"), ("basic", f"ev/{k}.basic.json")):
            if not os.path.exists(p): continue
            j = json.load(open(p))
            if name == "full":
                d["stage1"], d["repaired"] = f1(ref, j["stage1"]), f1(ref, j["repaired"]); d["tracks"], d["drums"] = j["tracks"], j["drums"]
            else: d[name] = f1(ref, j)
        out[k] = d
    mean = {}
    for c in ("clean", "room"):
        mean[c] = {n: [round(float(np.mean([v[n][i] for q, v in out.items() if q.endswith(c) and n in v])), 1) for i in range(3)] for n in ("stage1", "repaired", "browser", "basic") if any(n in v for q, v in out.items() if q.endswith(c))}
    json.dump(dict(mean=mean, clips=out), open("out/score.json", "w"), indent=1); print(json.dumps(mean, indent=1))
    for k, v in out.items(): print(k, v)
