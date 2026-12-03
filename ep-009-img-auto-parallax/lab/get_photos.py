"""從 scikit-image 0.25.2 內建資料取出 5 張範例照片（公眾領域／CC0）與機車的真實視差。
用法：python get_photos.py <run 目錄>"""
import os, sys
import numpy as np
import skimage.data as d
from PIL import Image
run = sys.argv[1]
os.makedirs(os.path.join(run, 'photos'), exist_ok=True)
for n in ['astronaut', 'coffee', 'chelsea', 'rocket']:
    Image.fromarray(getattr(d, n)()).save(os.path.join(run, f'photos/{n}.jpg'), quality=90)
l, r, disp = d.stereo_motorcycle()
Image.fromarray(l).save(os.path.join(run, 'photos/motorcycle.jpg'), quality=90)
np.save(os.path.join(run, 'moto_disp.npy'), disp)
