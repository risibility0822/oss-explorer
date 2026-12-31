#!/usr/bin/env python3
"""把 TalktoFit 的 data/（約 286 MB）重新編碼成網頁載得動的小檔。684 個動作和全部錯誤示範都留著，只降低小數精度；只取一個身體（male），不然超過每集 20 MB。

用法：python3 -I pack.py <repo>/data <輸出資料夾>
每個輸出檔 = gzip( uint32 標頭長度 + JSON 標頭 + 各陣列 )。解碼在 src/unpack.js，誤差由 parity.mjs 量。
  姿勢矩陣（12 個 float32）→ 四元數 int16（1/4096）＋位置 int16（0.4 公釐），對時間取差值
  頂點座標 float32 → int16；法線 float32 → int8；索引 uint16 → 差值
"""
import gzip, json, struct, sys, multiprocessing as mp
from pathlib import Path
import numpy as np

ROT, POS, GEO, NRM = 4096, 2500, 5e-4, 15   # 四元數刻度、位置 0.4 公釐、器材 0.5 公釐、法線 15 級

def planes(a):               # 高位、低位元組分開放，gzip 壓得更小
    b = a.astype('<i2').reshape(-1).view(np.uint8).reshape(-1, 2)
    return b[:, 0].tobytes() + b[:, 1].tobytes()

def delta(a):                # 沿第 0 軸取差值（int16 溢位會自然繞回來）
    a = a.astype(np.int16); d = a.copy(); d[1:] = a[1:] - a[:-1]; return d

def quats(m):                # (n,3,3) → (n,4) xyzw
    t = np.stack([m[:,0,0]-m[:,1,1]-m[:,2,2], m[:,1,1]-m[:,0,0]-m[:,2,2], m[:,2,2]-m[:,0,0]-m[:,1,1], m[:,0,0]+m[:,1,1]+m[:,2,2]], 1)
    x = np.array([m[:,2,1]-m[:,1,2], m[:,0,2]-m[:,2,0], m[:,1,0]-m[:,0,1]]).T
    q = np.empty((len(m), 4)); best = t.argmax(1)
    s = {(0,1):m[:,1,0]+m[:,0,1], (0,2):m[:,0,2]+m[:,2,0], (1,2):m[:,2,1]+m[:,1,2]}
    for k in range(4):
        i = best == k; v = 1 + t[:, k]
        for c in range(4):
            if c == k: q[i, c] = v[i]
            elif k == 3: q[i, c] = x[i, c]
            elif c == 3: q[i, c] = x[i, k]
            else: q[i, c] = s[(min(c,k), max(c,k))][i]
    return q / np.linalg.norm(q, axis=1, keepdims=True)

def enc_pose(a, joints):
    m = a.reshape(-1, joints, 3, 4).astype(np.float64)
    q = quats(m[..., :3].reshape(-1, 3, 3)).reshape(-1, joints, 4)
    for i in range(1, len(q)):
        q[i][(q[i] * q[i-1]).sum(1) < 0] *= -1
    v = np.concatenate([np.round(q * ROT), np.round(m[..., 3] * POS)], 2)
    assert abs(v).max() < 32768
    return {'e': 'pose', 'j': joints, 'n': a.size, 'r': ROT, 't': POS}, planes(delta(v).reshape(len(v), -1).T)

def enc_float(a, width, step=5e-5):
    if not a.size: return {'e': 'f', 'w': width, 's': 1, 'n': 0}, b''
    top = float(np.abs(a).max()) or 1.0; s = max(top / 32700, step)
    v = np.round(a.reshape(-1, width) / s)
    return {'e': 'f', 'w': width, 's': s, 'n': a.size}, planes(delta(v).T)

def enc_index(a):
    return {'e': 'u', 'n': a.size}, planes(delta(a.view(np.int16)))

def write(out, header, arrays):
    h = {k: v for k, v in header.items() if k != 'layout'}; h['a'] = {k: m for k, (m, _) in arrays.items()}
    j = json.dumps(h, separators=(',', ':')).encode()
    out.parent.mkdir(parents=True, exist_ok=True)
    out.write_bytes(gzip.compress(struct.pack('<I', len(j)) + j + b''.join(b for _, b in arrays.values()), 9, mtime=0))
    return out.stat().st_size

