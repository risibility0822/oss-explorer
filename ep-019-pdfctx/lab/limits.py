"""Two limits seen in the prototype, measured natively (pdfctx 0.4.1, pypdfium2 5.6.0 = PDFium 147):
1. Chinese queries: FTS5 unicode61 keeps a run of CJK characters as one token.
2. Three-column Federal Register: how many blocks are 1–3 characters of watermark/column debris.
Usage: python limits.py <zh.pdf> <federal-register.pdf>"""
import json, sys, tempfile, shutil
from pathlib import Path
from pdfctx.library import Library

def lib_for(pdf):
    d = Path(tempfile.mkdtemp()); (d / "docs").mkdir(); shutil.copy(pdf, d / "docs" / Path(pdf).name)
    return Library(d / "i.db", roots=[d / "docs"])

out = {}
zh = lib_for(sys.argv[1])
qs = ["押金", "提前解約", "租金", "押金為兩個月租金，退租時無息返還。", "deposit refunded"]
out["zh"] = {q: len(zh.search(q, k=5)["results"]) for q in qs}
fr = lib_for(sys.argv[2])
doc = fr.store.list_documents()[0]
bl = fr.store.blocks_for(doc.id)
tiny = [b for b in bl if len(b.text.replace(" ", "")) <= 3]
out["fedreg"] = {"blocks": len(bl), "tiny_blocks": len(tiny), "tiny_idx": [i for i, b in enumerate(bl) if len(b.text.replace(" ", "")) <= 3], "examples": [b.text for b in tiny[:12]]}
print(json.dumps(out, ensure_ascii=False, indent=1))
