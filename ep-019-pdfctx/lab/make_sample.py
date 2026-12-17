"""Build the prototype's sample PDF: a fictional company's annual report (all names and numbers invented).
Deterministic: python make_sample.py out.pdf"""
import random
import sys

from reportlab.lib.pagesizes import letter
from reportlab.pdfgen import canvas

random.seed(19)
W, H = letter
M = 72
OUT = sys.argv[1]
c = canvas.Canvas(OUT, pagesize=letter)
c.setTitle("Northwind Cycles Annual Report 2025 (fictional sample)")
page = [1]
y = [H - M]

OPS = ["e-bike", "cargo bike", "service plan", "dealer network", "battery pack", "frame supply", "warranty program",
       "online store", "fleet leasing", "spare parts"]
VERBS = ["expanded", "reorganised", "reviewed", "streamlined", "renegotiated", "automated", "audited", "consolidated"]
REGIONS = ["the Netherlands", "Germany", "the Nordics", "the United Kingdom", "Taiwan", "the United States"]


POOL = [
    "The design team in Apeldoorn released two new frame sizes for riders under 1.60 metres.",
    "Dealer training moved online, which cut travel costs and reached twice as many mechanics.",
    "A new warehouse system lets dealers see stock levels for spare parts in real time.",
    "Customer satisfaction, measured after the first service, stayed above 8 out of 10.",
    "We replaced single-use packaging with reusable crates for deliveries to dealers.",
    "Average delivery time for spare parts fell from five working days to three.",
    "The share of bikes sold with a service plan rose for the third year in a row.",
    "Our app now reminds riders when their brakes and chain are due for a check.",
    "Two thirds of the electricity used in our plants comes from rooftop solar panels.",
    "Most frames now use recycled aluminium, which lowers emissions per bike.",
    "We ran safety training for every new employee within their first week.",
    "Returns under warranty were concentrated in early production batches of the cargo line.",
    "The internal audit team visited every plant and reported no major findings.",
    "We signed a three-year agreement with a logistics partner for European deliveries.",
    "Prices for steel parts were stable, while aluminium prices rose in the autumn.",
    "Marketing spending shifted from print advertising to test-ride events.",
    "The online store handled about 18% of e-bike orders, up from 15%.",
    "Fleet customers, such as delivery companies, ordered larger batches than before.",
    "We hired a head of quality from the automotive industry.",
    "New dealers must complete a two-day course before selling cargo bikes.",
]


def filler(n):
    return " ".join(POOL.pop(random.randrange(len(POOL))) if POOL else "" for _ in range(n)).strip()


def header_footer():
    c.setFont("Helvetica", 8)
    c.drawString(M, H - 40, "Northwind Cycles N.V. | Annual Report 2025 | Fictional sample document")
    c.drawRightString(W - M, 40, f"Page {page[0]}")


def new_page():
    c.showPage()
    page[0] += 1
    y[0] = H - M
    header_footer()


def need(h):
    if y[0] - h < M:
        new_page()


def heading(text, size=15):
    need(size * 3)
    y[0] -= size * 0.8
    c.setFont("Helvetica-Bold", size)
    c.drawString(M, y[0], text)
    y[0] -= size * 1.2


def para(text, size=10.5):
    c.setFont("Helvetica", size)
    words, line = text.split(), ""
    lines = []
    for w in words:
        t = (line + " " + w).strip()
        if c.stringWidth(t, "Helvetica", size) > W - 2 * M:
            lines.append(line)
            line = w
        else:
            line = t
    lines.append(line)
    for ln in lines:
        need(size * 1.5)
        c.setFont("Helvetica", size)
        c.drawString(M, y[0], ln)
        y[0] -= size * 1.45
    y[0] -= size * 0.6


def table(title, header, rows, size=10):
    need(size * 1.6 * (len(rows) + 3))
    c.setFont("Helvetica-Bold", size)
    c.drawString(M, y[0], title)
    y[0] -= size * 1.8
    cols = [M, M + 250, M + 340, M + 430]
    c.setFont("Helvetica-Bold", size)
    for x, h in zip(cols, header):
        (c.drawString if x == M else c.drawRightString)(x if x == M else x + 50, y[0], h)
    y[0] -= size * 1.5
    for r in rows:
        c.setFont("Helvetica-Bold" if r[0].startswith("Total") else "Helvetica", size)
        for x, v in zip(cols, r):
            (c.drawString if x == M else c.drawRightString)(x if x == M else x + 50, y[0], v)
        y[0] -= size * 1.45
    y[0] -= size