def clip(job):
    src, out, joints = job
    b = src.read_bytes(); s = struct.unpack('<I', b[4:8])[0]; h = json.loads(b[8:s])
    paths = set(h['paths'].values()); timing = {'depth', *(h.get('timings') or {}).values()}; arrays = {}
    n = joints[h['rig']]
    assert not h.get('offsets')
    for k, (o, z) in h['layout'].items():
        if k in paths: arrays[k] = enc_pose(np.frombuffer(b, '<f4', z // 4, s + o), n)
        elif k in timing: arrays[k] = enc_float(np.frombuffer(b, '<f4', z // 4, s + o), 1)
        elif k.endswith('Bar') and k[:-3] in paths: arrays[k] = enc_float(np.frombuffer(b, '<f4', z // 4, s + o), 3)
        elif k.endswith('Parts') and k[:-5] in paths: arrays[k] = enc_float(np.frombuffer(b, '<f4', z // 4, s + o), 6 * sum(len(p) == 4 for p in h['parts']))
        elif k.endswith('Rigid') and k[:-5] in paths: arrays[k] = enc_float(np.frombuffer(b, '<f4', z // 4, s + o), 7 * len(h['rigid']))
        else: arrays[k] = enc_index(np.frombuffer(b, '<u2', z // 2, s + o))
    h.pop('rigHash')
    return len(b), write(out, h, arrays)

def pair(job):
    src, out = job
    h = json.loads(src.with_suffix('.json').read_text()); b = src.read_bytes(); arrays = {}
    for k, (o, z) in h['layout'].items():
        if k in ('weld', 'uv', 'indices'): arrays[k] = enc_index(np.frombuffer(b, '<u2', z // 2, o))
        elif k in ('spans', 'bones'): arrays[k] = ({'e': 'b', 'n': z}, b[o:o+z])
        elif k == 'normals': arrays[k] = ({'e': 'n', 'n': z // 4, 's': NRM}, np.round(np.frombuffer(b, '<f4', z // 4, o) * NRM).astype(np.int8).reshape(-1, 3).T.tobytes())
        else: arrays[k] = enc_float(np.frombuffer(b, '<f4', z // 4, o), 4 if k == 'bind' else 3, 2e-4 if k == 'bind' else GEO)
    return len(b), write(out, h, arrays)

BASE, STEP = 'body-grip-male', 1e-4
def rig(src, out, name):     # 六副骨架幾乎一樣：共同的只存一次，其他存跟 BASE 的差
    def load(n):
        h = json.loads((src / f'{n}.json').read_text()); b = (src / f'{n}.bin').read_bytes()
        t = {'spans': ('u1', 1), 'bones': ('u1', 1), 'bind': ('<f4', 4)}
        return h, {k: np.frombuffer(b, t.get(k, ('<u2', 2))[0], z // t.get(k, ('', 2))[1], o) for k, (o, z) in h['layout'].items()}
    h, a = load(name); h0, a0 = load(BASE); arrays = {}
    v = np.round(a['bind'].reshape(-1, 4) / STEP).astype(np.int64); assert abs(v).max() < 32768
    if name != BASE:
        where, c = {}, 0
        v0 = np.round(a0['bind'].reshape(-1, 4) / STEP).astype(np.int64)
        for i, n in enumerate(a0['spans']):
            for _ in range(n): where[i, h0['joints'][a0['bones'][c]]] = c; c += 1
        c = 0
        for i, n in enumerate(a['spans']):
            for _ in range(n):
                at = where.get((i, h['joints'][a['bones'][c]]))
                if at is not None: v[c] -= v0[at]
                c += 1
        for k in ('weld', 'uv', 'indices'): assert np.array_equal(a[k], a0[k])
        h['base'] = BASE
    else:
        for k in ('weld', 'uv', 'indices'): arrays[k] = enc_index(a[k])
    for k in ('spans', 'bones'): arrays[k] = ({'e': 'b', 'n': len(a[k])}, a[k].tobytes())
    arrays['bind'] = ({'e': 'bind', 'n': v.size, 's': STEP}, planes((v if name != BASE else delta(v)).T))
    return (src / f'{name}.bin').stat().st_size, write(out, h, arrays)

if __name__ == '__main__':
    src, out = Path(sys.argv[1]), Path(sys.argv[2])
    joints = {p.stem: len(json.loads(p.read_text())['joints']) for p in (src / 'rigs').glob('*.json')}
    report, used = {}, set()
    todo = sorted((src / 'clips').glob('*-male.bin')); names = set()
    for p in todo:
        b = p.read_bytes(); h = json.loads(b[8:struct.unpack('<I', b[4:8])[0]]); names.add(h['rig'])
        used |= {x for x in [h.get('prop'), h.get('stationary'), *(q[0] for q in h.get('pieces', [])), *h.get('rigid', [])] if x}
    with mp.Pool(3) as pool:
        report['clips'] = pool.map(clip, [(p, out / 'clips' / (p.stem[:-5] + '.gz'), joints) for p in todo], 16)
        report['equipment'] = pool.map(pair, [(src / 'equipment' / (n + '.bin'), out / 'equipment' / (n + '.gz')) for n in sorted(used)], 16)
    report['rigs'] = [rig(src / 'rigs', out / 'rigs' / (n + '.gz'), n) for n in sorted(names | {BASE})]
    from PIL import Image                      # 皮膚貼圖縮成 1024，照片大小就夠用
    (out / 'skins').mkdir(exist_ok=True); im = Image.open(src / 'skins/male.jpg'); im.resize((1024, 1024 * im.height // im.width), Image.LANCZOS).save(out / 'skins/male.jpg', quality=86)
    print(json.dumps({k: {'files': len(v), 'before': sum(a for a, _ in v), 'after': sum(b for _, b in v)} for k, v in report.items()}, indent=1))
