#!/usr/bin/env python3
"""Orca 排程的 precheck：現在輪到開源探索誌嗎？exit 0＝開始，其他＝這次先不跑，下一個時段再問。

兩刊共用一台 Mac，不能同時跑。05:00–05:35 是本刊的時段（AI 探索誌 08:30 開始）；錯過了就等 AI 探索誌做完。
除了自己的時間戳記，什麼都不改。測試：python3 ops/tests/test_my_turn.py
"""
import datetime as dt, glob, json, os, subprocess, sys

E, H = os.environ.get, os.path.expanduser("~")
AI, OSS = E("AI_REPO", f"{H}/projects/ai-explorer"), E("OSS_REPO", f"{H}/projects/oss-explorer")
AI_WT, OSS_WT = E("AI_WT", f"{H}/orca/workspaces/ai-explorer"), E("OSS_WT", f"{H}/orca/workspaces/oss-explorer")
STAMP = E("STAMP", "/tmp/oss-explorer-turn")
now = dt.datetime.fromisoformat(E("NOW")) if E("NOW") else dt.datetime.now(dt.timezone(dt.timedelta(hours=8)))


def recorded(repo: str) -> list[dict]:
    """origin/main 上今天的執行紀錄"""
    subprocess.run(["git", "-C", repo, "fetch", "-q", "origin", "main"], check=True, timeout=40)
    runs = json.loads(subprocess.check_output(["git", "-C", repo, "show", "origin/main:data/runs.json"]))
    return [r for r in runs if (r.get("startedAt") or "")[:10] == now.date().isoformat()]


def started(root: str) -> list[dict]:
    """這台 Mac 的工作區裡今天開始的 run（更早的是殘留檔）"""
    out = []
    for f in glob.glob(f"{root}/*/.run/current.json"):
        try:
            c = json.load(open(f, encoding="utf-8")); t = dt.datetime.fromisoformat(c["startedAt"])
        except (OSError, ValueError, KeyError, TypeError): continue
        if t.date() == now.date(): out.append({**c, "hours": (now - t).total_seconds() / 3600})
    return out


def live(c: dict) -> bool:
    """還在做：沒收尾，而且開始不到 3.5 小時（3 小時上限停下的 run 不會留紀錄）"""
    played = ((c.get("steps") or {}).get("played") or {}).get("status") == "pass"
    return c["hours"] < 3.5 and c.get("phase") != "aborted" and not (c.get("phase") == "published" and played)


def answer(go: bool, why: str) -> None:
    print("go:" if go else "wait:", why); sys.exit(0 if go else 1)


if recorded(OSS) or started(OSS_WT): answer(False, "開源探索誌今天已經跑過或正在跑")
ai_runs = started(AI_WT)
if any(map(live, ai_runs)): answer(False, "AI 探索誌正在跑")
if "05:00" <= now.strftime("%H:%M") <= "05:35": answer(True, "清晨時段")
ai = recorded(AI)
if ai or ai_runs: answer(True, "AI 探索誌今天已經結束")
if now.hour >= 13:   # 上一個時段（20–70 分鐘前）也沒看到它開始才算數：Mac 晚醒時兩刊的排程會同時觸發
    prev = os.path.getmtime(STAMP) if os.path.exists(STAMP) else 0
    open(STAMP, "w").close(); os.utime(STAMP, (now.timestamp(),) * 2)
    if 1200 <= now.timestamp() - prev <= 4200: answer(True, "AI 探索誌今天沒有開始")
answer(False, "AI 探索誌今天還沒開始")
