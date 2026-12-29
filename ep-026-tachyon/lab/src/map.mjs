import { geoNaturalEarth1, geoPath, geoGraticule10 } from 'd3-geo'; import { feature } from 'topojson-client'; import topo from 'world-atlas/land-50m.json';
const land = feature(topo, topo.objects.land), grid = geoGraticule10();
export function makeMap(cv, ink, onPick) {
  let g = cv.getContext('2d'), F = 0; let pts = [], W = 0, H = 0, D = 1, world = false, sel = -1, xy = [];
  const col = k => getComputedStyle(ink.querySelector(`[data-c=${k}]`)).color;
  function proj() {
    const use = pts.filter(p => p.x != null), all = { type: 'Sphere' }; let p = geoNaturalEarth1();
    const lat = use.map(q => q.y), [s, n] = [Math.min(...lat), Math.max(...lat)];
    // 經度可能跨過換日線：找最大的空檔，從空檔的另一側開始算
    const lon = use.map(q => q.x).sort((a, b) => a - b); let gap = -1, at = 0;
    lon.forEach((v, i) => { const d = (i + 1 < lon.length ? lon[i + 1] : lon[0] + 360) - v; if (d > gap) { gap = d; at = i; } });
    const w = 360 - gap;
    if (!world && use.length && w < 150) { const west = lon[(at + 1) % lon.length], c = west + w / 2; p = p.rotate([-c, 0]).fitExtent([[W * .1, H * .14], [W * .9, H * .86]], { type: 'MultiPoint', coordinates: use.map(q => [q.x, q.y]).concat(use.length < 2 || w < 6 ? [[c - 4, Math.max(-85, s - 3)], [c + 4, Math.min(85, n + 3)]] : []) }); if (p.scale() > W * 5) { const t = p.scale(); p.scale(W * 5); const m = p([c, (s + n) / 2]), tr = p.translate(); p.translate([tr[0] + W / 2 - m[0], tr[1] + H / 2 - m[1]]); void t; } }
    else { p.fitExtent([[4, 4], [W - 4, H - 4]], { type: 'Polygon', coordinates: [[[-179.9, -56], [-179.9, 78], [-90, 78], [0, 78], [90, 78], [179.9, 78], [179.9, -56], [90, -56], [0, -56], [-90, -56], [-179.9, -56]].reverse()] }); p = geoNaturalEarth1().scale(Math.min(W / 5.5, H / 2.42)).translate([W / 2, H / 2 + Math.min(W / 5.5, H / 2.42) * .27]); }
    void all; return p.precision(.4).clipExtent([[-2, -2], [W + 2, H + 2]]);
  }
  const mark = (k, x, y, r) => { g.beginPath(); if (k === 'look') { g.moveTo(x, y - r * 1.25); g.lineTo(x + r * 1.15, y + r * .85); g.lineTo(x - r * 1.15, y + r * .85); g.closePath(); } else if (k === 'bad') { g.rect(x - r * .9, y - r * .9, r * 1.8, r * 1.8); } else g.arc(x, y, r, 0, 7); };
  function draw() { const b = cv.getBoundingClientRect(); if (b.width) paint(cv, b.width, b.height, Math.min(3, devicePixelRatio || 1)); }
  function paint(c, w, h, d) {
    D = d; W = w; H = h; c.width = W * D; c.height = H * D; g = c.getContext('2d'); g.setTransform(D, 0, 0, D, 0, 0);
    const p = proj(), path = geoPath(p, g); g.fillStyle = col('sea'); g.fillRect(0, 0, W, H);
    g.beginPath(); path(grid); g.strokeStyle = col('grid'); g.lineWidth = .6; g.stroke();
    g.beginPath(); path(land); g.fillStyle = col('land'); g.fill(); g.strokeStyle = col('coast'); g.lineWidth = .7; g.stroke();
    xy = pts.map(q => q.x == null ? null : p([q.x, q.y])); const R = (pts.length > 300 ? 3 : W < 500 ? 4.5 : 5.5) + F / 4, order = pts.map((_, i) => i).filter(i => xy[i]).sort((a, b) => (a === sel) - (b === sel));
    for (const i of order) { const [x, y] = xy[i], r = i === sel ? R * 1.7 : R; mark(pts[i].s, x, y, r); g.fillStyle = col(pts[i].s); g.fill(); g.lineWidth = 1.5; g.strokeStyle = col('halo'); g.stroke(); }
    const box = order.map(i => [xy[i][0] - R, xy[i][1] - R, xy[i][0] + R, xy[i][1] + R]); g.font = `700 ${(W < 500 ? 12 : 13) + F}px "Noto Sans TC",sans-serif`; g.lineJoin = 'round'; g.textBaseline = 'middle';
    for (const i of order.slice().reverse().sort((a, b) => (b === sel) - (a === sel)).slice(0, 400)) { const t = pts[i].label.slice(0, 22), w = g.measureText(t).width, [x, y] = xy[i];
      for (const [ox, oy] of [[R + 4, 0], [-R - 4 - w, 0], [-w / 2, -R - 9], [-w / 2, R + 10]]) { const a = [x + ox, y + oy - 8, x + ox + w, y + oy + 8]; if (a[0] < 3 || a[2] > W - 3 || a[1] < 3 || a[3] > H - 3 || box.some(q => a[0] < q[2] && a[2] > q[0] && a[1] < q[3] && a[3] > q[1])) continue; box.push(a); g.lineWidth = 3.5; g.strokeStyle = col('halo'); g.strokeText(t, a[0], y + oy); g.fillStyle = col('text'); g.fillText(t, a[0], y + oy); break; } }
  }
  const near = e => { const b = cv.getBoundingClientRect(), x = e.clientX - b.left, y = e.clientY - b.top; let k = -1, m = 22; xy.forEach((q, i) => { if (q) { const d = Math.hypot(q[0] - x, q[1] - y); if (d < m) { m = d; k = i; } } }); return k; };
  cv.addEventListener('click', e => { const k = near(e); if (k >= 0) onPick(pts[k].i); }); cv.addEventListener('pointermove', e => { cv.style.cursor = near(e) >= 0 ? 'pointer' : 'default'; });
  new ResizeObserver(draw).observe(cv); matchMedia('(prefers-color-scheme:dark)').addEventListener('change', draw); document.fonts?.ready.then(draw);
  return { picture(w, h, credit) { const c = document.createElement('canvas'), s = sel; sel = -1; F = 8; paint(c, w, h, 1); g.textBaseline = 'alphabetic'; g.font = '500 18px "Noto Sans TC",sans-serif'; g.textAlign = 'right'; g.lineWidth = 4; g.strokeStyle = col('halo'); g.strokeText(credit, w - 16, h - 16); g.fillStyle = col('text'); g.fillText(credit, w - 16, h - 16); F = 0; sel = s; draw(); return c; }, set(p, s = -1) { pts = p; sel = p.findIndex(q => q.i === s); draw(); }, world(v) { world = v; draw(); }, at: i => { const k = pts.findIndex(q => q.i === i); return k >= 0 ? xy[k] : null; }, zoomed: () => { const lon = pts.filter(p => p.x != null).map(q => q.x).sort((a, b) => a - b); if (!lon.length) return false; let gap = 0; lon.forEach((v, i) => { gap = Math.max(gap, (i + 1 < lon.length ? lon[i + 1] : lon[0] + 360) - v); }); return 360 - gap < 150; } };
}
