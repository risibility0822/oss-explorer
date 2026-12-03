"""把 img-auto-parallax-build 產生的深度圖跟 Middlebury 2014 機車的真實視差比對。
用法：python accuracy.py <run 目錄>（裡面要有 moto_disp.npy、out-<model>/motorcycle.depth.png）
輸出：accuracy.json（Spearman 等級相關、前後順序正確率）"""
import json, sys, os
import numpy as np
from PIL import Image
from scipy.stats import spearmanr

run = sys.argv[1]
disp = np.load(os.path.join(run, 'moto_disp.npy'))
if disp.ndim == 3:
    disp = disp[..., 0]
H, W = disp.shape
valid = np.isfinite(disp) & (disp > 0)
rng = np.random.default_rng(42)
res = {"groundTruth": "Middlebury 2014 Motorcycle（scikit-image 0.25.2 stereo_motorcycle，縮小 4 倍）",
       "validPixels": int(valid.sum()), "totalPixels": int(H * W), "models": {}}
for m in ['depth-anything', 'fastdepth']:
    p = os.path.join(run, f'out-{m}', 'motorcycle.depth.png')
    im = Image.open(p).convert('L')
    size = im.size
    d = np.asarray(im.resize((W, H), Image.BILINEAR), dtype=np.float64)
    rho = spearmanr(d[valid], disp[valid]).correlation
    # 隨機抽 20 萬組像素對，看「誰比較近」判斷對不對（真實視差差距 > 2 px 才算）
    idx = np.flatnonzero(valid.ravel())
    a = rng.choice(idx, 200000); b = rng.choice(idx, 200000)
    ga, gb = disp.ravel()[a], disp.ravel()[b]
    da, db = d.ravel()[a], d.ravel()[b]
    keep = np.abs(ga - gb) > 2
    agree = np.mean(np.sign(ga[keep] - gb[keep]) == np.sign(da[keep] - db[keep]))
    ties = np.mean(da[keep] == db[keep])
    res["models"][m] = {"mapSize": list(size), "spearman": round(float(rho), 4),
                        "pairOrderAgree": round(float(agree), 4), "pairTies": round(float(ties), 4),
                        "pairsCompared": int(keep.sum())}
json.dump(res, open(os.path.join(run, 'accuracy.json'), 'w'), ensure_ascii=False, indent=1)
print(json.dumps(res, ensure_ascii=False, indent=1))
