// 小工具：字型裡有哪些字（cmap）、ZIP（不壓縮）、把針跡畫成線。
export function cmap(bytes) {
  const v = new DataView(bytes.buffer, bytes.byteOffset, bytes.byteLength), u16 = (o) => v.getUint16(o), u32 = (o) => v.getUint32(o);
  let base = 0;
  if (u32(0) === 0x74746366) base = u32(12); // ttc
  let t = 0;
  for (let i = 0, n = u16(base + 4); i < n; i++) if (u32(base + 12 + i * 16) === 0x636d6170) t = u32(base + 12 + i * 16 + 8);
  if (!t) return () => true;
  const subs = [];
  for (let i = 0, n = u16(t + 2); i < n; i++) { const o = t + u32(t + 4 + i * 8 + 4), f = u16(o); if (f === 4 || f === 12) subs.push([f, o]); }
  if (!subs.length) return () => true;
  return (cp) => subs.some(([f, o]) => {
    if (f === 12) {
      let a = 0, b = u32(o + 12) - 1;
      while (a <= b) { const m = (a + b) >> 1, g = o + 16 + m * 12; if (cp < u32(g)) b = m - 1; else if (cp > u32(g + 4)) a = m + 1; else return u32(g + 8) + cp - u32(g) !== 0; }
      return false;
    }
    if (cp > 0xffff) return false;
    const n = u16(o + 6) / 2;
    for (let i = 0; i < n; i++) {
      const end = u16(o + 14 + i * 2); if (cp > end) continue;
      const s = u16(o + 16 + n * 2 + i * 2); if (cp < s) return false;
      const d = u16(o + 16 + n * 4 + i * 2), ro = o + 16 + n * 6 + i * 2, r = u16(ro);
      if (!r) return ((cp + d) & 0xffff) !== 0;
      const g = u16(ro + r + (cp - s) * 2); return g !== 0;
    }
    return false;
  });
}

const CRC = Uint32Array.from({ length: 256 }, (_, n) => { for (let k = 0; k < 8; k++) n = n & 1 ? 0xedb88320 ^ (n >>> 1) : n >>> 1; return n >>> 0; });
export function zip(files) {
  const enc = new TextEncoder(), out = [], dir = []; let at = 0;
  const now = new Date(), time = (now.getHours() << 11) | (now.getMinutes() << 5) | (now.getSeconds() >> 1), date = ((now.getFullYear() - 1980) << 9) | ((now.getMonth() + 1) << 5) | now.getDate();
  for (const { name, bytes } of files) {
    const n = enc.encode(name); let c = ~0;
    for (const b of bytes) c = CRC[(c ^ b) & 255] ^ (c >>> 8);
    c = ~c >>> 0;
    const common = [[2, 20], [2, 0x800], [2, 0], [2, time], [2, date], [4, c], [4, bytes.length], [4, bytes.length], [2, n.length], [2, 0]];
    const pack = (f) => { const b = new DataView(new ArrayBuffer(f.reduce((s, x) => s + x[0], 0))); let o = 0; for (const [w, x] of f) { w === 2 ? b.setUint16(o, x, true) : b.setUint32(o, x, true); o += w; } return new Uint8Array(b.buffer); };
    const h = pack([[4, 0x04034b50], ...common]);
    dir.push(pack([[4, 0x02014b50], [2, 20], ...common, [2, 0], [2, 0], [2, 0], [4, 0], [4, at]]), n);
    out.push(h, n, bytes); at += h.length + n.length + bytes.length;
    if (files.at(-1).name === name) {
      const size = dir.reduce((s, x) => s + x.length, 0);
      out.push(...dir, pack([[4, 0x06054b50], [2, 0], [2, 0], [2, files.length], [2, files.length], [4, size], [4, at], [2, 0]]));
    }
  }
  return new Blob(out, { type: "application/zip" });
}

export const rgb = (h) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16));
export const dark = (h) => { const [r, g, b] = rgb(h); return 0.3 * r + 0.59 * g + 0.11 * b < 120; };
// 布色只是預覽：深色線配白襯衫，淺色線配丹寧布（本集配色的第 2 色）
export const cloth = (thread) => (dark(thread) ? "#eef0ee" : "#2a5769");
const shade = ([r, g, b], k) => `rgb(${[r, g, b].map((c) => Math.round(k > 0 ? c + (255 - c) * k : c * (1 + k))).join()})`;

export function paintCloth(cx, w, h, color, mm) {
  cx.fillStyle = color; cx.fillRect(0, 0, w, h);
  cx.save(); cx.lineWidth = Math.max(0.5, mm * 0.16); cx.strokeStyle = dark(color) ? "rgba(255,255,255,.10)" : "rgba(0,0,0,.055)";
  cx.beginPath(); const step = Math.max(2.5, mm * 0.55);
  for (let x = -h; x < w; x += step) { cx.moveTo(x, h); cx.lineTo(x + h, 0); }
  cx.stroke(); cx.restore();
}
// 從第 from 針畫到第 to 針；線的亮度跟著方向變，像真的線會反光
export function sew(cx, d, color, mm, ox, oy, from, to, rich) {
  const c = rgb(color), P = d.pts, R = d.runs, w = 0.4 * mm; cx.lineCap = "round";
  for (let r = 0; r < R.length; r += 4) {
    const a = R[r + 1], b = a + R[r + 2];
    if (b <= from || a >= to) continue;
    for (let i = Math.max(a + 1, from); i < Math.min(b, to); i++) {
      const x0 = ox + P[i * 2 - 2] * mm, y0 = oy + P[i * 2 - 1] * mm, x1 = ox + P[i * 2] * mm, y1 = oy + P[i * 2 + 1] * mm;
      const l = Math.cos(2 * (Math.atan2(y1 - y0, x1 - x0) - 0.6)) * 0.16;
      if (rich) { cx.strokeStyle = shade(c, -0.42); cx.lineWidth = w * 1.25; cx.beginPath(); cx.moveTo(x0, y0 + w * 0.12); cx.lineTo(x1, y1 + w * 0.12); cx.stroke(); }
      cx.strokeStyle = shade(c, l); cx.lineWidth = w; cx.beginPath(); cx.moveTo(x0, y0); cx.lineTo(x1, y1); cx.stroke();
      if (rich) { cx.strokeStyle = shade(c, l + 0.3); cx.lineWidth = w * 0.28; cx.beginPath(); cx.moveTo(x0, y0 - w * 0.12); cx.lineTo(x1, y1 - w * 0.12); cx.stroke(); }
    }
  }
}
