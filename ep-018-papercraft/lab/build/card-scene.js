// 開源探索誌 #018「紙上立體卡」的舞台：用 papercraft 官方 harness.js（未修改）＋ paperkit，
// 依網址參數（theme、msg、to、mood）蓋一張會從紙面立起來的立體卡。
// 打包：npx esbuild card-scene.js --bundle --minify --format=esm --alias:papercraft=<clone>/skills/papercraft/assets ...
import * as P2 from 'papercraft/lib/paperkit-2d.js';
import { prismFold, boxFold } from 'papercraft/lib/paperkit-3d.js';
import { createHarness } from 'papercraft/templates/popup-3d/harness.js';

const Q = new URLSearchParams(location.search);
const THEME = ['birthday', 'winter', 'seaside'].includes(Q.get('theme')) ? Q.get('theme') : 'birthday';
const clip = (s, n) => Array.from(String(s || '')).slice(0, n).join('');
const MSG = clip(Q.get('msg') ?? '生日快樂', 14) || ' ';
const TO = clip(Q.get('to') ?? '', 12);
const FONT = "'Noto Serif TC','Noto Serif CJK TC','Songti TC','PMingLiU','WenQuanYi Zen Hei',Georgia,serif";

const T = {
  birthday: { ground: '#ead8b8', washes: ['#f0c9a8', '#e9d2a2', '#f2dcc0'], stock: undefined,
    sign: '#c8513b', signInk: '#fff3dc', toInk: '#7a3524' },
  winter: { ground: '#e4e8ea', washes: ['#d9e2e8', '#eef1f2', '#cfd9e0'], stock: '#eef1f6',
    sign: '#2f5d74', signInk: '#f4efe4', toInk: '#2f4a5c' },
  seaside: { ground: '#e8d3a2', washes: ['#efdcb0', '#e2c98f', '#f3e4c2'], stock: undefined,
    sign: '#2f7f7a', signInk: '#fff6e2', toInk: '#245f5b' },
}[THEME];

const H = createHarness({
  ground: T.ground, ...(T.stock ? { stock: T.stock } : {}),
  bounds: { x0: -46, x1: 46, z0: -46, z1: 26 },
  view: { pitch: 48, dist: 66, target: [0, 1.5, -5] }, focus: [0, 2, -1], subject: [0, 0],
  camBox: { x0: -1, x1: 1, z0: -3, z1: -1 }, play: false, crossTurn: 24,
});
const KX = 0.72;   // 方形畫面比較窄：左右的東西往中間收
const popup = (pts, paint, o = {}) => H.popup(pts, paint, o.parent ? o : { ...o, x: o.x * KX }), rnd = P2.rng(THEME.length * 7 + 3), D = P2.draw2, sh = P2.shade;

// ---- prints（印在紙片上的圖案）
const plain = (c, extra) => (P) => { P.gradient(sh(c, 0.12), sh(c, -0.14), 0.5); P.felt(0.5); if (extra) extra(P); P.innerShade(sh(c, -0.5), { alpha: 0.25, blurPx: 8 }); };
const marks = (c, kind, mc, o = {}) => plain(c, (P) => P.marks(kind, { color: mc, alpha: 0.55, size: 0.08, ...o }));
const ngon = (n, r, sx = 1) => Array.from({ length: n }, (_, k) => [r * sx * Math.cos(2 * Math.PI * k / n), r * Math.sin(2 * Math.PI * k / n)]);
const node = (n, x, z, height, o = {}) => popup(null, null, { node: n, x, z, height, ...o });

const tree = (s = 1) => P2.fromDrawing((g) => { D.rect(g, -0.28 * s, 0, 0.56 * s, 2.6 * s); D.ell(g, 0, 3.8 * s, 2.0 * s, 1.9 * s); }, { w: 4.6 * s, h: 6 * s });
const pine = (s = 1) => P2.fromDrawing((g) => { D.rect(g, -0.25 * s, 0, 0.5 * s, 1.4 * s);
  for (let i = 0; i < 3; i++) { const y = (1 + i * 1.5) * s, w = (2.2 - i * 0.55) * s; D.poly(g, [[-w, y], [w, y], [0, y + 2.4 * s]]); } }, { w: 4.8 * s, h: 6.9 * s });
