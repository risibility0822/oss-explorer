"""把 render.py 產生的 PNG 轉成頁面用的 WebP（寬 1200、品質 80），放到本集資料夾 maps/。"""
import os, sys
from PIL import Image
src, dst = sys.argv[1], os.path.join(sys.argv[2], "maps")
os.makedirs(dst, exist_ok=True)
for f in sorted(os.listdir(src)):
    if f.endswith(".png"):
        im = Image.open(os.path.join(src, f)).convert("RGB")
        o = os.path.join(dst, f[:-4] + ".webp")
        im.save(o, "WEBP", quality=80, method=6)
        print(f, "->", o, os.path.getsize(o) // 1024, "KB")
