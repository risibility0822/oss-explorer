"""產生頁面「發現二」用的並排小圖：機車照片、真實視差（Middlebury 雙鏡頭量測）、兩個模型的深度圖，都縮成 370 寬。
用法：python make_figs.py <run 目錄> <輸出目錄>"""
import sys, os
import numpy as np
from PIL import Image
run, out = sys.argv[1], sys.argv[2]
W = 370
disp = np.load(os.path.join(run, 'moto_disp.npy'))
if disp.ndim == 3: disp = disp[..., 0]
v = np.isfinite(disp) & (disp > 0)
lo, hi = np.percentile(disp[v], [1, 99])
g = np.clip((disp - lo) / (hi - lo), 0, 1) * 255
g[~v] = 0
def save(im, name):
    im = im.resize((W, round(im.height * W / im.width)), Image.LANCZOS)
    im.save(os.path.join(out, name), quality=82)
save(Image.fromarray(g.astype(np.uint8)), 'moto-gt.webp')
save(Image.open(os.path.join(run, 'photos/motorcycle.jpg')), 'moto-photo.webp')
for m, k in [('depth-anything', 'da'), ('fastdepth', 'fd')]:
    save(Image.open(os.path.join(run, f'out-{m}/motorcycle.depth.png')).convert('L'), f'moto-{k}.webp')
print('ok')