const palm = (s = 1) => P2.fromDrawing((g) => { g.save(); g.translate(0, 0); D.poly(g, [[-0.3 * s, 0], [0.3 * s, 0], [0.55 * s, 5 * s], [0.15 * s, 5 * s]]);
  for (const a of [-2.6, -1.9, -1.1, -0.5, 0.2]) D.ell(g, 0.35 * s + Math.cos(a + 1.6) * 1.5 * s, 5.2 * s + Math.sin(a + 1.6) * 0.5 * s, 1.7 * s, 0.42 * s, a + 1.6); g.restore(); }, { w: 7.4 * s, h: 7.6 * s });
const mound = (w, h, lobes = 5) => P2.shape.mound(rnd, { w, h, lobes, depth: 0.14 });
const balloonPts = (s = 1) => P2.fromDrawing((g) => { D.ell(g, 0, 5.2 * s, 1.25 * s, 1.5 * s); D.poly(g, [[-0.25 * s, 3.6 * s], [0.25 * s, 3.6 * s], [0, 3.9 * s]]); D.rect(g, -0.05, 0, 0.1, 3.8 * s); }, { w: 2.8 * s, h: 6.9 * s });
const snowman = () => P2.fromDrawing((g) => { D.ell(g, 0, 1.4, 1.5, 1.35); D.ell(g, 0, 3.2, 1.05, 0.95); D.ell(g, 0, 4.6, 0.7, 0.66); D.rect(g, -0.6, 5.0, 1.2, 0.25); D.rect(g, -0.4, 5.1, 0.8, 0.9); }, { w: 3.4, h: 6.4 });
const sail = () => P2.fromDrawing((g) => { D.poly(g, [[-2.2, 0], [2.2, 0], [1.6, 0.9], [-1.6, 0.9]]); D.rect(g, -0.15, 0.5, 0.3, 5.3); D.poly(g, [[0.1, 0.8], [0.1, 5.6], [2.1, 0.8]]); D.poly(g, [[-0.1, 1.2], [-0.1, 4.8], [-1.6, 1.2]]); }, { w: 4.8, h: 6 });
const umbrella = () => P2.fromDrawing((g) => { D.rect(g, -0.08, 0, 0.16, 3.2); g.beginPath(); g.ellipse(0, 3.1, 2.4, 1.3, 0, 0, Math.PI); g.fill(); }, { w: 5, h: 4.6 });

const STRIPE = (c, s) => plain(c, (P) => P.marks('stripe', { color: s, alpha: 0.75, size: 0.16, angle: Math.PI / 2 }));
const signPts = (w, h) => { const p = [[-w / 2, 0], [w / 2, 0], [w / 2, h - 0.7]]; for (let i = 0; i <= 10; i++) { const a = i / 10 * Math.PI; p.push([Math.cos(a) * w / 2, h - 0.7 + Math.sin(a) * 0.7]); } p.push([-w / 2, h - 0.7]); return p; };

// ---- 印刷的地面（含收件人那行字）
H.printGround(({ g, ppu, X, Z, washes, torn, water }) => {
  washes(T.washes);
  if (THEME === 'seaside') {
    const sea = []; for (let x = -46; x <= 46; x += 2) sea.push([x, -14 + Math.sin(x * 0.21) * 1.6 + Math.sin(x * 0.5) * 0.6]); sea.push([46, -46], [-46, -46]);
    if (water) water(sea, { colors: ['#5ea7a0', '#2f7f7a'] }); else torn(sea, '#4f9d97');
  }
  if (THEME === 'birthday') { for (let i = 0; i < 260; i++) { g.fillStyle = ['#c8513b', '#e0a13a', '#2f7f7a', '#8a5aa0', '#f2f0e6'][i % 5]; const x = -30 + rnd() * 60, z = -28 + rnd() * 44; g.beginPath(); g.arc(X(x), Z(z), 0.18 * ppu, 0, 7); g.fill(); } }
  if (THEME === 'winter') { torn([[-40, -8], [40, -10], [40, -2], [-40, 0]], 'rgba(255,255,255,0.55)'); }
  if (TO) { g.save(); g.fillStyle = T.toInk; g.textAlign = 'center'; g.font = `italic 600 ${1.7 * ppu}px ${FONT}`; g.fillText('給 ' + TO, X(0), Z(9.4)); g.restore(); }
});

