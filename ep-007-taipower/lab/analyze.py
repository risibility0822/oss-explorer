"""把台電「過去電力供需資訊」CSV 分類成燃料別，算出本集的發現，並輸出 Demo 用的精簡 JSON。
用法：python3 -I lab/analyze.py lab/power_raw.csv  （輸出 lab/findings.json 與 ../power.json）"""
import csv, json, sys, re, statistics, collections, pathlib
src = pathlib.Path(sys.argv[1]); here = pathlib.Path(__file__).resolve().parent
rows = list(csv.reader(open(src, encoding="utf-8-sig"))); head, rows = rows[0], rows[1:]
num = lambda x: float(x) if x.strip() not in ("", "-") else 0.0

def kind(col):
    n = col.split("(萬瓩)")[0].strip()
    if n.startswith("核"): return "nuclear"
    if n in ("風力發電",): return "wind"
    if n in ("太陽能發電",): return "solar"
    if n in ("明潭", "大觀二"): return "pumped"        # 抽蓄水力：晚上抽水、尖峰放水
    if n in ("德基","青山","谷關","天輪","馬鞍","萬大","大觀","鉅工","碧海","立霧","龍澗","卓蘭","水里","其他小水力"): return "hydro"
    if re.match(r"^(林口|台中|和平|麥寮)#", n) or re.match(r"^興達#[1-4]$", n) or re.match(r"^大林#[12]$", n): return "coal"
    if n.startswith(("大潭","通霄","興達 (","南部","大林(#5","海湖","國光","新桃","星彰","星元","嘉惠","豐德")): return "gas"
    if n.startswith(("協和","氣渦輪","離島")): return "oil"
    if n.startswith("汽電共生"): return "cogen"
    raise SystemExit(f"沒分類到：{col}")

unit_cols = head[7:]
kinds = {c: kind(c) for c in unit_cols}
ORDER = ["nuclear", "coal", "gas", "cogen", "oil", "hydro", "pumped", "wind", "solar"]
days = []; FIXED = []
for r in rows:
    v = dict(zip(head, map(num, r[1:] and [r[0]] + r[1:])))
    d = {"date": r[0], "cap": num(r[1]), "load": num(r[2]), "res": num(r[3]), "pct": num(r[4]),
         "ind": num(r[5]), "home": num(r[6])}
    calc = round((d["cap"] - d["load"]) / d["load"] * 100, 2)
    if abs(calc - d["pct"]) > 0.2:   # 原始檔有幾天少了小數點（20.02 寫成 202），用備轉容量÷尖峰負載重算
        FIXED.append({"date": d["date"], "raw": d["pct"], "fixed": calc}); d["pct"] = calc
    mix = collections.OrderedDict((k, 0.0) for k in ORDER)
    for c, x in zip(head[7:], r[7:]): mix[kinds[c]] += num(x)
    d["mix"] = {k: round(x, 1) for k, x in mix.items()}
    d["listed"] = round(sum(mix.values()), 1)
    d["other"] = round(d["load"] - d["listed"], 1)   # 尖峰負載減掉表上逐項列出的機組
    days.append(d)

def light(d):  # 台電供電燈號（以備轉容量率／備轉容量判斷）
    if d["res"] < 50: return "black"
    if d["res"] < 90: return "red"
    if d["pct"] <= 6: return "orange"
    if d["pct"] < 10: return "yellow"
    return "green"

nuc_days = [d for d in days if d["mix"]["nuclear"] > 0]
last_nuc = nuc_days[-1] if nuc_days else None
lights = collections.Counter(light(d) for d in days)
low = sorted(days, key=lambda d: d["pct"])[:5]
peak = max(days, key=lambda d: d["load"])
by_month = collections.defaultdict(list)
for d in days: by_month[d["date"][:6]].append(d)
solar_month = {m: {"avg_solar_at_peak": round(statistics.mean(x["mix"]["solar"] for x in ds), 1),
                   "zero_solar_days": sum(1 for x in ds if x["mix"]["solar"] < 1), "days": len(ds),
                   "avg_load": round(statistics.mean(x["load"] for x in ds), 1),
                   "avg_pct": round(statistics.mean(x["pct"] for x in ds), 2)} for m, ds in sorted(by_month.items())}
