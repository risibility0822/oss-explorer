"""對 app.py 打真實流量，然後問 Rustrak：收到幾則錯誤、分成幾個 issue。
用法：python traffic.py <app_url> <rustrak_url> <out.json>"""
import json, sys, time
import httpx

APP, RT, OUT = sys.argv[1], sys.argv[2], sys.argv[3]
TOKEN = "0123456789abcdef0123456789abcdef01234567"
H = {"Authorization": f"Bearer {TOKEN}"}

# 30 個打錯或下架的商品名（真實網店常見：拼錯、舊網址、爬蟲亂試）
NAMES = ["matcha", "mango", "latte", "mocha", "brownie", "scone", "waffle", "pudding",
         "taro", "boba", "oolong", "jasmine", "lemon", "peach", "grape", "melon", "kiwi",
         "durian", "lychee", "guava", "papaya", "sesame", "redbean", "mochi", "tart",
         "donut", "bagel", "muffin", "cookie", "crepe"]
plan = (
    [("/checkout?items=0", "bug1")] * 50
    + [(f"/users/{uid}", "bug2") for uid in range(2, 102)]
    + [(f"/price/{n}", "bug3") for n in NAMES]
    + [("/ok", "ok")] * 100
)
codes = {}
t0 = time.time()
with httpx.Client(timeout=30) as c:
    for path, tag in plan:
        r = c.get(APP + path, headers={"Connection": "close"})  # uvicorn 回 500 後會關連線
        codes.setdefault(tag, {}).setdefault(str(r.status_code), 0)
        codes[tag][str(r.status_code)] += 1
sent_s = time.time() - t0

# 等 Rustrak 處理完（第二階段寫資料庫是背景工作）
deadline = time.time() + 60
while time.time() < deadline:
    issues = httpx.get(f"{RT}/api/projects/1/issues", headers=H, params={"per_page": 100}).json()
    items = issues.get("items", issues) if isinstance(issues, dict) else issues
    total = sum(int(i.get("event_count", 0) or 0) for i in items)
    if total >= 180:
        break
    time.sleep(1)

res = {
    "requests": len(plan), "status_codes": codes, "send_seconds": round(sent_s, 2),
    "issues": [
        {k: i.get(k) for k in ("id", "short_id", "title", "value", "culprit", "event_count", "first_seen", "last_seen") if k in i}
        for i in items
    ],
    "raw_first_issue": items[0] if items else None,
}
json.dump(res, open(OUT, "w"), ensure_ascii=False, indent=1)
print(json.dumps({"requests": len(plan), "issues": len(items), "events": total}, ensure_ascii=False))
