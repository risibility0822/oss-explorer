"""另外寫的小解析器（不碰 Kelvin），從 .kicad_pcb 原文算零件數、孔位、孔徑、板子外框，跟 Kelvin 的 JSON 逐項比。
用法：python3 -I lab/crosscheck.py <kelvin.json 資料夾> <板子資料夾>  →  stdout 一份 JSON"""
import json, math, re, sys
from pathlib import Path
TOK = re.compile(r'"((?:[^"\\]|\\.)*)"|([()])|([^\s()"]+)')
def parse(s):
    st = [[]]
    for m in TOK.finditer(s):
        if m[2] == "(": st.append([])
        elif m[2] == ")": x = st.pop(); st[-1].append(x)
        else: st[-1].append(m[1] if m[1] is not None else m[3])
    return st[0][0]
kids = lambda n, *k: [c for c in n if isinstance(c, list) and c and c[0] in k]
num = lambda n, k: next(([float(v) for v in c[1:3]] for c in kids(n, k)), None)
def arc_box(s, m, e):
    ax, ay, bx, by, cx, cy = *s, *m, *e; d = 2 * (ax * (by - cy) + bx * (cy - ay) + cx * (ay - by))
    if abs(d) < 1e-9: return [s, e]
    ux = ((ax*ax+ay*ay)*(by-cy)+(bx*bx+by*by)*(cy-ay)+(cx*cx+cy*cy)*(ay-by))/d; uy = ((ax*ax+ay*ay)*(cx-bx)+(bx*bx+by*by)*(ax-cx)+(cx*cx+cy*cy)*(bx-ax))/d
    r = math.hypot(ax-ux, ay-uy); A = [math.atan2(y-uy, x-ux) for x, y in (s, m, e)]; ccw = (A[1]-A[0]) % (2*math.pi) < (A[2]-A[0]) % (2*math.pi)
    span = (A[2]-A[0]) % (2*math.pi) if ccw else -((A[0]-A[2]) % (2*math.pi))
    return [(ux + r*math.cos(A[0]+span*i/64), uy + r*math.sin(A[0]+span*i/64)) for i in range(65)]
def read(p):
    t = parse(p.read_text(errors="replace")); pts, holes, n = [], [], 0
    def edge(g, f=lambda q: q):
        if not any(c[1] == "Edge.Cuts" for c in kids(g, "layer")): return
        k = g[0].split("_")[1]
        if k in ("line", "rect"): q = [num(g, "start"), num(g, "end")]
        elif k == "circle": c, e = num(g, "center"), num(g, "end"); r = math.dist(c, e); q = [(c[0]-r, c[1]-r), (c[0]+r, c[1]+r)]
        elif k == "arc" and num(g, "mid"): q = arc_box(num(g, "start"), num(g, "mid"), num(g, "end"))
        elif k == "arc":  # 舊格式：start＝圓心、end＝起點、angle
            c, s, a = num(g, "start"), num(g, "end"), math.radians(float(kids(g, "angle")[0][1])); r = math.dist(c, s); b = math.atan2(s[1]-c[1], s[0]-c[0]); q = [(c[0]+r*math.cos(b+a*i/64), c[1]+r*math.sin(b+a*i/64)) for i in range(65)]
        elif k in ("poly", "curve"): q = [[float(v) for v in x[1:3]] for x in kids(kids(g, "pts")[0], "xy")]
        else: return
        pts.extend(f(x) for x in q)
    for g in kids(t, "gr_line", "gr_arc", "gr_circle", "gr_rect", "gr_poly", "gr_curve"): edge(g)
    for f in kids(t, "footprint", "module"):
        n += 1; at = [float(v) for v in kids(f, "at")[0][1:]]; a = math.radians(at[2] if len(at) > 2 else 0)
        go = lambda q: (at[0] + q[0]*math.cos(a) + q[1]*math.sin(a), at[1] - q[0]*math.sin(a) + q[1]*math.cos(a))
        for g in kids(f, "fp_line", "fp_arc", "fp_circle", "fp_rect", "fp_poly"): edge(g, go)
        for p_ in kids(f, "pad"):
            d = kids(p_, "drill")
            if d and len(d[0]) > 1 and isinstance(d[0][1], str) and d[0][1] != "oval": holes.append((*go([float(v) for v in kids(p_, "at")[0][1:3]]), float(d[0][1])))
    th = kids(kids(t, "general")[0], "thickness"); X, Y = [p[0] for p in pts], [p[1] for p in pts]
    return {"parts": n, "holes": holes, "box": [min(X), min(Y), max(X), max(Y)] if X else None, "thickness": float(th[0][1])}
if __name__ == "__main__":
    out = {}
    for j in sorted(Path(sys.argv[1]).glob("*.json")):
        k = json.loads(j.read_text()); f = Path(sys.argv[2]) / (j.stem + ".kicad_pcb")
        if not f.exists() or k.get("error"): out[j.stem] = {"error": k.get("error", "no file")}; continue
        m = read(f); kh = [(p["at"][0], -p["at"][1], p["drill"][0]) for q in k["parts"] for p in q["pads"] if p["drill"][0] > 0 and p["drill"][0] == p["drill"][1]]
        miss = [h for h in m["holes"] if not any(abs(h[0]-g[0]) < .002 and abs(h[1]-g[1]) < .002 and abs(h[2]-g[2]) < .002 for g in kh)]
        o = [p for r in k["outline"] for p in r["outer"]]; kb = [min(p[0] for p in o), min(-p[1] for p in o), max(p[0] for p in o), max(-p[1] for p in o)] if o else None
        out[j.stem] = {"parts": [m["parts"], len(k["parts"])], "holes": [len(m["holes"]), len(kh)], "holesMissing": len(miss), "thickness": [m["thickness"], k["thickness"]], "boxDiff": max(abs(a-b) for a, b in zip(m["box"], kb)) if kb and m["box"] else None, "format": k["format"]}
    print(json.dumps(out, ensure_ascii=False, indent=1))
