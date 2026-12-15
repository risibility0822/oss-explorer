"""For every sample: run pdfcraft fix (mark covers as /Redact + apply), then check with an
independent reader (PyMuPDF) whether the secret is still extractable, and whether the public line survived."""
import json, subprocess, sys, os, fitz
S, RC, OUTD = sys.argv[1], sys.argv[2], sys.argv[3]; os.makedirs(OUTD, exist_ok=True)
rows = []
for c in json.load(open(os.path.join(S, "cases.json"))):
    p = os.path.join(S, c["file"]); o = os.path.join(OUTD, c["file"].replace(".pdf", "-fixed.pdf"))
    rep = json.loads(subprocess.run([RC, "fix", p, o], capture_output=True, text=True).stdout)
    txt = "".join(pg.get_text() for pg in fitz.open(o)) if os.path.exists(o) else ""
    rows.append({"file": c["file"], "ok": rep.get("ok"), "marks_added": rep.get("marks_added"), "glyphs_removed": rep.get("glyphs_removed"),
                 "after_findings": len(rep.get("after", {}).get("findings", []) or []),
                 "secret_left": ("0912-345-678" in txt) or ("A123456789" in txt), "public_kept": "Public line stays readable." in txt,
                 "in_bytes": os.path.getsize(p), "out_bytes": rep.get("bytes")})
json.dump(rows, open("fix_check.json", "w"), ensure_ascii=False, indent=1)
for r in rows: print(r)
