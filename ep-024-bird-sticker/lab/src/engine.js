// 貼紙的幾何：外擴、收邊、描切線、照外形排版。全部是純函式，單位 mm，除了標明是格子的地方。
import { contours } from "d3-contour";

// 精確歐氏距離平方（Felzenszwalb & Huttenlocher）：on[i]=1 的點距離為 0
export function edt2(on, w, h) {
  const INF = 1e12, f = new Float64Array(w * h), n = Math.max(w, h), d = new Float64Array(n), v = new Int32Array(n), z = new Float64Array(n + 1), g = new Float64Array(n);
  for (let i = 0; i < f.length; i++) f[i] = on[i] ? 0 : INF;
  const line = (len, get, set) => {
    for (let q = 0; q < len; q++) g[q] = get(q);
    let k = 0; v[0] = 0; z[0] = -Infinity; z[1] = Infinity;
    for (let q = 1; q < len; q++) {
      let s;
      do { const p = v[k]; s = (g[q] + q * q - g[p] - p * p) / (2 * q - 2 * p); } while (s <= z[k] && --k > -1);
      k++; v[k] = q; z[k] = s; z[k + 1] = Infinity;
    }
    k = 0;
    for (let q = 0; q < len; q++) { while (z[k + 1] < q) k++; const t = q - v[k]; d[q] = t * t + g[v[k]]; }
    for (let q = 0; q < len; q++) set(q, d[q]);
  };
  for (let x = 0; x < w; x++) line(h, q => f[q * w + x], (q, val) => { f[q * w + x] = val; });
  for (let y = 0; y < h; y++) line(w, q => f[y * w + q], (q, val) => { f[y * w + q] = val; });
  return f;
}

/** 圖有好幾塊不相連時，從最大塊開始，用寬 2×r 格的白橋連到最近的一塊；太小的碎點（<0.1%）不理 */
export function bridge(on, w, h, r) {
  const id = new Int32Array(w * h), size = [0], st = [];
  for (let i = 0; i < on.length; i++) if (on[i] && !id[i]) {
    const k = size.length; let a = 0; st.push(i); id[i] = k;
    while (st.length) { const p = st.pop(), x = p % w; a++; for (const q of [x ? p - 1 : -1, x < w - 1 ? p + 1 : -1, p - w, p + w]) if (q >= 0 && q < on.length && on[q] && !id[q]) { id[q] = k; st.push(q); } }
    size.push(a);
  }
  const all = size.reduce((a, b) => a + b), order = size.map((a, k) => [a, k]).filter(([a, k]) => k && a > all * .001).sort((a, b) => b[0] - a[0]).slice(0, 80).map(q => q[1]);
  const out = on.slice(), keep = new Set(order); for (let i = 0; i < out.length; i++) if (id[i] && !keep.has(id[i])) out[i] = 0;
  const main = new Uint8Array(w * h), eat = k => { for (let i = 0; i < id.length; i++) if (id[i] === k) main[i] = 1; }; eat(order[0]);
  const rest = new Set(order.slice(1));
  while (rest.size) {
    const d = edt2(main, w, h); let bi = -1; for (let i = 0; i < id.length; i++) if (rest.has(id[i]) && (bi < 0 || d[i] < d[bi])) bi = i;
    const bx = bi % w, by = bi / w | 0, R = Math.sqrt(d[bi]) + 1; let tx = bx, ty = by, m = Infinity;
    for (let y = Math.max(0, Math.floor(by - R)); y <= Math.min(h - 1, by + R); y++) for (let x = Math.max(0, Math.floor(bx - R)); x <= Math.min(w - 1, bx + R); x++) if (main[y * w + x]) { const e = (x - bx) ** 2 + (y - by) ** 2; if (e < m) { m = e; tx = x; ty = y; } }
    const n = Math.ceil(Math.sqrt(m)) + 1;
    for (let t = 0; t <= n; t++) { const cx = bx + (tx - bx) * t / n, cy = by + (ty - by) * t / n; for (let y = Math.max(0, Math.ceil(cy - r)); y <= Math.min(h - 1, cy + r); y++) for (let x = Math.max(0, Math.ceil(cx - r)); x <= Math.min(w - 1, cx + r); x++) if ((x - cx) ** 2 + (y - cy) ** 2 <= r * r) out[y * w + x] = main[y * w + x] = 1; }
    rest.delete(id[bi]); eat(id[bi]);
  }
  return out;
}

