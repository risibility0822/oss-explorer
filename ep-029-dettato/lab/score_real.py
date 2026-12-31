"""加考：維基共享資源上的鋼琴錄音，跟 Mutopia 樂譜比（不是合成音源）。
演奏快慢自由，所以先把樂譜和聽寫結果的和弦順序對齊，再看每個音：同一個鍵、對齊後差 0.15 秒以內算對。
版本不同（反覆、裝飾音）也會算成錯，所以分數是下限。→ out/real.json"""
import glob, json, numpy as np, pretty_midi
from basic_pitch.inference import predict, Model
M = Model(glob.glob("venv/lib/python3*/site-packages/basic_pitch/**/nmp.onnx", recursive=True)[0])

def clusters(ns, tol):
    out = []
    for t, p in sorted(ns):
        if out and t - out[-1][0] < tol: out[-1][1].add(p)
        else: out.append([t, {p}])
    return out

def align(score, est):   # → 換算成錄音時間的樂譜（標準答案）
    S, E = clusters(score, .03), clusters(est, .07); n, m = len(S), len(E); D = np.zeros((n + 1, m + 1)); B = np.zeros((n + 1, m + 1), int)
    D[1:, 0] = 0
    for i in range(1, n + 1):
        for j in range(1, m + 1):
            a, b = S[i - 1][1], E[j - 1][1]; h = len(a & b); s = h - .25 * (len(a | b) - h) if h else -9
            o = (D[i - 1, j - 1] + s, D[i - 1, j] - .3, D[i, j - 1] - .3); B[i, j] = int(np.argmax(o)); D[i, j] = max(o)
    i = int(np.argmax(D[:, m])); j = m; pairs = []; top = i
    while i > 0 and j > 0:
        k = B[i, j]
        if k == 0: pairs.append((S[i - 1][0], E[j - 1][0])); i -= 1; j -= 1
        elif k == 1: i -= 1
        else: j -= 1
    pairs = pairs[::-1]; a, b = zip(*pairs); lo, hi = a[0] - .01, a[-1] + .01
    ref = [(float(np.interp(t, a, b)), p) for t, p in score if lo <= t <= hi]
    return ref, b[0] - .3, b[-1] + .3

def grade(ref, t0, t1, est):
    pool = [e for e in est if t0 <= e[0] <= t1]; used = set(); miss = []
    for t, p in ref:
        c = [(abs(e[0] - t), q) for q, e in enumerate(pool) if e[1] == p and q not in used and abs(e[0] - t) <= .15]
        if c: used.add(min(c)[1])
        else: miss.append((round(t, 2), p))
    h = len(ref) - len(miss); extra = [(round(e[0], 2), e[1]) for q, e in enumerate(pool) if q not in used]
    return dict(score_notes=len(ref), hit=h, missed=len(miss), extra=len(extra), f1=round(200 * h / (len(ref) + len(pool)), 1), missed_list=miss[:40], extra_list=extra[:40])

out, rev = {}, {}
for clip, mid in (("satie-piano", "gymnopedie_1"), ("entertainer", "entertainer")):
    pm = pretty_midi.PrettyMIDI(f"midi/{mid}.mid"); sc = [(n.start, n.pitch) for i in pm.instruments for n in i.notes]; sc = sorted(set((round(t, 3), p) for t, p in sc)); sc = [n for n in sc if n[0] < 60]
    d = json.load(open(f"ev/{clip}.full.json")); _, _, ev = predict(f"clips/{clip}.wav", M)
    # 三種結果都對同一份標準答案：時間用 Dettato 的結果對齊（它跟樂譜幾乎一音不差），容許 0.15 秒
    st = [(a, p) for a, b, p in d["stage1"]]; A = align(sc, st); br = json.load(open(f"ev/{clip}.examples.json"))
    out[clip] = dict(stage1=grade(*A, st), browser=grade(*A, [(a, p) for a, b, p in br]), repaired=grade(*A, [(a, p) for a, b, p in d["repaired"]]), basic=grade(*A, sorted((float(e[0]), int(e[2])) for e in ev)))
    # 反過來：用 Basic Pitch 的結果對齊，看結論會不會變
    bs = sorted((float(e[0]), int(e[2])) for e in ev); Q = align(sc, bs); rev[clip] = dict(browser=grade(*Q, [(a, p) for a, b, p in br]), basic=grade(*Q, bs))
json.dump(rev, open("out/real-reverse.json", "w"), indent=1); print("reverse", {c: {k: (g["missed"], g["extra"]) for k, g in v.items()} for c, v in rev.items()})
json.dump(out, open("out/real.json", "w"), indent=1)
for c, v in out.items():
    for k, g in v.items(): print(c, k, {q: w for q, w in g.items() if "list" not in q}, g["missed_list"][:12], g["extra_list"][:12])
