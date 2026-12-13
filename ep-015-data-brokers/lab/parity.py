"""在真的 Chromium 裡用 Pyodide 跑 f*ck_data_brokers 的 replies.classify，跟 CPython 的結果（cases.json，由 record_cases.py 產生）逐句比對。
也量 Pyodide 啟動與套件載入時間（冷啟動，各跑 3 次取中位數）。
用法：python3 parity.py   （會在 repo 根目錄起一個本機 http 伺服器）
"""
import json, os, statistics, subprocess, sys, time, socket
from playwright.sync_api import sync_playwright
HERE = os.path.dirname(os.path.abspath(__file__))
ROOT = os.path.abspath(os.path.join(HERE, '..', '..'))
s = socket.socket(); s.bind(('127.0.0.1', 0)); port = s.getsockname()[1]; s.close()
srv = subprocess.Popen([sys.executable, '-m', 'http.server', str(port), '--bind', '127.0.0.1'], cwd=ROOT, stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL)
time.sleep(1)
data = json.load(open(os.path.join(HERE, 'cases.json'), encoding='utf-8'))
cases = data['cases']
runs = []
try:
    with sync_playwright() as p:
        b = p.chromium.launch()
        for i in range(3):
            ctx = b.new_context()
            pg = ctx.new_page()
            pg.goto(f'http://127.0.0.1:{port}/ep-015-data-brokers/lab/parity.html')
            r = pg.evaluate("""async (cases) => { const R = await window.__run; const py = R.py;
                const fn = py.globals.get('classify_many'); const out = JSON.parse(fn(JSON.stringify(cases)));
                return { loadMs: R.loadMs, pkgMs: R.pkgMs, pyVersion: R.pyVersion, kinds: out.kinds, ms: out.ms, ua: navigator.userAgent }; }""", cases)
            runs.append(r)
            ctx.close()
        b.close()
finally:
    srv.terminate()
kinds = runs[0]['kinds']
same = sum(1 for c, k in zip(cases, kinds) if c['cpython'] == k)
diff = [{'text': c['text'][:200], 'cpython': c['cpython'], 'pyodide': k} for c, k in zip(cases, kinds) if c['cpython'] != k]
stable = all(r['kinds'] == kinds for r in runs)
out = {'date': time.strftime('%Y-%m-%d'), 'cases': len(cases), 'same': same, 'diff': diff, 'stable_over_runs': stable,
       'cpython': data['python'], 'pyodide_python': runs[0]['pyVersion'], 'chromium': runs[0]['ua'],
       'pyodide_load_ms': [round(r['loadMs']) for r in runs], 'package_load_ms': [round(r['pkgMs']) for r in runs],
       'classify_all_ms': [round(r['ms'], 1) for r in runs],
       'median': {'pyodide_load_ms': round(statistics.median(r['loadMs'] for r in runs)), 'package_load_ms': round(statistics.median(r['pkgMs'] for r in runs)),
                  'classify_all_ms': round(statistics.median(r['ms'] for r in runs), 1)}}
json.dump(out, open(os.path.join(HERE, 'parity.json'), 'w'), ensure_ascii=False, indent=1)
print(json.dumps({k: v for k, v in out.items() if k not in ('diff',)}, ensure_ascii=False, indent=1)); print('diff', len(diff))