const area = r => { let a = 0; for (let i = 0, j = r.length - 1; i < r.length; j = i++) a += r[j][0] * r[i][1] - r[i][0] * r[j][1]; return Math.abs(a / 2); };
function simplify(pts, tol) { // Douglas–Peucker，封閉曲線先從最遠點切成兩段
  const run = P => {
    const keep = new Uint8Array(P.length); keep[0] = keep[P.length - 1] = 1; const st = [[0, P.length - 1]];
    while (st.length) {
      const [a, b] = st.pop(), [ax, ay] = P[a], [bx, by] = P[b], L = Math.hypot(bx - ax, by - ay) || 1e-9; let m = 0, k = -1;
      for (let i = a + 1; i < b; i++) { const e = Math.abs((bx - ax) * (P[i][1] - ay) - (by - ay) * (P[i][0] - ax)) / L; if (e > m) { m = e; k = i; } }
      if (m > tol) { keep[k] = 1; st.push([a, k], [k, b]); }
    }
    return P.filter((_, i) => keep[i]);
  };
  let far = 0, m = 0; pts.forEach((p, i) => { const e = Math.hypot(p[0] - pts[0][0], p[1] - pts[0][1]); if (e > m) { m = e; far = i; } });
  return [...run(pts.slice(0, far + 1)), ...run([...pts.slice(far), pts[0]]).slice(1, -1)];
}

/** 有圖的地方 on（ppm＝每 mm 幾格）→ 往外擴 border mm，凹處用半徑 round mm 填圓，回傳一條封閉切線（mm）與面積 */
export function cutPath(on, w, h, ppm, border, round = 1.5) {
  const far = edt2(on, w, h), R = ((border + round) * ppm) ** 2, big = new Uint8Array(w * h);
  for (let i = 0; i < big.length; i++) big[i] = far[i] <= R ? 1 : 0;
  const out = new Uint8Array(w * h); for (let i = 0; i < out.length; i++) out[i] = 1 - big[i];
  const inner = edt2(out, w, h), field = new Float64Array(w * h);
  for (let i = 0; i < field.length; i++) field[i] = Math.min(Math.sqrt(inner[i]), round * ppm * 3);
  const rings = contours().size([w, h]).thresholds([round * ppm + 0.5])(field)[0].coordinates.map(p => p[0]).sort((a, b) => area(b) - area(a));
  // 填細縫時，兩個凹口中間可能多出一小點孤島，裡面沒有圖，不算一塊
  const real = rings.filter((r, i) => !i || area(r) > 2 * ppm * ppm);
  const ring = simplify(rings[0].slice(0, -1).map(([x, y]) => [x / ppm, y / ppm]), 0.04);
  return { ring, area: area(ring), pieces: real.length };
}

// ── 排版：每格 cell mm 的點陣，一列用 32 位元整數裝 ──
export const CELL = 0.5;
export function raster(ring, grow, cell = CELL) { // 封閉曲線往外長 grow mm，佔到的格子
  const xs = ring.map(p => p[0]), ys = ring.map(p => p[1]), x0 = Math.min(...xs), y0 = Math.min(...ys), pad = Math.ceil(grow / cell) + 1;
  const w = Math.ceil((Math.max(...xs) - x0) / cell) + 2 * pad + 1, h = Math.ceil((Math.max(...ys) - y0) / cell) + 2 * pad + 1, on = new Uint8Array(w * h);
  const P = ring.map(p => [(p[0] - x0) / cell + pad, (p[1] - y0) / cell + pad]);
  for (let y = 0; y < h; y++) { // 掃描線填滿
    const c = y + 0.5, hit = [];
    for (let i = 0, j = P.length - 1; i < P.length; j = i++) if ((P[i][1] > c) !== (P[j][1] > c)) hit.push(P[i][0] + (c - P[i][1]) / (P[j][1] - P[i][1]) * (P[j][0] - P[i][0]));
    hit.sort((a, b) => a - b); for (let k = 0; k + 1 < hit.length; k += 2) for (let x = Math.max(0, Math.floor(hit[k])); x <= Math.min(w - 1, Math.floor(hit[k + 1])); x++) on[y * w + x] = 1;
  }
  P.forEach((p, i) => { const q = P[(i + 1) % P.length], n = Math.ceil(Math.hypot(q[0] - p[0], q[1] - p[1]) * 3) + 1; for (let t = 0; t <= n; t++) on[Math.floor(p[1] + (q[1] - p[1]) * t / n) * w + Math.floor(p[0] + (q[0] - p[0]) * t / n)] = 1; });
  if (grow > 0) { const f = edt2(on, w, h), R = (grow / cell) ** 2; for (let i = 0; i < on.length; i++) on[i] = f[i] <= R ? 1 : 0; }
  return { on, w, h, dx: x0 - pad * cell, dy: y0 - pad * cell };
}
function pack32(r) { // → 每列的位元，去掉上下左右的空白
  let a = r.w, b = -1, t = r.h, u = -1;
  for (let y = 0; y < r.h; y++) for (let x = 0; x < r.w; x++) if (r.on[y * r.w + x]) { a = Math.min(a, x); b = Math.max(b, x); t = Math.min(t, y); u = Math.max(u, y); }
  const w = b - a + 1, h = u - t + 1, n = (w + 31) >> 5, bits = new Uint32Array(n * h);
  for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) if (r.on[(y + t) * r.w + x + a]) bits[y * n + (x >> 5)] |= 1 << (x & 31);
  return { bits, n, w, h, dx: r.dx + a * CELL, dy: r.dy + t * CELL };
}
export function mask(ring, gap) { return { thin: pack32(raster(ring, 0)), fat: pack32(raster(ring, gap)) }; }