zero_solar = [d for d in days if d["mix"]["solar"] < 1]
def yr(y, key): xs = [d for d in days if d["date"].startswith(y)]; return xs
summer = lambda y: [d for d in days if d["date"][:6] in (f"{y}06", f"{y}07", f"{y}08", f"{y}09")]
def avgmix(ds): return {k: round(statistics.mean(d["mix"][k] for d in ds), 1) for k in ORDER} | {"other": round(statistics.mean(d["other"] for d in ds), 1), "load": round(statistics.mean(d["load"] for d in ds), 1), "pct": round(statistics.mean(d["pct"] for d in ds), 2), "n": len(ds)}

out = {
    "source": str(src.name), "rows": len(days), "first": days[0]["date"], "last": days[-1]["date"],
    "unitColumns": len(unit_cols), "kinds": {k: [c for c in unit_cols if kinds[c] == k] for k in ORDER},
    "lastNuclearDay": last_nuc and {"date": last_nuc["date"], "nuclear": last_nuc["mix"]["nuclear"]},
    "nuclearDays": len(nuc_days),
    "lights": dict(lights),
    "lowestPct": [{k: d[k] for k in ("date", "pct", "res", "load", "cap")} for d in low],
    "maxLoad": {k: peak[k] for k in ("date", "load", "pct", "res")} | {"mix": peak["mix"]},
    "zeroSolarPeakDays": len(zero_solar), "zeroSolarShare": round(len(zero_solar) / len(days), 3),
    "solarByMonth": solar_month,
    "summer2025": avgmix(summer("2025")), "summer2026": avgmix(summer("2026")),
    "otherShare": {"min": min(d["other"] for d in days), "max": max(d["other"] for d in days),
                   "avg": round(statistics.mean(d["other"] for d in days), 1)},
    "pctFixed": FIXED,
    "summerZeroSolar": (lambda zs: {"days": len(zs), "sundays": sum(1 for d in zs if __import__("datetime").datetime.strptime(d["date"], "%Y%m%d").weekday() == 6), "saturdays": sum(1 for d in zs if __import__("datetime").datetime.strptime(d["date"], "%Y%m%d").weekday() == 5)})([d for d in days if d["date"][4:6] in ("05","06","07","08","09") and d["mix"]["solar"] < 1]),
    "sep2025": [{k: d[k] for k in ("date", "pct", "res", "load", "cap")} for d in days if "20250914" <= d["date"] <= "20250924"],
    "maxSolarAtPeak": max(({"date": d["date"], "solar": d["mix"]["solar"], "load": d["load"]} for d in days), key=lambda x: x["solar"]),
}
(here / "findings.json").write_text(json.dumps(out, ensure_ascii=False, indent=1), "utf-8")
# Demo 用：每天一列 [日期, 供電能力, 尖峰負載, 備轉率, 工業, 民生, *ORDER, 其他]
compact = {"order": ORDER + ["other"], "cols": ["date", "cap", "load", "pct", "ind", "home"],
           "days": [[d["date"], d["cap"], d["load"], d["pct"], d["ind"], d["home"]] + [d["mix"][k] for k in ORDER] + [d["other"]] for d in days]}
(here.parent / "power.json").write_text(json.dumps(compact, ensure_ascii=False, separators=(",", ":")), "utf-8")
print(json.dumps({k: out[k] for k in ("rows","first","last","lastNuclearDay","nuclearDays","lights","lowestPct","maxLoad","zeroSolarPeakDays","zeroSolarShare","summer2025","summer2026","otherShare","maxSolarAtPeak")}, ensure_ascii=False, indent=1))
