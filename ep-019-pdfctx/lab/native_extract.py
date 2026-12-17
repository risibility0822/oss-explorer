# Same extraction as proto/extract.js but through the real pypdfium2, for a char-by-char diff.
import sys, json, ctypes
import pypdfium2 as pdfium, pypdfium2.raw as c
pdf = pdfium.PdfDocument(sys.argv[1]); out = {"pages": []}
nb = ctypes.create_string_buffer(256); fl = ctypes.c_int()
for i in range(len(pdf)):
    p = pdf[i]; tp = p.get_textpage(); pg = {"w": p.get_width(), "h": p.get_height(), "code": [], "box": [], "weight": [], "fontname": []}
    for k in range(tp.count_chars()):
        code = c.FPDFText_GetUnicode(tp.raw, k); pg["code"].append(code)
        if not code or code < 32: pg["box"] += [0,0,0,0]; pg["weight"].append(0); pg["fontname"].append(""); continue
        try: pg["box"] += list(tp.get_charbox(k, loose=True))
        except Exception: pg["box"] += [None]*4
        pg["weight"].append(c.FPDFText_GetFontWeight(tp.raw, k))
        n = c.FPDFText_GetFontInfo(tp.raw, k, nb, 256, ctypes.byref(fl)); pg["fontname"].append(nb.value.decode("latin-1") if n <= 256 else "")
    out["pages"].append(pg)
print(json.dumps(out))
print(pdfium.PDFIUM_INFO, file=sys.stderr)
