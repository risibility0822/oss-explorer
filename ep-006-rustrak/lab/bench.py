"""壓力測試：用真的 Python 錯誤事件（從 app.py 存下來的）一次灌 N 則給 Rustrak。
量：收件速度、伺服器記憶體峰值（每 50ms 取樣）、資料庫佔用磁碟、全部處理完要多久。
用法：python bench.py <rustrak_url> <rustrak_pid> <data_dir> <events.jsonl> <N> <out.json>"""
import asyncio, json, os, sys, threading, time, uuid
import httpx, psutil

RT, PID, DATA, SAMPLE, N, OUT = sys.argv[1], int(sys.argv[2]), sys.argv[3], sys.argv[4], int(sys.argv[5]), sys.argv[6]
KEY = "0123456789abcdef0123456789abcdef"
TOKEN = "0123456789abcdef0123456789abcdef01234567"
URL = f"{RT}/api/1/envelope/"
AUTH = {"X-Sentry-Auth": f"Sentry sentry_version=7, sentry_key={KEY}, sentry_client=bench/1.0",
        "Content-Type": "application/x-sentry-envelope"}

templates = [json.loads(l) for l in open(SAMPLE)]
proc = psutil.Process(PID)

def du(path):
    return sum(os.path.getsize(os.path.join(d, f)) for d, _, fs in os.walk(path) for f in fs)

def envelope(i):
    ev = dict(templates[i % len(templates)])
    ev["event_id"] = uuid.uuid4().hex
    ev["timestamp"] = time.time()
    body = json.dumps(ev, default=str).encode()
    head = json.dumps({"event_id": ev["event_id"], "sent_at": "2026-12-01T00:00:00Z"}).encode()
    item = json.dumps({"type": "event", "length": len(body)}).encode()
    return head + b"\n" + item + b"\n" + body + b"\n"

peak = {"rss": proc.memory_info().rss}
stop = False
def sampler():
    while not stop:
        try:
            peak["rss"] = max(peak["rss"], proc.memory_info().rss)
        except psutil.Error:
            pass
        time.sleep(0.05)

def processed():
    r = httpx.get(f"{RT}/api/projects/1/issues", headers={"Authorization": f"Bearer {TOKEN}"}, params={"per_page": 100})
    items = r.json(); items = items.get("items", items) if isinstance(items, dict) else items
    return sum(int(i.get("event_count", 0) or 0) for i in items), len(items)

async def main():
    global stop
    base_events, _ = processed()
    rss0 = proc.memory_info().rss; disk0 = du(DATA)
    total_bytes = 0
    th = threading.Thread(target=sampler, daemon=True); th.start()
    ok = fail = 0
    sem = asyncio.Semaphore(32)
    async with httpx.AsyncClient(timeout=60, limits=httpx.Limits(max_connections=32)) as c:
        async def one(i):
            nonlocal ok, fail, total_bytes
            async with sem:
                b = envelope(i); total_bytes += len(b)
                r = await c.post(URL, content=b, headers=AUTH)
                if r.status_code == 200: ok += 1
                else: fail += 1
        t0 = time.time()
        await asyncio.gather(*(one(i) for i in range(N)))
        accept_s = time.time() - t0
    # 等背景寫完資料庫
    t1 = time.time(); done = 0
    while time.time() - t1 < 600:
        done, n_issues = processed()
        if done - base_events >= ok: break
        await asyncio.sleep(0.5)
    digest_s = time.time() - t0
    stop = True; th.join()
    res = {"N": N, "accepted": ok, "failed": fail, "accept_seconds": round(accept_s, 2),
           "accept_per_sec": round(ok / accept_s), "all_processed_seconds": round(digest_s, 2),
           "processed_events": done - base_events, "issues_after": n_issues,
           "rss_before_mb": round(rss0 / 2**20, 1), "rss_peak_mb": round(peak["rss"] / 2**20, 1),
           "rss_after_mb": round(proc.memory_info().rss / 2**20, 1),
           "disk_before_mb": round(disk0 / 2**20, 2), "disk_after_mb": round(du(DATA) / 2**20, 2),
           "avg_envelope_bytes": round(total_bytes / N), "concurrency": 32,
           "cpu_count": psutil.cpu_count()}
    res["disk_per_10k_events_mb"] = round((res["disk_after_mb"] - res["disk_before_mb"]) / ok * 10000, 1)
    json.dump(res, open(OUT, "w"), indent=1)
    print(json.dumps(res))

asyncio.run(main())