// ---- 立起來的紙片
const P = [];   // 記錄每一片，給頁面顯示「這張卡有幾片紙」
const add = (h) => (P.push(h), h);
if (THEME === 'birthday') {
  const cake1 = prismFold(ngon(16, 4.6), { paper: H.paper, h: 2.6, paints: { wall: marks('#f3e3c8', 'scallop', '#c8513b'), roof: plain('#fbefe0') }, print: H.cardOpts(0, -8) });
  const h1 = add(node(cake1, 0, -8, 2.6, { solid: 4 }));
  const cake2 = prismFold(ngon(16, 3.0), { paper: H.paper, h: 4.8, paints: { wall: marks('#e9a3a0', 'dot', '#fff4e6'), roof: plain('#fbefe0') }, print: H.cardOpts(0, -8) });
  const h2 = add(node(cake2, 0, -8, 4.8));
  const candle = P2.fromDrawing((g) => { D.rect(g, -0.18, 0, 0.36, 2.0); D.ell(g, 0, 2.25, 0.26, 0.42); }, { w: 0.9, h: 2.8 });
  for (const [cx, cz, c] of [[-1.4, 0.4, '#2f7f7a'], [0, -0.8, '#e0a13a'], [1.4, 0.4, '#8a5aa0']]) add(popup(candle, plain(c, (P) => P.draw((g) => { g.fillStyle = '#ffc45a'; g.beginPath(); g.ellipse(0, 2.25, 0.26, 0.42, 0, 0, 7); g.fill(); })), { parent: cake2.userData.top, x: cx, z: cz, cross: true, yaw: 0.4, order: h2.order + 0.5 }));
  const BAL = ['#c8513b', '#e0a13a', '#2f7f7a', '#8a5aa0', '#d9704f', '#5b8fb0'];
  [[-15, -13], [-9, -16], [-3, -18], [4, -17], [10, -15], [16, -12]].forEach(([x, z], i) => add(popup(balloonPts(1 + (i % 2) * 0.15), plain(BAL[i]), { x, z, sway: 0.8 })));
  for (const [x, z, c, s] of [[-11, -5, '#2f7f7a', '#f3d9a0'], [11, -4, '#8a5aa0', '#f6e2b2'], [-17, 1, '#e0a13a', '#c8513b'], [16, 2, '#c8513b', '#f3e3c8']]) {
    add(node(boxFold({ paper: H.paper, w: 3.4, d: 3.0, wallH: 2.6, roofH: 0.01, paints: { front: STRIPE(c, s), gable: STRIPE(sh(c, -0.06), s), roof: plain(s) }, print: H.cardOpts(x, z) }), x, z, 2.7, { solid: 1.8 }));
  }
  for (const [x, z, s] of [[-24, -10, 1.1], [24, -9, 1], [-22, 6, 0.9], [23, 7, 0.95], [-27, -22, 1.2], [27, -22, 1.1]]) add(popup(tree(s), marks('#7d9c5a', 'leaf', '#c9542b'), { x, z, cross: true, sway: 0.4 }));
  for (const [x, z] of [[-6, 3], [7, 3], [-19, -12], [19, -12], [0, -14]]) add(popup(mound(3.6, 1.5), marks('#86a07f', 'dab', '#e8c46a'), { x, z }));
} else if (THEME === 'winter') {
  for (const [x, z, roof, wall] of [[-9, -9, '#a8453a', '#efe3cc'], [3, -13, '#3f5f7a', '#f2e8d6'], [12, -6, '#8a5a3a', '#eadcc4']]) {
    const hh = add(node(boxFold({ paper: H.paper, w: 5.2, d: 4, wallH: 3.2, roofH: 2.2, paints: { front: plain(wall, (P) => P.marks('window', { color: '#ffc45a', alpha: 0.9, size: 0.14, lit: 0.8 })), gable: plain(sh(wall, -0.06)), roof: marks(roof, 'scale', '#f4f6f8', { alpha: 0.4 }) }, print: H.cardOpts(x, z) }), x, z, 5.4, { solid: 2.6 }));
    H.glowing(hh.group); H.lamp(x * KX, 2, z + 3, 0.7, 9);
  }
  for (const [x, z, s] of [[-18, -14, 1.2], [-14, -22, 1.4], [-3, -24, 1.3], [9, -24, 1.4], [20, -16, 1.2], [-22, -2, 1], [22, -1, 1.1], [-17, 7, 0.9], [18, 8, 0.95], [-28, -20, 1.5], [28, -22, 1.4], [0, -4, 0.8]])
    add(popup(pine(s), marks('#4f7a5a', 'tick', '#f4f6f8', { alpha: 0.7 }), { x, z, cross: true, sway: 0.3 }));
  add(popup(snowman(), plain('#f6f6f2', (P) => P.draw((g) => { g.fillStyle = '#2a2a2a'; for (const [ex, ey] of [[-0.25, 4.7], [0.25, 4.7]]) { g.beginPath(); g.arc(ex, ey, 0.09, 0, 7); g.fill(); } g.fillStyle = '#e07a2c'; g.beginPath(); g.moveTo(0, 4.5); g.lineTo(0.7, 4.4); g.lineTo(0, 4.35); g.fill(); g.fillStyle = '#c8513b'; g.fillRect(-0.75, 3.85, 1.5, 0.3); })), { x: -9, z: -3 }));
  for (const [x, z] of [[-11, 3], [8, 2], [14, -12], [-14, -8], [5, -2]]) add(popup(mound(4, 1.3), plain('#f4f6f8'), { x, z }));
} else {
  const lh = prismFold(ngon(12, 1.9), { paper: H.paper, h: 8, roof: 'pyramid', roofH: 2.2, paints: { wall: [STRIPE('#f4efe4', '#c8513b'), STRIPE('#ece5d6', '#b84a36')], roof: plain('#c8513b') }, print: H.cardOpts(-12, -10) });
  add(node(lh, -12, -10, 10, { solid: 2 }));
  for (const [x, z, s] of [[-20, -6, 1.1], [16, -9, 1.2], [21, -3, 1], [-21, 5, 0.9], [22, 7, 1], [10, -12, 0.95]]) add(popup(palm(s), marks('#4f8a5a', 'leaf', '#9cc06a'), { x, z, cross: true, sway: 0.7 }));
  for (const [x, z, c] of [[2, -22, '#f4efe4'], [12, -26, '#e0a13a'], [-4, -30, '#c8513b']]) add(popup(sail(), plain(c), { x, z, sway: 0.5 }));
  for (const [x, z, c, s] of [[-4, -4, '#c8513b', '#f4efe4'], [6, -2, '#2f7f7a', '#f4efe4'], [14, 3, '#e0a13a', '#c8513b']]) add(popup(umbrella(), STRIPE(c, s), { x, z }));
  for (const [x, z] of [[-8, 4], [3, 5], [-16, -12]]) add(popup(mound(3, 1.1), marks('#b7a386', 'dot', '#8a7a5a'), { x, z }));
}

// ---- 祝福語：前面那塊大牌子
{
  const n = Array.from(MSG).length, w = Math.min(15, Math.max(8, 2 + n * 1.15)), h = 3.6;
  const ink = T.signInk;
  add(popup(signPts(w, h), plain(T.sign, (P) => { P.layer((g) => { g.beginPath(); g.roundRect(-w / 2 + 0.45, 0.4, w - 0.9, h - 0.9, 0.35); g.fill(); }, sh(T.sign, 0.12), { depth: 0.6 });
    P.text(MSG, 0, h / 2 - 0.15, { size: Math.min(2.1, (w - 1.6) / Math.max(1, n) * 1.15), font: FONT, color: ink, weight: 700, maxWidth: w - 1.4, layer: true }); }),
  { x: 0, z: 3, yaw: 0, scale: 1.35, solid: 0 }));
}

window.__card = { theme: THEME, msg: MSG, to: TO, pieces: P.length };
H.start();
