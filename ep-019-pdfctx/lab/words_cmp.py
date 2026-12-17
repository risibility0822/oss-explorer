# Compare pdfctx's own page_words() on real pypdfium2 vs on the WASM extraction (through the shim).
import sys, json, importlib, difflib
sys.path.insert(0, str(__import__("pathlib").Path(__file__).resolve().parent / "src"))
pdf_path, wasm_json = sys.argv[1], sys.argv[2]
import pypdfium2 as real
from pdfctx.parse.lines import page_words
doc = real.PdfDocument(pdf_path)
nw = [page_words(doc[i]) for i in range(len(doc))]
native = [[w.text for w in a] for a in nw]
import shim_pypdfium2 as shim
shim.register("x.pdf", json.load(open(wasm_json)))
import pdfctx.parse.lines as L
L.pdfium_c = shim.raw
sd = shim.PdfDocument("x.pdf")
ww = [L.page_words(sd[i]) for i in range(len(sd))]
wasm = [[w.text for w in a] for a in ww]
tot = same = 0
for i, (a, b) in enumerate(zip(native, wasm)):
    sm = difflib.SequenceMatcher(a=a, b=b, autojunk=False)
    m = sum(bl.size for bl in sm.get_matching_blocks())
    tot += len(a); same += m
    if i < 2:
        for op in sm.get_opcodes():
            if op[0] != "equal":
                print(i, op[0], a[op[1]:op[2]][:6], b[op[3]:op[4]][:6]); 
print("native words", tot, "matched", same, round(same / tot, 4), "wasm words", sum(map(len, wasm)))
import statistics
d = [max(abs(x.x0-y.x0),abs(x.top-y.top),abs(x.x1-y.x1),abs(x.bottom-y.bottom)) for a,b in zip(nw,ww) for x,y in zip(a,b)]
print("box max diff", max(d), "median", statistics.median(d), "size diff", sum(x.size!=y.size for a,b in zip(nw,ww) for x,y in zip(a,b)), "bold diff", sum(x.bold!=y.bold for a,b in zip(nw,ww) for x,y in zip(a,b)))
x,y=nw[0][0],ww[0][0]; print(x); print(y)
