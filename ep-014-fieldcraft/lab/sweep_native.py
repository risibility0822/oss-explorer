"""掃描：元素種類 × 網格密度，用官方 fieldcraft-cli 0.10.1 解同一根懸臂梁，
記錄尖端下垂、跟 Timoshenko 公式差多少、耗時（各跑 3 次取中位數）。
用法：python3 sweep_native.py <fieldcraft-cli> > sweep_native.json"""
import json, statistics, sys, os
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from recipe import recipe, timoshenko
from native_mcp import call

cli = sys.argv[1]
REF = timoshenko()
KINDS = [("hex8", False, "hex8（一般）"), ("hex8", True, "hex8＋不相容模式"), ("hex20", False, "hex20（20 節點）")]
rows = []
for kind, inc, label in KINDS:
    for nz in (1, 2, 4):
        for nx in (1, 2, 5, 10, 20, 40):
            times, tip = [], None
            for _ in range(3):
                d, ms = call(cli, recipe(kind, inc, nx, nz))
                res = json.loads(d["result"]["content"][0]["text"])
                assert res["ok"], res
                tip = res["results"][-1]["nodes"][0]["displacement"][2]
                solve = res["results"][-2]
                times.append(ms)
            rows.append({"kind": kind, "incompatible": inc, "label": label, "nx": nx, "nz": nz,
                         "elements": res["results"][0]["elements"], "dofs": solve["dofs"],
                         "tip_uz": tip, "ratio": -tip / REF, "wall_ms_median": statistics.median(times)})
            print(label, nx, nz, round(-tip / REF, 4), file=sys.stderr)
print(json.dumps({"tool": "fieldcraft-cli 0.10.1 linux-x86_64 (official release)", "reference_timoshenko": REF, "rows": rows}, ensure_ascii=False, indent=1))