header_footer()
c.setFont("Helvetica-Bold", 26)
c.drawString(M, H - 200, "Northwind Cycles N.V.")
c.setFont("Helvetica", 16)
c.drawString(M, H - 230, "Annual Report 2025")
c.setFont("Helvetica", 10.5)
c.drawString(M, H - 260, "Fictional sample made for the OSS Explorer episode 019. All names and numbers are invented.")
new_page()

heading("1 Letter from the Chief Executive")
para("2025 was the year our cargo bikes went from a niche product to our second largest line. Revenue grew 14% to "
     "EUR 412.6 million and we opened assembly in Taichung, Taiwan, which now builds one in five of our frames.")
para(filler(1))
para("Our priorities for 2026 are a lighter battery pack, fewer warranty returns and a dealer network in the United "
     "States. The board proposes a dividend of EUR 0.48 per share, up from EUR 0.40.")
para(filler(1))

heading("2 Business Overview")
heading("2.1 Products", 12)
para("Northwind designs and sells e-bikes, cargo bikes and service plans. Bikes are sold through 640 independent "
     "dealers and our online store; service plans are sold with about a third of new bikes.")
para(filler(2))
heading("2.2 Manufacturing", 12)
para("Frames are welded in Taichung and in Apeldoorn; final assembly happens in Apeldoorn. Battery cells are bought "
     "from two suppliers under contracts that run until 2028.")
para(filler(2))

heading("3 Management's Discussion and Analysis")
heading("3.1 Revenue", 12)
para("Revenue rose to EUR 412.6 million (2024: EUR 361.9 million). Cargo bikes grew fastest, up 41%, while e-bike "
     "revenue grew 6% because of price cuts in the second half.")
table("Revenue by region (EUR thousands)", ["Region", "2025", "2024", "Change"], [
    ["Netherlands", "148,300", "139,800", "6%"], ["Germany", "121,900", "104,200", "17%"],
    ["Nordics", "52,700", "43,100", "22%"], ["United Kingdom", "38,400", "36,900", "4%"],
    ["Asia", "31,200", "22,600", "38%"], ["United States", "20,100", "15,300", "31%"],
    ["Total revenue", "412,600", "361,900", "14%"]])
para(filler(1))
heading("3.2 Margins and costs", 12)
para("Gross margin fell to 31.8% from 33.5%, mainly because battery cells cost more in the first half. Operating "
     "expenses rose 9%, less than revenue.")
para(filler(2))
heading("3.3 Liquidity and capital resources", 12)
para("Cash from operations was EUR 48.2 million. We spent EUR 36.7 million on property, plant and equipment, most of "
     "it on the Taichung frame line, and ended the year with EUR 61.0 million of cash.")
para(filler(2))

heading("4 Risk Factors")
para("Battery supply. Two suppliers provide all of our battery cells. A disruption at either would delay deliveries "
     "for several months.")
para("Seasonality. More than 40% of bikes are sold between March and June; a cold or wet spring lowers revenue.")
para("Currency. About 12% of revenue is earned in US dollars and British pounds, while most costs are in euros and "
     "New Taiwan dollars.")
para(filler(1))

heading("5 Legal Proceedings")
para("In May 2025 a former distributor in Belgium filed a claim of EUR 4.2 million for termination of its contract. "
     "The company disputes the claim and has not recorded a provision. A hearing is scheduled for March 2026.")
para("A product recall of 1,180 cargo bikes for a loose kickstand bolt was completed in September 2025 at a cost of "
     "EUR 0.6 million.")
para(filler(1))

new_page()
heading("6 Financial Statements")
heading("6.1 Consolidated Income Statement", 12)
table("Consolidated income statement (EUR thousands)", ["", "2025", "2024", ""], [
    ["Revenue", "412,600", "361,900", ""], ["Cost of sales", "(281,400)", "(240,700)", ""],
    ["Gross profit", "131,200", "121,200", ""], ["Selling and distribution", "(58,900)", "(53,800)", ""],
    ["Research and development", "(21,300)", "(18,600)", ""], ["General and administrative", "(19,800)", "(18,700)", ""],
    ["Operating income", "31,200", "30,100", ""], ["Net finance costs", "(3,100)", "(2,400)", ""],
    ["Income tax", "(7,000)", "(6,900)", ""], ["Net income", "21,100", "20,800", ""]])
