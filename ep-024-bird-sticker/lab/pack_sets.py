"""把三個範例的圖各包成一個檔，開頁面時少發幾十個請求（GitHub Pages 短時間大量抓圖偶爾回 503）。用法：python3 lab/pack_sets.py"""
import json, re, zipfile
from pathlib import Path
H = Path(__file__).resolve().parent.parent; B = json.loads((H / "app/birds.json").read_text())["birds"]
by = {}
for b in B:
    for n in (b[3][1], b[3][0]): by.setdefault(n, b[0])
src = (H / "lab/src/app.js").read_text()
for k in ("tw", "us", "world"):
    names = re.search(rf'  {k}: "(.*?)"', src).group(1).split("\\n")
    with zipfile.ZipFile(H / f"app/set-{k}.zip", "w", zipfile.ZIP_STORED) as z:
        for n in names: z.write(H / f"app/birds/{by[n]}.webp", zipfile.ZipInfo(f"{by[n]}.webp").filename)
    print(k, len(names), (H / f"app/set-{k}.zip").stat().st_size)
