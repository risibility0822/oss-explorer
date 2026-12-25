"""獨立檢查下載的檔案：PDF 用 PyMuPDF＋pikepdf 讀回，切割機 ZIP 用 Pillow＋XML 讀回。check(pdf, line, n, wh) 會丟 AssertionError。"""
import io, re, zipfile
import pikepdf, pymupdf
from PIL import Image
def check_pdf(path, line, n, wh):
    d = pymupdf.open(path); r = d[0].rect; assert abs(r.width / 72 * 25.4 - wh[0]) < .1 and abs(r.height / 72 * 25.4 - wh[1]) < .1, r
    strokes = [q for p in d for q in p.get_drawings() if q["type"] == "s"]; assert len(strokes) == (0 if line == "none" else n), (len(strokes), n)
    used = sum(len(p.get_image_info()) for p in d); assert used == n, (used, n)
    spots = set()
    with pikepdf.open(path) as f:
        for p in f.pages: spots |= {str(v[1]) for v in (p.Resources.get("/ColorSpace") or {}).values()}
    assert spots == ({"/CutContour"} if line == "spot" else set()), spots
    return {"pages": len(d), "mm": [round(r.width / 72 * 25.4, 1), round(r.height / 72 * 25.4, 1)], "cutPaths": len(strokes), "images": used, "spot": sorted(spots), "credit": "CC BY 4.0" in d[0].get_text()}
def check_zip(path, n, wh):
    z = zipfile.ZipFile(path); assert z.testzip() is None; names = z.namelist(); svgs = [z.read(x).decode() for x in names if x.endswith(".svg")]; pngs = [Image.open(io.BytesIO(z.read(x))) for x in names if x.endswith(".png")]
    assert len(svgs) == len(pngs) and sum(s.count("<path ") for s in svgs) == n and f'width="{wh[0]}mm"' in svgs[0]
    for i in pngs: assert i.mode == "RGBA" and abs(i.info["dpi"][0] - 300) < 1 and abs(i.width - wh[0] / 25.4 * 300) < 2, (i.size, i.info)
    # 切線中間不透明、紙角透明：圖和切線是同一個座標
    im = pngs[0]; assert im.getpixel((5, 5))[3] == 0
    for path_ in re.findall(r'd="M([^Z]+)Z', svgs[0]):
        q = [tuple(map(float, t.split())) for t in path_.split("L")]; y = (min(b for _, b in q) + max(b for _, b in q)) / 2; xs = sorted(a[0] + (y - a[1]) / (b[1] - a[1]) * (b[0] - a[0]) for a, b in zip(q, q[1:] + q[:1]) if (a[1] > y) != (b[1] > y))
        assert im.getpixel((round((xs[0] + xs[1]) / 2 / 25.4 * 300), round(y / 25.4 * 300)))[3] > 250
    return {"files": names, "cutPaths": n}
