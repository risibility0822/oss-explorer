"""Glue between the page and the unmodified pdfctx package (runs inside Pyodide)."""
import json
import shutil
import time
from pathlib import Path

import pyboot  # noqa: F401  (installs the pypdfium2 stand-in)
import shim_pypdfium2
from pdfctx import __version__
from pdfctx import context as ctx
from pdfctx.library import Library

_lib = None
_n = 0


def open_document(path, extracted_json):
    """Index one file that the page wrote to `path`. extracted_json: PDFium data for a PDF, else ''."""
    global _lib, _n
    if _lib is not None:
        _lib.close()
    _n += 1
    if extracted_json:
        shim_pypdfium2.register(path, extracted_json)
    t = time.perf_counter()
    _lib = Library(Path(f"/work/idx{_n}.db"), roots=[Path(path).parent])
    ms = (time.perf_counter() - t) * 1000
    docs = _lib.store.list_documents()
    if not docs:
        return json.dumps({"status": "failed", "error": "unsupported file type"})
    d = docs[0]
    blocks = _lib.store.blocks_for(d.id)
    return json.dumps({
        "status": d.status, "error": d.error, "title": d.title, "pages": d.pages,
        "blocks": len(blocks), "tables": sum(b.kind == "table" for b in blocks),
        "headings": sum(b.kind == "heading" for b in blocks),
        "sections": len(_lib.store.sections_for(d.id)),
        "fullTokens": sum(b.tokens for b in blocks), "indexMs": round(ms), "version": __version__,
    })


def pack(query, budget):
    """Library.context_pack, step by step, so each block also carries its search rank (1 = best).
    Same calls as pdfctx/library.py: _search(k=50, per_page_cap=3) then context.context_pack."""
    t = time.perf_counter()
    hits = _lib._search(query, None, k=50, per_page_cap=3)
    r = {"query": query, **ctx.context_pack(_lib.store, hits, int(budget))}
    ms = (time.perf_counter() - t) * 1000
    rank = {}
    for i, h in enumerate(hits, 1):
        rank.setdefault(h.block_id + (h.unit_id if h.unit_kind == "row" else ""), i)
        rank.setdefault(h.block_id, i)
    for s in r["sections"]:
        for b in s["blocks"]:
            row = _lib.store.get_block(b["block_id"])
            b["bbox"] = list(row.bbox)
            b["tokens"] = -(-len(b["text"]) // 4)
            b["rank"] = rank.get(b["block_id"] + b.get("unit_id", ""), rank.get(b["block_id"]))
    r["ms"] = round(ms, 1)
    return json.dumps(r, ensure_ascii=False)
