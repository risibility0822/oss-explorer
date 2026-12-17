"""Build a one-page Chinese lease PDF (invented text) to test Chinese search. Usage: python make_zh_sample.py out.pdf"""
import sys
from reportlab.pdfgen import canvas
from reportlab.pdfbase import pdfmetrics
from reportlab.pdfbase.cidfonts import UnicodeCIDFont
pdfmetrics.registerFont(UnicodeCIDFont("MSung-Light"))
c = canvas.Canvas(sys.argv[1] if len(sys.argv) > 1 else "zh-lease-sample.pdf")
lines = ["租賃契約書", "第一條 租金每月新臺幣兩萬元，於每月五日前支付。", "第二條 押金為兩個月租金，退租時無息返還。", "第三條 提前解約應於三十日前以書面通知。",
         "Article 4 The deposit is refunded within 30 days."]
y = 780
for s in lines:
    c.setFont("MSung-Light", 14); c.drawString(72, y, s); y -= 28
c.showPage(); c.save()