class Page {
  constructor(W, H) { this.w = Math.floor(W / CELL); this.h = Math.floor(H / CELL); this.n = (this.w + 31 >> 5) + 1; this.bits = new Uint32Array(this.n * this.h); this.items = []; this.dead = new Map(); }
  hit(m, x, y) {
    const wo = x >> 5, s = x & 31, N = this.n, B = this.bits;
    for (let r = 0; r < m.h; r++) {
      const base = (y + r) * N + wo, mr = r * m.n;
      for (let k = 0; k < m.n; k++) { const v = m.bits[mr + k]; if (!v) continue; if (B[base + k] & (v << s)) return true; if (s && B[base + k + 1] & (v >>> (32 - s))) return true; }
    }
    return false;
  }
  put(m, x, y) {
    for (let r = 0; r < m.h; r++) { const yy = y + r; if (yy < 0 || yy >= this.h) continue;
      for (let c = 0; c < m.w; c++) if (m.bits[r * m.n + (c >> 5)] >>> (c & 31) & 1) { const xx = x + c; if (xx >= 0 && xx < this.w) this.bits[yy * this.n + (xx >> 5)] |= 1 << (xx & 31); } }
  }
  /** 由上而下、由左而右找第一個放得下的位置；同一款上次失敗的地方不重找 */
  add(it, step = 2) {
    const m = it.mask.thin, from = this.dead.get(it.key) || 0;
    for (let y = from; y <= this.h - m.h; y += step) for (let x = 0; x <= this.w - m.w; x += step) if (!this.hit(m, x, y)) {
      const f = it.mask.fat; this.put(f, x + Math.round((f.dx - m.dx) / CELL), y + Math.round((f.dy - m.dy) / CELL));
      this.items.push({ key: it.key, x: x * CELL - m.dx, y: y * CELL - m.dy }); this.dead.set(it.key, y); return true;
    }
    this.dead.set(it.key, this.h); return false;
  }
}
/** items: [{key, mask, area, n}]；W×H 是可印範圍（mm）。fill＝用同一批貼紙輪流補滿最後一頁 */
export function nest(items, W, H, { fill = false, maxPages = 40 } = {}) {
  const order = [...items].sort((a, b) => b.area - a.area), pages = [], tooBig = [], left = [];
  for (const it of order) {
    if (it.mask.thin.w > W / CELL || it.mask.thin.h > H / CELL) { tooBig.push(it.key); continue; }
    for (let c = 0; c < it.n; c++) {
      if (pages.some(p => p.add(it))) continue;
      if (pages.length >= maxPages) { left.push(it.key); continue; }
      const p = new Page(W, H); p.add(it); pages.push(p);
    }
  }
  let extra = 0;
  if (fill && pages.length) { const p = pages.at(-1), ok = order.filter(i => !tooBig.includes(i.key) && i.n > 0); for (let go = true; go;) { go = false; for (const it of ok) if (p.add(it)) { go = true; extra++; } } }
  return { pages: pages.map(p => p.items), tooBig, left, extra };
}
/** 對照組：不管外形，只用外框矩形一排一排放（每排高度＝那排最高的），回傳放完要幾頁、每頁放幾張 */
export function shelf(items, W, H, gap) {
  const box = items.flatMap(it => Array(it.n).fill([it.w, it.h])).sort((a, b) => b[1] - a[1]); let page = 1, x = 0, y = 0, row = 0; const per = [0];
  for (const [w, h] of box) {
    if (x && x + w > W) { x = 0; y += row + gap; row = 0; }
    if (y + h > H) { page++; per.push(0); x = y = 0; row = 0; }
    x += w + gap; row = Math.max(row, h); per[page - 1]++;
  }
  return { pages: page, per };
}
