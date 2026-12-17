"""Loose box of the first character of the Federal Register PDF under several pypdfium2 versions.
Run once per version: PYTHONPATH=<pypdfium2 install dir> python pdfium_sweep.py <pdf>; outputs one JSON line."""
import json, sys
import pypdfium2 as p
d = p.PdfDocument(sys.argv[1]); tp = d[0].get_textpage()
print(json.dumps({"pypdfium2": p.PYPDFIUM_INFO.tag if hasattr(p.PYPDFIUM_INFO, "tag") else str(p.PYPDFIUM_INFO), "pdfium": str(p.PDFIUM_INFO),
                  "chars_page1": tp.count_chars(), "loose_box_char0": list(tp.get_charbox(0, loose=True))}))
