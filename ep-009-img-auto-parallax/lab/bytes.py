"""比較讀者要下載多少：建置期先算好深度圖 vs. 在讀者瀏覽器現場跑模型。
用法：python bytes.py <run 目錄>；輸出 bytes.json（原始大小與 gzip -9 後大小）"""
import gzip, json, os, sys, glob
run = sys.argv[1]
nm = os.path.join(run, 'node_modules')
def sz(p):
    b = open(p, 'rb').read()
    return {"file": os.path.relpath(p, run), "raw": len(b), "gzip": len(gzip.compress(b, 9))}
ver = json.load(open(os.path.join(nm, 'onnxruntime-web/package.json')))['version']
live = [sz(os.path.join(nm, 'img-auto-parallax/models/depth-anything-v2-small-q4f16.onnx')),
        sz(os.path.join(nm, 'onnxruntime-web/dist/ort-wasm-simd-threaded.asyncify.wasm')),
        sz(os.path.join(run, 'parallax.bundle.js'))]
pngs = [sz(p) for p in sorted(glob.glob(os.path.join(run, 'out-depth-anything/*.png')))]
pre = [sz(os.path.join(run, 'parallax.bundle.js'))] + pngs
res = {"onnxruntimeWeb": ver, "live": live, "precompiled": pre,
       "liveTotalGzip": sum(x['gzip'] for x in live),
       "precompiledOneImageGzip": pre[0]['gzip'] + round(sum(x['gzip'] for x in pngs) / len(pngs)),
       "depthPngAvgRaw": round(sum(x['raw'] for x in pngs) / len(pngs))}
json.dump(res, open(os.path.join(run, 'bytes.json'), 'w'), indent=1)
print(json.dumps(res, indent=1))
