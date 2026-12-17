"""Compare browser vs native results (lab/out/*.json) and print a summary table."""
import json, glob, os
os.chdir(os.path.dirname(os.path.abspath(__file__)))
res = {}
for n in ["northwind-annual-report-2025", "federal-register-2020-17221", "nics-background-checks-2015-11"]:
    b = json.load(open(f"out/browser-{n}.json")); a = json.load(open(f"out/native147-{n}.json")); c = json.load(open(f"out/native159-{n}.json"))
    qs = list(b["q"])
    same147 = sum(b["q"][q]["top10"] == a["q"][q]["top10"] and b["q"][q]["pack"] == a["q"][q]["pack"] for q in qs)
    same159 = sum(b["q"][q]["top10"] == c["q"][q]["top10"] and b["q"][q]["pack"] == c["q"][q]["pack"] for q in qs)
    top1_159 = sum(b["q"][q]["top10"][:1] == c["q"][q]["top10"][:1] for q in qs)
    res[n] = {"queries": len(qs), "identical_vs_pdfium147": same147, "identical_vs_pdfium159": same159, "top1_same_vs_pdfium159": top1_159,
              "blocks": [b["info"]["blocks"], a["blocks"], c["blocks"]], "fullTokens": b["info"]["fullTokens"],
              "pages": b["info"]["pages"], "extract_ms": b["extract_ms"], "open_ms": b["open_ms"],
              "pack_used_median": sorted(b["q"][q]["used"] for q in qs)[len(qs) // 2],
              "search_ms_median": sorted(b["q"][q]["ms"] for q in qs)[len(qs) // 2],
              "pdfium": [a["pdfium"], c["pdfium"]]}
print(json.dumps(res, indent=1))
