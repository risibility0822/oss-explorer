#!/usr/bin/env python3
"""ops/bin/my_turn.py 的測試：假的 repo、工作區與時間，不連網路。跑法：python3 ops/tests/test_my_turn.py"""
import datetime as dt, json, os, subprocess, sys, tempfile, unittest
from pathlib import Path

SCRIPT = Path(__file__).resolve().parents[1] / "bin/my_turn.py"
DAY = "2026-12-31"
at = lambda t: (t if "T" in t else f"{DAY}T{t}:00") + "+08:00"


def rec(start: str, status: str = "ok", played: bool = True) -> dict:
    """data/runs.json 的一筆"""
    return {"startedAt": at(start), "status": status, "steps": {"played": "pass"} if played else {}}


def run(start: str, phase: str = "building", played: bool = False) -> dict:
    """工作區的 .run/current.json"""
    return {"startedAt": at(start), "phase": phase, "steps": {"played": {"status": "pass"}} if played else {}}


# 名稱, 時間, 該開始嗎, 其他條件（ai／oss＝origin 上的紀錄，ai_wt／oss_wt＝工作區的 run，prev＝上一次時間戳記）
CASES = [
    # 清晨時段
    ("04:59 太早", "04:59", False, {}),
    ("05:00 今天還沒跑", "05:00", True, {}),
    ("05:30 前一個時段沒跑到", "05:30", True, {}),
    ("05:30 本刊正在跑", "05:30", False, {"oss_wt": [run("05:02")]}),
    ("05:30 本刊已記錄失敗", "05:30", False, {"oss": [rec("05:02", "failed", False)]}),
    ("05:00 手動開始的 AI 探索誌還在跑", "05:00", False, {"ai_wt": [run("04:10")]}),
    ("05:30 手動開始的 AI 探索誌已做完", "05:30", True, {"ai": [rec("02:30")], "ai_wt": [run("02:30", "published", True)]}),
    ("05:00 只有昨天的紀錄和殘留檔", "05:00", True, {"ai": [rec("2026-12-30T08:31:00")], "oss": [rec("2026-12-30T05:01:00")], "ai_wt": [run("2026-12-30T08:31:00")], "oss_wt": [run("2026-12-30T05:01:00")]}),
    ("05:35 時段最後一分鐘", "05:35", True, {}),
    ("05:36 時段已過", "05:36", False, {}),
    # 錯過清晨：等 AI 探索誌
    ("06:00 錯過清晨", "06:00", False, {}),
    ("08:30 兩刊同時觸發", "08:30", False, {}),
    ("09:00 AI 探索誌正在跑", "09:00", False, {"ai_wt": [run("08:31")]}),
    ("09:30 AI 探索誌已發布、還在玩線上版", "09:30", False, {"ai": [rec("08:31", played=False)], "ai_wt": [run("08:31", "published")]}),
    ("10:00 AI 探索誌做完", "10:00", True, {"ai": [rec("08:31")], "ai_wt": [run("08:31", "published", True)]}),
    ("10:00 AI 探索誌記錄失敗", "10:00", True, {"ai": [rec("08:31", "failed", False)], "ai_wt": [run("08:31", "aborted")]}),
    ("11:00 AI 探索誌做完後又手動開一次", "11:00", False, {"ai": [rec("08:31")], "ai_wt": [run("08:31", "published", True), run("10:40")]}),
    ("12:00 AI 探索誌剛滿 3 小時", "12:00", False, {"ai_wt": [run("08:31")]}),
    ("12:30 AI 探索誌 3 小時停下、沒有紀錄", "12:30", True, {"ai_wt": [run("08:31")]}),
    ("11:00 本刊已出刊", "11:00", False, {"ai": [rec("08:31")], "oss": [rec("05:01")]}),
    ("11:00 本刊正在跑", "11:00", False, {"ai": [rec("08:31")], "oss_wt": [run("10:01")]}),
    # AI 探索誌整天沒開始
    ("13:30 連續兩次都沒看到", "13:30", True, {"prev": "13:00"}),
    ("14:00 Mac 剛醒，第一次看", "14:00", False, {}),
    ("16:00 時間戳記是睡前的", "16:00", False, {"prev": "13:00"}),
    ("14:00 Mac 晚醒，AI 探索誌正在跑", "14:00", False, {"ai_wt": [run("13:40")]}),
]


class MyTurn(unittest.TestCase):
    def ask(self, clock: str, ai=(), oss=(), ai_wt=(), oss_wt=(), prev=None) -> subprocess.CompletedProcess:
        with tempfile.TemporaryDirectory() as tmp:
            root = Path(tmp); env = {**os.environ, "NOW": at(clock), "STAMP": str(root / "stamp")}
            for name, records in (("AI", ai), ("OSS", oss)):
                repo = root / name; (repo / "data").mkdir(parents=True); (repo / "data/runs.json").write_text(json.dumps(records))
                git = lambda *a: subprocess.run(["git", "-C", str(repo), "-c", "user.name=t", "-c", "user.email=t@t", *a], check=True, capture_output=True)
                git("init", "-qb", "main"); git("add", "."); git("commit", "-qm", "x"); git("remote", "add", "origin", str(repo))
                env[f"{name}_REPO"] = str(repo)
            for name, runs in (("AI_WT", ai_wt), ("OSS_WT", oss_wt)):
                env[name] = str(root / name)
                for i, c in enumerate(runs):
                    d = root / name / f"w{i}/.run"; d.mkdir(parents=True); (d / "current.json").write_text(json.dumps(c))
            if prev:
                (root / "stamp").touch(); os.utime(root / "stamp", (dt.datetime.fromisoformat(at(prev)).timestamp(),) * 2)
            return subprocess.run([sys.executable, str(SCRIPT)], env=env, capture_output=True, text=True)

    def test_cases(self) -> None:
        for name, clock, go, kw in CASES:
            with self.subTest(name):
                r = self.ask(clock, **kw); print(f"{r.stdout.strip():<40} ← {name}")
                self.assertEqual((r.returncode, r.stdout[:2], r.stderr), (0, "go", "") if go else (1, "wa", ""))


if __name__ == "__main__":
    unittest.main()
