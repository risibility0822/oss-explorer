"""Build the test corpus: one PDF per redaction pattern, each with a known answer.
All names/numbers are fictional. Run: venv/bin/python make_samples.py <outdir>"""
import sys, os, json
from reportlab.pdfgen import canvas
from reportlab.pdfbase import pdfmetrics
from reportlab.pdfbase.ttfonts import TTFont
import fitz  # PyMuPDF, only to add annotations / do a proper redaction for the control case

OUT = sys.argv[1]; os.makedirs(OUT, exist_ok=True)
pdfmetrics.registerFont(TTFont("ZH", "/usr/share/fonts/truetype/wqy/wqy-zenhei.ttc", subfontIndex=0))
SECRET = "Jordan Lee 0912-345-678"
ZH = "王小明 身分證 A123456789"

def base(path, draw_after=None, zh=False, draw_before=None, ink=(0, 0, 0)):
    c = canvas.Canvas(path, pagesize=(400, 200))
    if draw_before: draw_before(c)
    font = "ZH" if zh else "Helvetica"
    c.setFont(font, 14); c.setFillColorRGB(0, 0, 0)
    c.drawString(30, 150, "Public line stays readable.")
    c.setFillColorRGB(*ink); c.drawString(30, 110, ZH if zh else SECRET)
    if draw_after: draw_after(c)
    c.showPage(); c.save()

def black_box(c): c.setFillColorRGB(0, 0, 0); c.rect(25, 104, 260, 22, stroke=0, fill=1)
def white_box(c): c.setFillColorRGB(1, 1, 1); c.rect(25, 104, 260, 22, stroke=0, fill=1)
def gray_shade(c): c.setFillColorRGB(0.9, 0.9, 0.9); c.rect(25, 104, 260, 22, stroke=0, fill=1)
def marker(c): c.setStrokeColorRGB(0, 0, 0); c.setLineWidth(18); c.line(28, 115, 270, 115)
def box_first(c): black_box(c)  # drawn BEFORE the text: text sits on top, visible

cases = []
def add(name, expect, why, **kw):
    p = os.path.join(OUT, name + ".pdf"); base(p, **kw); cases.append({"file": name + ".pdf", "expect": expect, "why": why})

add("01-black-box", "leak", "黑色矩形畫在文字上，文字還在", draw_after=black_box)
add("02-black-box-zh", "leak", "同上，中文", draw_after=black_box, zh=True)
add("03-white-box", "leak", "白色矩形蓋住（修正液式）", draw_after=white_box)
add("04-marker-line", "leak", "粗黑線像麥克筆劃掉", draw_after=marker)
add("05-box-under-text", "clean", "黑底白字：黑框先畫、白字在上面看得見，不是遮蔽", draw_before=box_first, ink=(1, 1, 1))
add("06-table-shading", "clean", "表格淺灰底色先畫、字在上面，不是遮蔽", draw_before=gray_shade)
add("07-light-gray-box", "leak", "淺灰不透明框畫在字之後，字被完全蓋住", draw_after=gray_shade)

# annotation-based cases (PyMuPDF on top of the plain page)
def annot_case(name, expect, why, fn):
    tmp = os.path.join(OUT, "_tmp.pdf"); base(tmp)
    d = fitz.open(tmp); pg = d[0]; fn(d, pg)
    d.save(os.path.join(OUT, name + ".pdf")); d.close(); os.remove(tmp)
    cases.append({"file": name + ".pdf", "expect": expect, "why": why})

r = fitz.Rect(25, 200 - 126, 285, 200 - 104)  # PyMuPDF uses top-left origin
def hl(d, pg):
    a = pg.add_highlight_annot(r); a.set_colors(stroke=(0, 0, 0)); a.set_opacity(1); a.update()
def sq(d, pg):
    a = pg.add_rect_annot(r); a.set_colors(stroke=(0, 0, 0), fill=(0, 0, 0)); a.update()
def unapplied(d, pg): pg.add_redact_annot(r, fill=(0, 0, 0))
def proper(d, pg): pg.add_redact_annot(r, fill=(0, 0, 0)); pg.apply_redactions()
annot_case("08-black-highlight", "leak", "黑色螢光筆註解蓋住", hl)
annot_case("09-black-square-annot", "leak", "實心黑色方框註解", sq)
annot_case("10-unapplied-mark", "leak", "標了「塗黑」但忘了按套用", unapplied)
annot_case("11-proper-redaction", "clean", "真的塗黑（字已刪除）：對照組", proper)

# a scanned page: picture with the box burned in + an invisible OCR text layer
def scan(d, pg):
    pix = pg.get_pixmap(dpi=100)
    tmp_img = os.path.join(OUT, "_scan.png")
    # burn a black box into the picture
    import PIL.Image, PIL.ImageDraw
    pix.save(tmp_img); im = PIL.Image.open(tmp_img); dr = PIL.ImageDraw.Draw(im)
    s = 100 / 72; dr.rectangle([25 * s, (200 - 126) * s, 285 * s, (200 - 104) * s], fill="black"); im.save(tmp_img)
    nd = fitz.open(); np_ = nd.new_page(width=400, height=200)
    np_.insert_text((30, 200 - 150), "Public line stays readable.", fontsize=14, render_mode=3)
    np_.insert_text((30, 200 - 110), SECRET, fontsize=14, render_mode=3)
    np_.insert_image(np_.rect, filename=tmp_img, overlay=True)
    d.delete_page(0); d.insert_pdf(nd); os.remove(tmp_img)
annot_case("12-scan-ocr-layer", "leak", "掃描圖片上塗黑，但隱形 OCR 文字層還在（pdfcraft #3117 已知漏抓）", scan)

json.dump(cases, open(os.path.join(OUT, "cases.json"), "w"), ensure_ascii=False, indent=1)
print(len(cases), "cases")
