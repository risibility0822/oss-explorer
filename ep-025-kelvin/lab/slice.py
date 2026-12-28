"""用 PrusaSlicer 把每個外殼真的切片一次，記下時間、線材、警告；再跑舊工具 TurboCase 當對照。
用法：python3 slice.py <外殼資料夾> <板子資料夾> <turbocase 執行檔>"""
import json, re, subprocess, sys, tempfile
from concurrent.futures import ThreadPoolExecutor
from pathlib import Path
O, B, TC = Path(sys.argv[1]), Path(sys.argv[2]), sys.argv[3]; T = Path(tempfile.mkdtemp())
ARG = "--export-gcode --layer-height 0.2 --first-layer-height 0.2 --perimeters 3 --fill-density 15% --nozzle-diameter 0.4 --filament-diameter 1.75 --filament-density 1.24 --bed-shape 0x0,250x0,250x210,0x210 --center 125,105".split()
def one(f):
    n = f.stem.removesuffix("-fit"); g = T / (n + ".gcode"); r = subprocess.run(["prusa-slicer", *ARG, "-o", str(g), str(f)], capture_output=True, text=True); s = g.read_text() if g.exists() else ""
    m = lambda k: (re.search(k + r"[^=\n]*= (.+)", s) or [0, None])[1]
    return n, {"ok": bool(s), "time": m("estimated printing time \\(normal mode\\)"), "grams": float(m("total filament used \\[g\\]") or 0), "warn": sorted({l.strip()[:160] for l in (r.stdout + r.stderr).splitlines() if re.search("warn|error|empty|repair|outside|stability|floating|Loose|bridg", l, re.I)})}
def old(f):
    r = subprocess.run([TC, str(f), str(T / (f.stem + ".scad"))], capture_output=True, text=True); return f.stem, "ok" if r.returncode == 0 else (r.stderr.strip().splitlines() or ["?"])[-1]
with ThreadPoolExecutor(3) as ex: S = dict(ex.map(one, sorted(O.glob("*-fit.3mf")))); C = dict(ex.map(old, sorted(B.glob("*.kicad_pcb"))))
(O / "slice.json").write_text(json.dumps({"slicer": subprocess.run(["prusa-slicer", "--help"], capture_output=True, text=True).stdout.split("\n")[0], "args": " ".join(ARG), "cases": S, "turbocase": C}, ensure_ascii=False, indent=1)); print((O / "slice.json").read_text())
