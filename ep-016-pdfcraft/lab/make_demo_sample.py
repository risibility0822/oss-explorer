"""The prototype's built-in example: a 2-page fictional settlement letter (示意) with 5 fake
redactions of different kinds, 1 real redaction and 1 dark header that is NOT a redaction.
Run: venv/bin/python make_demo_sample.py ../sample-agreement.pdf"""
import sys, fitz
from reportlab.pdfgen import canvas
from reportlab.pdfbase import pdfmetrics
from reportlab.pdfbase.ttfonts import TTFont
out = sys.argv[1]; tmp = out + ".tmp.pdf"
pdfmetrics.registerFont(TTFont("ZH", "/usr/share/fonts/truetype/wqy/wqy-zenhei.ttc", subfontIndex=0))
W, H = 595, 442  # shorter than A4 so the preview has no empty half page
c = canvas.Canvas(tmp, pagesize=(W, H))
def t(x, y, s, size=12, color=(0, 0, 0)): c.setFont("ZH", size); c.setFillColorRGB(*color); c.drawString(x, y, s)
# page 1
c.setFillColorRGB(0.1, 0.1, 0.1); c.rect(50, 360, 495, 34, stroke=0, fill=1)          # dark header drawn first
t(64, 371, "離職協議書（示意文件，人物與數字皆為虛構）", 15, (1, 1, 1))                  # white text on top: visible
t(60, 320, "甲方：星河科技股份有限公司")
t(60, 296, "乙方：陳美玲　（以下稱員工）")
t(60, 272, "身分證字號：F223456789")
t(60, 248, "通訊地址：台北市大安區和平東路一段 99 號 7 樓")
t(60, 210, "一、甲方同意給付乙方資遣費新臺幣 1,280,000 元整。")
t(60, 186, "二、乙方同意對本協議內容保密，不得對外揭露。")
t(60, 162, "三、本協議一式兩份，雙方各執一份為憑。")
c.setFillColorRGB(0, 0, 0); c.rect(92, 291, 52, 19, stroke=0, fill=1)                  # fake: black box over name
c.setStrokeColorRGB(0, 0, 0); c.setLineWidth(15); c.line(130, 277, 222, 277)            # fake: marker over ID
c.setFillColorRGB(1, 1, 1); c.rect(222, 205, 92, 19, stroke=0, fill=1)                  # fake: whiteout over amount
c.showPage()
# page 2
t(60, 380, "聯絡窗口")
t(60, 350, "人資部　林志豪　分機 2381")
t(60, 326, "手機：0912-345-678")
t(60, 302, "Email：hr.lin@example.com")
t(60, 260, "簽署日期：2026 年 12 月 1 日")
c.showPage(); c.save()

d = fitz.open(tmp)
p1, p2 = d[0], d[1]
def R(x0, y0, x1, y1): return fitz.Rect(x0, H - y1, x1, H - y0)   # PDF coords -> PyMuPDF top-left
a = p1.add_redact_annot(R(130, 243, 330, 262), fill=(0, 0, 0)); p1.apply_redactions()   # real: address gone
h = p2.add_highlight_annot(R(96, 321, 200, 339)); h.set_colors(stroke=(0, 0, 0)); h.set_opacity(1); h.update()  # fake: black highlight
p2.add_redact_annot(R(101, 297, 230, 315), fill=(0, 0, 0))                               # fake: marked, never applied
d.save(out, garbage=3, deflate=True); d.close()
import os; os.remove(tmp)
print("wrote", out)
