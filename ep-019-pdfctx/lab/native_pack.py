"""Native reference: the same search + context_pack the browser page runs (proto/pdfctx_app.py), on the
real pypdfium2. Usage: python native_pack.py <pdf> <queries.json> <budget> > out.json"""
import json, sys, tempfile, shutil, time
from pathlib import Path
import pypdfium2
from pdfctx import context as ctx
from pdfctx.library import Library

pdf, qfile, budget = Path(sys.argv[1]), sys.argv[2], int(sys.argv[3])
qs = json.load(open(qfile))[pdf.name]
d = Path(tempfile.mkdtemp()); (d / "docs").mkdir(); shutil.copy(pdf, d / "docs" / pdf.name)
t = time.perf_counter(); lib = Library(d / "i.db", roots=[d / "docs"]); ms = (time.perf_counter() - t) * 1000
doc = lib.store.list_documents()[0]; blocks = lib.store.blocks_for(doc.id)
out = {"pdfium": str(pypdfium2.PDFIUM_INFO), "index_ms": round(ms), "blocks": len(blocks), "fullTokens": sum(b.tokens for b in blocks), "q": {}}
for q in qs:
    hits = lib._search(q, None, k=50, per_page_cap=3)
    pack = ctx.context_pack(lib.store, hits, budget)
    out["q"][q] = {"top10": [h.block_id.split(":")[1] + (":" + h.unit_id.split(":")[1] if h.unit_kind == "row" else "") for h in hits[:10]],
                   "pack": [b["block_id"].split(":")[1] for s in pack["sections"] for b in s["blocks"]], "used": pack["used_tokens"]}
print(json.dumps(out))
