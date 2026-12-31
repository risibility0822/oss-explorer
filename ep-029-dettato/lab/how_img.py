"""out/how.json → ../how-1.png（只有透明度，頁面用 CSS 上色，深淺色都能用）"""
import json
from pathlib import Path
from PIL import Image
L = Path(__file__).parent; d = json.loads((L / "out/how.json").read_text())
for i, k in ((1, "spec"),):
    a = d[k]; T, K = len(a), len(a[0]); im = Image.new("LA", (T, K)); px = im.load()
    for t in range(T):
        for q in range(K): v = a[t][q]; px[t, K - 1 - q] = (0, int(255 * (min(1, v * 1.15) ** 1.6)))
    im = im.resize((500, 432), Image.BILINEAR); im.save(L.parent / f"how-{i}.png", optimize=True)
