"""同一個法蘭：Forma（WASM via Node、原生 Rust）vs Blender bpy 5.3.0，冷啟動到寫出 GLB。
各跑 N 次取中位數，峰值記憶體用 os.wait4 的 ru_maxrss。"""
import subprocess, statistics, json, time, os, sys, re
N = 5
W = "/home/claude/work/ep-010"
OUT = os.path.join(os.path.dirname(os.path.abspath(__file__)), "out")
os.makedirs(OUT, exist_ok=True)
cmds = {
  "forma_wasm_node": ["node", f"{W}/npm/node_modules/forma-3d/bin/forma.mjs", "eval", "--strict", "--out", f"{OUT}/f_wasm.glb", "flange.forma"],
  "forma_native": [f"{W}/src/forma/target/release/forma", "eval", "--strict", "--out", f"{OUT}/f_native.glb", "flange.forma"],
  "blender_bpy": [f"{W}/bpyenv/bin/python", "blender_flange.py", f"{OUT}/b.glb"],
}
res = {}
for name, cmd in cmds.items():
    if not os.path.exists(cmd[0]) and cmd[0] != "node":
        res[name] = {"skipped": "binary missing"}; continue
    walls, rss = [], []
    for i in range(N):
        t = time.perf_counter()
        p = subprocess.Popen(cmd, stdout=subprocess.PIPE, stderr=subprocess.PIPE, text=True)
        _, status, ru = os.wait4(p.pid, 0)
        walls.append((time.perf_counter() - t) * 1000)
        rss.append(ru.ru_maxrss / 1024)  # Linux: KB
        p.returncode = os.waitstatus_to_exitcode(status)
        p.stdout = p.stdout.read()
        assert p.returncode == 0, p.stderr.read()[-500:]
    res[name] = {"runs_ms": [round(w, 1) for w in walls], "median_ms": round(statistics.median(walls), 1),
                 "peak_rss_mb_median": round(statistics.median(rss), 1), "stdout_last": p.stdout.strip().splitlines()[-1][:200]}
res["env"] = {"date": time.strftime("%Y-%m-%d %H:%M"), "cpu": os.cpu_count(), "node": subprocess.run(["node","-v"],capture_output=True,text=True).stdout.strip(), "N": N}
json.dump(res, open(f"{OUT}/bench.json", "w"), indent=1, ensure_ascii=False)
print(json.dumps(res, indent=1, ensure_ascii=False))