new_page()
heading("6.2 Consolidated Balance Sheet", 12)
table("Consolidated balance sheet at 31 December (EUR thousands)", ["", "2025", "2024", ""], [
    ["Property, plant and equipment", "142,500", "118,300", ""], ["Inventories", "96,400", "81,000", ""],
    ["Trade receivables", "38,900", "33,500", ""], ["Cash and cash equivalents", "61,000", "57,600", ""],
    ["Total assets", "338,800", "290,400", ""], ["Borrowings", "84,000", "70,000", ""],
    ["Trade payables", "52,300", "44,100", ""], ["Total equity", "202,500", "176,300", ""]])
new_page()
heading("6.3 Consolidated Cash Flow Statement", 12)
table("Consolidated cash flow statement (EUR thousands)", ["", "2025", "2024", ""], [
    ["Net cash from operating activities", "48,200", "41,700", ""],
    ["Purchases of property, plant and equipment", "(36,700)", "(22,900)", ""],
    ["Net cash used in investing activities", "(38,100)", "(24,000)", ""],
    ["Dividends paid", "(16,000)", "(14,400)", ""], ["Net increase in cash", "3,400", "5,900", ""]])
para(filler(1))

heading("7 Employees")
para("At year end Northwind employed 1,412 people (2024: 1,236), of whom 286 work in Taichung. Staff turnover was 9%.")
para(filler(2))
heading("8 Outlook")
para("For 2026 we expect revenue growth of 8 to 12% and capital expenditure of about EUR 25 million, lower than in "
     "2025 because the Taichung line is complete.")
para(filler(1))

heading("9 Sustainability")
para("Scope 1 and 2 emissions fell 18% to 3,950 tonnes of CO2 equivalent, mainly because the Taichung plant installed "
     "1.2 MW of rooftop solar panels in April 2025. Scope 3 emissions, mostly from battery cells and aluminium, are "
     "estimated at 61,000 tonnes and are not yet audited.")
para("We collected 9,400 used battery packs through dealers and sent 92% of them to certified recyclers. The rest were "
     "refurbished and sold as replacement packs for older e-bikes.")
table("Environmental indicators", ["Indicator", "2025", "2024", "Change"], [
    ["Scope 1 and 2 (tonnes CO2e)", "3,950", "4,820", "-18%"], ["Energy use (MWh)", "14,300", "13,900", "3%"],
    ["Recycled aluminium share", "71%", "58%", "+13 pt"], ["Battery packs collected", "9,400", "6,100", "54%"],
    ["Waste to landfill (tonnes)", "210", "260", "-19%"]])
heading("10 Corporate Governance")
para("The supervisory board has five members, two of them women. It met nine times in 2025; attendance was 96%. "
     "The audit committee met four times and reviewed the battery supply contracts in detail.")
para("The external auditor is Van Dijk & Partners Accountants, appointed in 2023. Audit fees were EUR 410,000, and "
     "fees for other services were EUR 35,000.")
heading("11 Remuneration")
para("The chief executive received a base salary of EUR 520,000 and a bonus of EUR 180,000, which is 35% of salary; "
     "the bonus target is 50%. The bonus was lower than target because the gross margin goal was missed.")
table("Remuneration of the management board (EUR thousands)", ["Member", "Salary", "Bonus", "Shares"], [
    ["Chief executive", "520", "180", "240"], ["Chief financial officer", "410", "140", "160"],
    ["Chief operating officer", "390", "120", "150"], ["Total", "1,320", "440", "550"]])
heading("12 Notes to the Financial Statements")
heading("12.1 Property, plant and equipment", 12)
para("Additions of EUR 36.7 million include EUR 24.5 million for the second frame line in Taichung and EUR 6.2 million "
     "for painting robots in Apeldoorn. Depreciation was EUR 12.5 million.")
heading("12.2 Borrowings", 12)
para("Borrowings consist of a EUR 60 million bank loan maturing in 2029 at a variable rate of Euribor plus 1.9%, and a "
     "EUR 24 million revolving credit facility. The loan requires net debt to stay below 2.5 times operating income "
     "before depreciation; at year end the ratio was 0.4.")
heading("12.3 Employees by country", 12)
table("Employees at 31 December", ["Country", "2025", "2024", "Change"], [
    ["Netherlands", "842", "801", "41"], ["Taiwan", "286", "174", "112"], ["Germany", "164", "151", "13"],
    ["Other", "120", "110", "10"], ["Total", "1,412", "1,236", "176"]])
heading("12.4 Events after the reporting period", 12)
para("In January 2026 the company agreed to buy Pedalwerk GmbH, a cargo bike rental company in Berlin, for EUR 7.5 "
     "million. The purchase is expected to close in the second quarter of 2026.")
c.save()
print("pages", page[0])
