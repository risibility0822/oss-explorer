"""把 render.py 整個跑 3 次（含 Python 啟動、載入 RustGIS），記錄牆鐘時間與記憶體峰值。用法：python3 time_render.py <python 路徑>"""
import subprocess, sys, time, resource, statistics, tempfile, os
py = sys.argv[1]; ts = []
for i in range(3):
    d = tempfile.mkdtemp()
    t0 = time.perf_counter(); subprocess.run([py, "render.py", d], check=True, stdout=subprocess.DEVNULL); ts.append(time.perf_counter() - t0)
peak = resource.getrusage(resource.RUSAGE_CHILDREN).ru_maxrss / 1024
print("每次（秒）:", [round(t, 2) for t in ts]); print("中位數（秒）:", round(statistics.median(ts), 2)); print("子程序記憶體峰值（MB）:", round(peak))
