// 三格機制圖：用範例板子的真實座標畫 SVG。用法：node steps.mjs <kelvin 的 json> > out/steps.html
import { readFileSync } from 'fs'; import { plan, build } from './src/case.js';
const pl = plan(JSON.parse(readFileSync(process.argv[2]))), p = build(pl), [x0, y0, x1, y1] = pl.bb, G = p.opt.gap, W = p.opt.wall, M = 7.5, f = v => v.toFixed(2);
const vb = `viewBox="${f(x0 - M)} ${f(-y1 - M)} ${f(x1 - x0 + 2 * M)} ${f(y1 - y0 + 2 * M)}"`, path = pts => 'M' + pts.map(q => `${f(q[0])} ${f(-q[1])}`).join('L') + 'Z';
const b2 = t => { const x = t.map(q => q[0]), y = t.map(q => q[1]); return [Math.min(...x), Math.min(...y), Math.max(...x), Math.max(...y)]; };
const board = `<path d="${path(pl.outline)}" fill="var(--pal-1)"/>`, holes = pl.holes.map(h => `<circle cx="${f(h.at[0])}" cy="${f(-h.at[1])}" r="${h.d / 2}" fill="var(--stage)"/>`).join('');
const op = new Set(pl.openings.map(o => o.id)), part = (k, fill) => pl.parts.filter(q => op.has(q.id) === k && !q.back).map(q => { const b = b2(q.body); return `<rect x="${f(b[0])}" y="${f(-b[3])}" width="${f(b[2] - b[0])}" height="${f(b[3] - b[1])}" rx=".3" fill="${fill}"/>`; }).join('');
const txt = (x, y, t, a = 'middle') => `<text x="${f(x)}" y="${f(y)}" font-size="3.4" font-weight="700" text-anchor="${a}" fill="var(--ink)">${t}</text>`;
const wall = (g, w, extra = '') => `<rect x="${f(x0 - g - w / 2)}" y="${f(-y1 - g - w / 2)}" width="${f(x1 - x0 + 2 * g + w)}" height="${f(y1 - y0 + 2 * g + w)}" rx="${f(g + w / 2)}" fill="none" stroke="var(--pal-4)" stroke-width="${w}"${extra}/>`;
const gaps = pl.openings.map(o => { const e = o.nx > 0 ? x1 : o.nx < 0 ? -x0 : o.ny > 0 ? y1 : -y0, c = e + G + W / 2, cx = o.nx * c - o.ny * o.mid, cy = o.ny * c + o.nx * o.mid, w = o.nx ? W + .4 : o.w, h = o.nx ? o.w : W + .4; return `<rect x="${f(cx - w / 2)}" y="${f(-cy - h / 2)}" width="${f(w)}" height="${f(h)}" fill="var(--pal-3-mark)" stroke="var(--pal-3-ink)" stroke-width=".25"/>`; }).join('');
const posts = pl.holes.map(h => `<circle cx="${f(h.at[0])}" cy="${f(-h.at[1])}" r="4.2" fill="var(--pal-4)"/><circle cx="${f(h.at[0])}" cy="${f(-h.at[1])}" r="1.7" fill="var(--stage)"/>`).join('');
const cell = (body, label, t) => `<div><svg ${vb} role="img" aria-label="${label}">${body}</svg><p>${t}</p></div>`;
console.log(cell(board + part(false, 'var(--pal-2)') + part(true, 'var(--pal-3-mark)') + holes, '電路板俯視圖，三個接頭在板邊', '<b>板子檔裡有什麼</b>：外框、螺絲孔，還有每個零件的位置。黃色是伸到板邊的接頭和開關。')
 + cell(wall(G, W) + board + holes + (txt((x0 + x1) / 2, -2, `縫 ${G} 公釐`) + txt((x0 + x1) / 2, 3, `牆 ${W} 公釐`)).replaceAll('var(--ink)', 'var(--bg)'), '板子外框往外退，變成一圈牆', '<b>外框變成牆</b>：往外留一點縫，板子才放得進去。')
 + cell(wall(G, W) + gaps + posts, '牆上開三個口，兩個孔變成螺絲柱', `<b>接頭變成開口，孔變成柱子</b>：USB-C 的口開到 12.8 公釐寬，連插頭的塑膠殼也進得去。`));
