"""用另一套獨立的函式庫 pyembroidery 讀回檔案，看尺寸和針數。"""
import pyembroidery as P
for i in range(5):
    n = int(open(f"out/parity/{i}.points").read()); r = []
    for e in ("pes", "dst", "jef", "exp", "vp3"):
        p = P.read(f"out/parity/{i}.wasm.{e}"); b = p.bounds()
        r.append((sum(s[2] & 0xFF == P.STITCH for s in p.stitches), round((b[2] - b[0]) / 10, 1), round((b[3] - b[1]) / 10, 1)))
    assert len(set(r)) == 1, r
    print(f"{i} 引擎規劃 {n} 針；pyembroidery 讀回五種格式都是 {r[0][0]} 針（多出的是收線的固定針）、{r[0][1]} × {r[0][2]} mm")
