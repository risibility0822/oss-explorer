"""把實測的原始輸出整理成頁面 Demo 用的小檔 ../demo-data.json（只搬資料、不改數字）。
每則事件對到哪個 issue：用 Rustrak 回傳的 issue（culprit＝哪支 API、value＝錯誤訊息）比對，並檢查加總等於 Rustrak 的 event_count。"""
import json, os, sys
LAB = os.path.dirname(os.path.abspath(__file__))
TAG = {"/checkout": "bug1", "/users/{uid}": "bug2", "/price/{name}": "bug3"}

def events(v):
    out = []
    for line in open(f"{LAB}/events_{v}.jsonl"):
        e = json.loads(line)
        exc = e["exception"]["values"][-1]
        fr = exc["stacktrace"]["frames"][-1]
        out.append({"bug": TAG[e["transaction"]], "type": exc["type"], "value": exc["value"],
                    "api": e["transaction"], "bytes": len(line.encode()),
                    "frame": {"file": os.path.basename(fr.get("filename", "")), "line": fr.get("lineno"),
                              "fn": fr.get("function"), "code": (fr.get("context_line") or "").strip()},
                    "fp": e.get("fingerprint"), "frames": len(exc["stacktrace"]["frames"]),
                    "inApp": sum(1 for f in exc["stacktrace"]["frames"] if f.get("in_app")),
                    "excBytes": len(json.dumps(e["exception"], default=str))})
    return out

data = {}
for v in ("A", "B"):
    t = json.load(open(f"{LAB}/traffic_{v}.json"))
    issues = [{"id": i["id"], "title": i["title"], "api": i["culprit"], "value": i["value"], "count": i["event_count"]} for i in t["issues"]]
    ev = events(v)
    seq = []
    for e in ev:
        cands = [k for k, i in enumerate(issues) if i["api"] == e["api"]]
        if len(cands) > 1:
            cands = [k for k in cands if issues[k]["value"] == e["value"]]
        assert len(cands) == 1, (v, e["value"], cands)
        seq.append(cands[0])
    for k, i in enumerate(issues):  # 對帳：每個 issue 的事件數＝Rustrak 回報的數字
        assert seq.count(k) == i["count"], (v, i["title"], seq.count(k), i["count"])
    data[v] = {"issues": issues, "events": [{"bug": e["bug"], "value": e["value"], "issue": s} for e, s in zip(ev, seq)]}
    if v == "A":
        data["sample"] = {}
        for e in ev:
            data["sample"].setdefault(e["bug"], e)
json.dump(data, open(f"{LAB}/../demo-data.json", "w"), ensure_ascii=False, separators=(",", ":"))
print({v: (len(data[v]["issues"]), len(data[v]["events"])) for v in ("A", "B")})
