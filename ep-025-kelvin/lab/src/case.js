// 板子 → 外殼。輸入是 Kelvin 引擎讀出來的板子 JSON（公釐、Y 朝上），輸出是一份 Sculta-Pipe 腳本。
// 這個檔案沒有任何瀏覽器或 Node 專用的東西，lab/ 的腳本跟頁面用的是同一份。

export const DEFAULTS = { shape: 'fit', gap: 0.6, wall: 2.4, floor: 2, roof: 2, vents: false };
const LIP = 2, FIT = 0.12, SEG = 28; // 上下蓋重疊的高度、每側配合間隙、圓的邊數

// 高度（公釐）是估計值：KiCad 的板子檔只寫 3D 模型的檔名，不寫高度。每一個都可以在畫面上改。
const HEIGHTS = [
  [/USB[_-]?C|TYPE-?C/i, 3.3], [/USB_(Micro|Mini)/i, 3], [/USB_A/i, 7], [/USB/i, 4], [/BarrelJack|DC_?Jack/i, 11], [/RJ45|8P8C/i, 13.5], [/HDMI/i, 6.2],
  [/(Jack|Audio).*(3\.?5|TRS)|Jack_3|PJ-?3/i, 6], [/microSD|(^|_)SD_|(^|_)TF_/i, 2], [/TerminalBlock|Phoenix|Screw/i, 11], [/IDC/i, 9.5],
  [/JST.*Vertical/i, 7], [/JST/i, 6], [/PicoBlade/i, 4], [/PinSocket|Socket_Strip/i, 8.7], [/PinHeader.*Horizontal|Pin_Header_Angled/i, 2.8], [/PinHeader|Pin_Header/i, 8.6],
  [/DevKit|NodeMCU|Wemos|D1_mini|Pro_?Micro|RPi_Pico|Raspberry_?Pi_Pico|ESP32-CAM/i, 14], [/ESP(32|8266|-?12)|WROOM|WROVER|RF_Module/i, 3.4], [/Display|OLED|LCD/i, 4],
  [/CP_Radial|C_Radial/i, 12], [/DHT(11|22)|AM2302/i, 25], [/TO-263|DPAK|TO-252/i, 4.6], [/TO-220/i, 19], [/TO-92/i, 5.5], [/(^|_)(DIP|SIP)/i, 5], [/Relay/i, 16], [/Battery|18650/i, 12], [/Crystal.*(HC49|THT)/i, 4], [/^L_/i, 4],
  [/MX|Cherry|Kailh|Choc/i, 12], [/^SW_|Button|Tact|Switch|SPDT/i, 4.3], [/LED_D\d/i, 8.6], [/LED/i, 1.2], [/^R_Axial|^D_(DO|A-|\d+W)/i, 3.5], [/^C_(Disc|Rect)/i, 8],
  [/SOT-?(223|89)/i, 1.8], [/^[RCD]_\d{4}|SOT-?\d|SC-70|SOD|^Crystal/i, 1.4], [/QFN|DFN|LGA|BGA|SON/, 1.2], [/(^|[_-])[A-Z]{0,2}(SO|SOP|SOIC|QFP)(-|_|\d|$)|^D_SM[ABC]/i, 2.2],
];
// 插頭的塑膠外殼比插座大；開口照插頭留。[寬, 高] 是我抓的預留值，不是規格書數字。
const PLUGS = [[/USB[_-]?C|TYPE-?C/i, [12.8, 7]], [/USB_Micro|USB_Mini/i, [11.5, 8]], [/HDMI/i, [22, 12]]];
const SIDE = /USB|TYPE-?C|BarrelJack|DC_?Jack|RJ45|8P8C|HDMI|Jack|Audio|Horizontal|Angled|RightAngle|Right_Angle|EdgeMount|SD_|microSD|TerminalBlock|Phoenix|(^|_|:)PH?_S\dB|_S\d+B-/i;
const CONN = /^(J|P|CN|CON|USB|X)\d*$/i;

export function heightOf(part) {
  if (part.extruded_height) return { h: part.extruded_height, why: '板子檔有寫' };
  const lib = part.lib.split(':').pop(), own = lib.match(/_H(\d+(?:\.\d+)?)mm/i);
  if (own) return { h: +own[1], why: '零件名稱有寫' };
  const el = lib.match(/CP_Elec_\d+(?:\.\d+)?x(\d+(?:\.\d+)?)/i);
  if (el) return { h: +el[1], why: '零件名稱有寫' };
  for (const [re, h] of HEIGHTS) if (re.test(lib)) return { h, why: '估計' };
  return { h: CONN.test(part.ref) ? 8.6 : 2.5, why: '不認得', unknown: true };
}

const box2 = pts => { const x = pts.map(p => p[0]), y = pts.map(p => p[1]); return [Math.min(...x), Math.min(...y), Math.max(...x), Math.max(...y)]; };
const n3 = v => +v.toFixed(3);
const poly = pts => '[' + pts.map(p => `(${n3(p[0])},${n3(p[1])})`).join(',') + ']';
const area = pts => pts.reduce((a, p, i) => { const q = pts[(i + 1) % pts.length]; return a + p[0] * q[1] - q[0] * p[1]; }, 0) / 2;
export const inside = (p, pts) => { let c = false; for (let i = 0, j = pts.length - 1; i < pts.length; j = i++) { const a = pts[i], b = pts[j]; if ((a[1] > p[1]) !== (b[1] > p[1]) && p[0] < (b[0] - a[0]) * (p[1] - a[1]) / (b[1] - a[1]) + a[0]) c = !c; } return c; };
const segDist = (p, a, b) => { const dx = b[0] - a[0], dy = b[1] - a[1], t = Math.max(0, Math.min(1, ((p[0] - a[0]) * dx + (p[1] - a[1]) * dy) / (dx * dx + dy * dy || 1))); return Math.hypot(p[0] - a[0] - t * dx, p[1] - a[1] - t * dy); };
const edgeDist = (p, pts) => Math.min(...pts.map((a, i) => segDist(p, a, pts[(i + 1) % pts.length])));

// 去掉重複點與幾乎共線的點；弧線保留到 0.02 公釐
function clean(pts) {
  let out = pts.filter((p, i) => { const q = pts[(i + 1) % pts.length]; return Math.hypot(p[0] - q[0], p[1] - q[1]) > 0.01; });
  for (let i = 0; out.length > 4 && i < out.length;) { const a = out[(i + out.length - 1) % out.length], b = out[(i + 1) % out.length]; if (segDist(out[i], a, b) < 0.01) out.splice(i, 1); else i++; }
  return area(out) < 0 ? out.reverse() : out;
}

const SCREWS = [[1.9, 2.45, 'M2', 1.6, 4.2, 1.6], [2.45, 2.95, 'M2.5', 2.05, 5, 1.9], [2.95, 3.8, 'M3', 2.5, 6, 2.2], [3.8, 4.8, 'M4', 3.3, 8, 2.6]]; // 孔徑下限、上限、螺絲、底孔、頭徑、頭高
const LENGTHS = [5, 6, 8, 10, 12, 16, 20, 25, 30];

// 把 Kelvin 的 JSON 變成「要做的決定」：哪些孔鎖螺絲、哪些接頭要開口、哪些零件從上面按。使用者可以逐項改。
export function plan(board) {
  if (board.error) throw new Error(board.error);
  if (!board.outline.length) throw new Error('NO_OUTLINE');
  const rings = [...board.outline].sort((a, b) => Math.abs(area(b.outer)) - Math.abs(area(a.outer)));
  const raw = rings[0].outer, bb0 = box2(raw), cx = (bb0[0] + bb0[2]) / 2, cy = (bb0[1] + bb0[3]) / 2, mv = p => [n3(p[0] - cx), n3(p[1] - cy)];
  const outline = clean(raw.map(mv)), bb = box2(outline);
  const holes = [], parts = [];
  for (const f of board.parts) {
    const pads = f.pads.map(p => ({ ...p, at: mv(p.at) })), at = mv(f.at);
    const big = pads.filter(p => p.drill[0] >= 1.9 && p.drill[0] <= 4.8 && Math.abs(p.drill[0] - p.drill[1]) < 0.01);
    if (big.length && (/MountingHole|Mounting_Hole|^.*:?M[2-4](_|$)|Hole/i.test(f.lib) || /^(H|MH|MK|HOLE)\d*$/i.test(f.ref) || pads.length === 1)) {
      const p = big.sort((a, b) => b.drill[0] - a.drill[0])[0]; if (inside(p.at, outline)) holes.push({ ref: f.ref, at: p.at, d: p.drill[0], land: Math.max(p.size[0], p.size[1]) }); continue;
    }
    const crt = (f.back ? f.back_courtyard : f.front_courtyard).flatMap(r => r.outer.map(mv)), fab = f.fab.map(mv);
    const padPts = pads.flatMap(p => { const r = Math.max(p.size[0], p.size[1]) / 2; return [[p.at[0] - r, p.at[1] - r], [p.at[0] + r, p.at[1] + r]]; });
    const body = fab.length > 3 ? fab : crt.length ? crt : padPts; if (!body.length) continue;
    if (/Logo|Symbol|Fiducial|TestPoint|NetTie|SolderJumper|mouse.?bite/i.test(f.lib) || (!fab.length && !crt.length && pads.length < 2)) continue;
    const { h: h0, why, unknown } = heightOf(f), id = f.ref || f.lib, bx = box2(body), big2 = (bx[2] - bx[0]) * (bx[3] - bx[1]) > 60, tht = pads.some(p => p.kind === 'pth'), h = unknown && tht ? Math.max(10, h0) : unknown && big2 ? 5 : h0; // 認不得：插件抓 10，大顆的貼片模組抓 5
    parts.push({ id, ref: f.ref, value: f.value, lib: f.lib.split(':').pop(), back: f.back, at, body, crt: crt.length ? crt : body, pads, h, why, ask: !!unknown && (big2 || tht), full: f.lib });
  }
  // 接頭：在板邊 2.5 公釐內、而且是側面插的
  const openings = [], tops = [], far = [];
  const sides = [['右', 1, 0, bb[2]], ['左', -1, 0, -bb[0]], ['後', 0, 1, bb[3]], ['前', 0, -1, -bb[1]]];
  for (const p of parts) {
    const keys = /MX|Cherry|Kailh|Choc|KEYSW/i.test(p.full + p.value), vertical = /Vertical/i.test(p.full), sw = /SW_|Switch|Button|Tact|SPDT/i.test(p.full), passive = /^(R|C|L|D|Q|F|U)\d/i.test(p.ref) && !/USB|TYPE-?C|Jack|HDMI|RJ45|Terminal|Molex|JST|Conn/i.test(p.full);
    // 一整排直插針腳是往上插的排針，不是側面接頭
    const thin = Math.min(...[0, 1].map(k => { const v = p.pads.map(q => q.at[k]); return Math.max(...v) - Math.min(...v); })), row = p.pads.length > 1 && p.pads.every(q => q.kind === 'pth') && thin < 1;
    if (!vertical && !p.back && !passive && !sw && (SIDE.test(p.full) || /^(USB|J|CN)\d*$/i.test(p.ref) && !row && !/PinHeader|Pin_Header|PinSocket|ICSP/i.test(p.full))) {
      // 找得到完整封閉的板邊才算距離；形狀不規則的板子用外接框的邊
      const near = sides.map(([name, nx, ny, d]) => { const s = p.body.concat(p.pads.map(q => q.at)).map(q => q[0] * nx + q[1] * ny), t = p.body.map(q => -q[0] * ny + q[1] * nx); return { name, nx, ny, dist: d - Math.max(...s), a: Math.min(...t), b: Math.max(...t), out: Math.max(...s) - d }; }).sort((a, b) => a.dist - b.dist)[0];
      if (near.dist < 5) {
        const near2 = near.dist < 2.5; if (!near2) far.push(p.id);
        const plug = PLUGS.find(([re]) => re.test(p.full))?.[1], w = Math.max(near.b - near.a + 0.8, plug?.[0] ?? 0), c = p.h / 2, hh = plug ? Math.max(plug[1], p.h + 0.8) : p.h + 0.8;
        openings.push({ id: p.id, lib: p.lib, side: near.name, nx: near.nx, ny: near.ny, mid: n3((near.a + near.b) / 2), w: n3(w), z0: n3(plug ? c - hh / 2 : -0.2), z1: n3(plug ? c + hh / 2 : hh), out: n3(Math.max(0, near.out)), deep: n3(Math.max(0, near.dist)), plug: !!plug, on: near2 }); continue;
      }
    }
    if (p.back) continue;
    const b = box2(p.body), mid = [(b[0] + b[2]) / 2, (b[1] + b[3]) / 2];
    if (keys) continue;
    if (sw && !/DIP|Slide|SPDT|DPDT|4PDT|Angled/i.test(p.full)) tops.push({ id: p.id, lib: p.lib, kind: '按鈕', at: mid, d: 4, on: true });
    else if (sw) { // 側面撥的開關
      const near = sides.map(([name, nx, ny, d]) => { const s = p.body.map(q => q[0] * nx + q[1] * ny), t = p.body.map(q => -q[0] * ny + q[1] * nx); return { name, nx, ny, dist: d - Math.max(...s), a: Math.min(...t), b: Math.max(...t), out: Math.max(...s) - d }; }).sort((a, c) => a.dist - c.dist)[0];
      if (near.dist < 2.5) openings.push({ id: p.id, lib: p.lib, side: near.name, nx: near.nx, ny: near.ny, mid: n3((near.a + near.b) / 2), w: n3(near.b - near.a + 0.8), z0: -0.2, z1: p.h + 0.8, out: n3(Math.max(0, near.out)), on: true });
    } else if (/LED/i.test(p.full) || /^(LED)\d*$/i.test(p.ref)) tops.push({ id: p.id, lib: p.lib, kind: '燈', at: mid, d: 2.4, on: true });
  }
  const odd = board.thickness > 2.4 || board.thickness < 0.6; // 層疊設定填錯很常見，照做的話開口會跟著錯
  return { outline, bb, size: [n3(bb[2] - bb[0]), n3(bb[3] - bb[1])], t: odd ? 1.6 : board.thickness, tFile: odd ? board.thickness : undefined, holes: holes.map(h => ({ ...h, on: true })), parts, openings, tops, far, devkits: parts.filter(p => /DevKit|NodeMCU|Wemos|D1_mini|Pro_?Micro|RPi_Pico|Raspberry_?Pi_Pico|ESP32-CAM/i.test(p.full)).map(p => p.id), pins: parts.filter(p => !p.back && /(PinHeader|Pin_Header|PinSocket|Socket_Strip|JST.*Vertical)/i.test(p.full) && !/Horizontal|Angled/i.test(p.full)).map(p => p.id), keys: parts.filter(p => /MX|Cherry|Kailh|Choc|KEYSW/i.test(p.full + p.value)).length, extraOutlines: rings.length - 1, closed: board.closed };
}

// 產生 Sculta-Pipe。回傳腳本、尺寸、要買的螺絲，以及做不到的事。
export function build(pl, opt = {}) {
  const o = { ...DEFAULTS, ...opt }, notes = [];
  const front = pl.parts.filter(p => !p.back), back = pl.parts.filter(p => p.back);
  const tall = Math.max(2, ...front.map(p => p.h)), under = Math.max(back.length ? Math.max(...back.map(p => p.h)) + 0.8 : 0, pl.parts.some(p => p.pads.some(q => q.kind === 'pth')) ? 3 : 2);
  const H = n3(tall + 1), S = n3(under), zb = n3(o.floor + S), zt = n3(zb + pl.t), zi = n3(zt + H), zT = n3(zi + o.roof);
  const rect = b => [[b[0], b[1]], [b[2], b[1]], [b[2], b[3]], [b[0], b[3]]], board = pl.outline, isBox = o.shape === 'box';
  // 有零件伸出板子（例如無線模組的天線），又不是接頭：牆往外退，把它包進來
  const opened = new Set(pl.openings.filter(q => q.on).map(q => q.id)), jut = pl.parts.filter(p => !opened.has(p.id)).map(p => ({ id: p.id, b: box2(p.body) })).filter(({ b }) => b[0] < pl.bb[0] - 0.3 || b[1] < pl.bb[1] - 0.3 || b[2] > pl.bb[2] + 0.3 || b[3] > pl.bb[3] + 0.3);
  const bb = jut.reduce((a, { b }) => [Math.min(a[0], b[0]), Math.min(a[1], b[1]), Math.max(a[2], b[2]), Math.max(a[3], b[3])], pl.bb), P = isBox || jut.length ? rect(bb) : board;
  if (jut.length) notes.push(`${jut.map(j => j.id).join('、')} 伸出板子外，牆往外退把它包進來`);
  if (pl.keys) notes.push('這看起來是鍵盤，上蓋沒有替鍵帽開孔，不適合直接用');
  if (pl.tFile !== undefined && pl.t === 1.6) notes.push(`檔案寫板厚 ${pl.tFile} 公釐，不太合理，先用一般的 1.6 做。量過不對，就在「零件高度」改`);
  if (pl.devkits.length) notes.push(`${pl.devkits.join('、')} 是整塊的開發板，上面自己的 USB 或鏡頭沒有開口`);
  if (pl.pins.length) notes.push(`${pl.pins.slice(0, 4).join('、')}${pl.pins.length > 4 ? ` 等 ${pl.pins.length} 個` : ''} 是往上插線的針腳或插座，會蓋在盒子裡，接線要另外開口`);
  const shut = pl.openings.filter(q => !q.on && pl.far.includes(q.id)).map(q => q.id); if (shut.length) notes.push(`${shut.join('、')} 離板邊比較遠，先沒開口；要用就在下面勾起來`);
  if (pl.tops.some(q => q.on && q.kind === '按鈕')) notes.push('按鈕孔很小，要用細棒按');
  const ask = pl.parts.filter(p => p.ask && p.why === '不認得').map(p => p.id); if (ask.length) notes.push(`${ask.join('、')} 的高度不認得，先抓個大概。請量一下再改`);
  const screwed = pl.holes.filter(h => h.on && SCREWS.some(s => h.d >= s[0] && h.d < s[1]));
  const useHoles = screwed.length >= 2;
  // 沒有（或只有一個）固定孔：在開口最少的兩側加四個耳朵鎖螺絲
  let posts = screwed.map(h => ({ at: h.at, s: SCREWS.find(s => h.d >= s[0] && h.d < s[1]), ear: false }));
  if (!useHoles) {
    const M = SCREWS[2], load = ax => pl.openings.filter(q => q.on && (ax ? q.ny : q.nx)).length, ax = load(0) < load(1) ? 0 : 1; // ax=1：耳朵長在前後兩側
    const off = o.gap + o.wall + 1.3, L = ax ? [bb[0], bb[2]] : [bb[1], bb[3]], D = ax ? [bb[1], bb[3]] : [bb[0], bb[2]], inx = Math.min(4, (L[1] - L[0]) / 4);
    posts = [[L[0] + inx, D[0] - off], [L[1] - inx, D[0] - off], [L[0] + inx, D[1] + off], [L[1] - inx, D[1] + off]].map(([l, d]) => ({ at: ax ? [l, d] : [d, l], s: M, ear: true }));
    notes.push(pl.holes.length ? '板子只有一個能鎖的固定孔，改在外側加四個螺絲耳朵' : '板子沒有固定孔，改在外側加四個螺絲耳朵');
  }
  const ears = posts.filter(p => p.ear), earShape = !isBox && ears.length ? 'box' : null; // 不規則板形的耳朵要有直邊可以靠
  const Q = earShape ? rect(bb) : P, same = Q === board;
  if (earShape && Math.abs(Math.abs(area(pl.outline)) - pl.size[0] * pl.size[1]) > 0.06 * pl.size[0] * pl.size[1]) notes.push('板形不規則又沒有固定孔，外殼改用方盒');
  const off = (d, R = Q) => `offset2d(${poly(R)},${n3(d)},join="round",segs=6)`;
  const at = (pts, z) => '[' + pts.map(p => `(${n3(p[0])},${n3(p[1])},${n3(z)})`).join(',') + ']';
  const ln = [], G = o.gap, W = o.wall;
  const chunk = (name, op, items) => { for (let i = 0; i < items.length; i += 60) ln.push(`${name} = ${name} | ${op.replace('@', '[' + items.slice(i, i + 60).join(',') + ']')}`); };
  // 開口：從牆內 1.5 公釐一路切到牆外
  const cuts = pl.openings.filter(q => q.on).map(q => {
    const edge = q.nx > 0 ? bb[2] : q.nx < 0 ? -bb[0] : q.ny > 0 ? bb[3] : -bb[1], r0 = edge - 1.5 - (q.deep ?? 0), r1 = edge + G + W + 6, mid = (r0 + r1) / 2, c = [q.nx * mid - q.ny * q.mid, q.ny * mid + q.nx * q.mid], z0 = Math.max(zt + q.z0, o.floor + 0.4), z1 = Math.min(zt + q.z1, zi - 0.01);
    return `box(${n3(q.nx ? r1 - r0 : q.w)},${n3(q.nx ? q.w : r1 - r0)},${n3(z1 - z0)},at=(${n3(c[0])},${n3(c[1])},${n3((z0 + z1) / 2)}))`;
  });
  const earR = 4.2, earSet = z => ears.length ? ` | add(cyl(${earR},${n3(z[1] - z[0])},segs=${SEG},z0=${n3(z[0])}),at=${at(ears.map(p => p.at), 0)})` : '';
  // 沒有孔就靠四周 1 公釐的托邊撐住板子；有孔就靠螺絲柱
  ln.push(`base = extrude2d(${off(G + W)},0,${zt})${earSet([0, zt])}`);
  ln.push(`base = base | add(extrude2d(${off(G + W / 2 - FIT)},0.5,${n3(zt + LIP)}))`);
  ln.push(`base = base | cut(extrude2d(${off(G)},${useHoles ? o.floor : zt},${n3(zt + LIP + 1)}))`);
  if (!useHoles) ln.push(`base = base | cut(extrude2d(${off(G - 0.01, board)},${zb},${n3(zt + 0.5)}))`, `base = base | cut(extrude2d(${off(-1, board)},${o.floor},${n3(zb + 0.5)}))`);
  ln.push(`lid = extrude2d(${off(G + W)},${zt},${zT})${earSet([zt, zT])}`);
  ln.push(`lid = lid | cut(extrude2d(${off(G)},${n3(zt - 1)},${zi}))`);
  ln.push(`lid = lid | cut(extrude2d(${off(G + W / 2 + FIT)},${n3(zt - 1)},${n3(zt + LIP + 0.2)}))`);
  const shop = new Map();
  if (useHoles) {
    const g = posts.map(p => ({ ...p, r: Math.max(p.s[3] / 2 + 1.5, 2.6) }));
    chunk('base', 'add(@)', g.map(p => `cyl(${n3(Math.max(p.r, p.s[4] / 2 + 1.2))},${n3(S + 0.5)},segs=${SEG},z0=${n3(o.floor - 0.5)},at=(${n3(p.at[0])},${n3(p.at[1])},0))`));
    chunk('lid', 'add(@)', g.map(p => `cyl(${n3(p.r)},${n3(H + 0.4)},segs=${SEG},z0=${n3(zt + 0.1)},at=(${n3(p.at[0])},${n3(p.at[1])},0))`));
  }
  for (const p of posts) {
    const [, , name, , , headH] = p.s, grip = zb - headH, reach = p.ear ? zt - headH : grip + pl.t, max = reach + (zT - 0.8 - zt), L = LENGTHS.filter(l => l <= max).pop() ?? 5;
    const key = `${name} × ${Math.min(L, reach + 8 > L ? L : LENGTHS.filter(l => l <= reach + 9).pop())}`; p.len = +key.split('× ')[1]; p.bite = n3(p.len - reach); shop.set(key, (shop.get(key) || 0) + 1);
    if (p.bite < 3) notes.push(`${p.ear ? '耳朵' : '固定孔'}的螺絲只咬進上蓋 ${p.bite.toFixed(1)} 公釐，偏淺`);
  }
  const thru = posts.map(p => { const d = +p.s[2].slice(1) + 0.4; return `cyl(${n3(d / 2)},${n3(zt + 6)},segs=${SEG},z0=-1,at=(${n3(p.at[0])},${n3(p.at[1])},0))`; });
  const head = posts.map(p => `cyl(${n3(p.s[4] / 2 + 0.25)},${n3(p.s[5] + 1)},segs=${SEG},z0=-1,at=(${n3(p.at[0])},${n3(p.at[1])},0))`);
  chunk('base', 'cut(@)', thru); chunk('base', 'cut(@)', head);
  chunk('lid', 'cut(@)', posts.map(p => `cyl(${n3(p.s[3] / 2)},${n3(zT - 0.8 - zt + 1)},segs=${SEG},z0=${n3(zt - 1)},at=(${n3(p.at[0])},${n3(p.at[1])},0))`));
  // 托邊要讓開焊腳和背面零件
  if (!useHoles) {
    const inner = board;
    const pins = pl.parts.flatMap(p => p.pads.filter(q => q.kind === 'pth' && edgeDist(q.at, inner) < Math.max(q.size[0], q.size[1]) / 2 + 1.6).map(q => `cyl(${n3(Math.max(q.size[0], q.size[1]) / 2 + 0.5)},${n3(S + 1)},segs=16,z0=${n3(o.floor + 0.01)},at=(${n3(q.at[0])},${n3(q.at[1])},0))`));
    const under = back.map(p => box2(p.crt)).filter(b => b[0] < pl.bb[0] + 1.4 || b[1] < pl.bb[1] + 1.4 || b[2] > pl.bb[2] - 1.4 || b[3] > pl.bb[3] - 1.4).map(b => [Math.max(b[0] - .3, pl.bb[0] - G + .05), Math.max(b[1] - .3, pl.bb[1] - G + .05), Math.min(b[2] + .3, pl.bb[2] + G - .05), Math.min(b[3] + .3, pl.bb[3] + G - .05)]).filter(b => b[2] > b[0] && b[3] > b[1]).map(b => `box(${n3(b[2] - b[0])},${n3(b[3] - b[1])},${n3(S + 1)},at=(${n3((b[0] + b[2]) / 2)},${n3((b[1] + b[3]) / 2)},${n3(o.floor + 0.01 + (S + 1) / 2)}))`);
    chunk('base', 'cut(@)', [...pins, ...under]);
  }
  // 在板邊找沒有零件的空位：上蓋往下壓；離固定孔遠的角落，底座也往上撐
  {
    const box = ps => ps.map(p => box2(p.crt)), busyT = box(front), busyB = box(back), pads = pl.parts.flatMap(p => p.pads), free = [];
    const clear = (q, bs) => !bs.some(r => q[0] > r[0] - 1.8 && q[0] < r[2] + 1.8 && q[1] > r[1] - 1.8 && q[1] < r[3] + 1.8);
    for (let i = 0; i < board.length; i++) { const a = board[i], b = board[(i + 1) % board.length], L = Math.hypot(b[0] - a[0], b[1] - a[1]); for (let t = 1.6; t <= L - 1.6; t += 1) { const nx = -(b[1] - a[1]) / L, ny = (b[0] - a[0]) / L, q = [a[0] + (b[0] - a[0]) * t / L + nx * 1.5, a[1] + (b[1] - a[1]) * t / L + ny * 1.5]; if (!inside(q, board) || pads.some(d => Math.hypot(d.at[0] - q[0], d.at[1] - q[1]) < Math.max(d.size[0], d.size[1]) / 2 + 1.5) || pl.holes.some(h => Math.hypot(h.at[0] - q[0], h.at[1] - q[1]) < h.d / 2 + 2)) continue; const T = clear(q, busyT), B = clear(q, busyB); if (T || B) free.push({ q, T, B }); } }
    const need = rect(pl.bb).filter(c => !useHoles || !posts.some(p => Math.hypot(p.at[0] - c[0], p.at[1] - c[1]) < 0.4 * Math.min(...pl.size) + 4)), press = [], prop = [];
    const pick = (c, key, got) => { const f = free.filter(v => v[key] && got.every(r => Math.hypot(r[0] - v.q[0], r[1] - v.q[1]) > 5)).sort((u, v) => Math.hypot(u.q[0] - c[0], u.q[1] - c[1]) - Math.hypot(v.q[0] - c[0], v.q[1] - c[1]))[0]; if (f) got.push(f.q); };
    for (const c of need) { pick(c, 'T', press); if (useHoles) pick(c, 'B', prop); }
    chunk('lid', 'add(@)', press.map(q => `cyl(1.2,${n3(H + 0.35)},segs=16,z0=${n3(zt + 0.15)},at=(${n3(q[0])},${n3(q[1])},0))`));
    chunk('base', 'add(@)', prop.map(q => `cyl(1.3,${n3(S + 0.45)},segs=16,z0=${n3(o.floor - 0.5)},at=(${n3(q[0])},${n3(q[1])},0))`));
    if (!useHoles && press.length < 3) notes.push(`零件太靠近板邊，只有 ${press.length} 個地方能從上面壓住；板子在殼裡可能會晃，墊一小塊泡棉`);
    if (useHoles && prop.length < need.length) notes.push('有一側離固定孔很遠又找不到地方撐，插拔時板子可能會翹');
  }
  chunk('base', 'cut(@)', cuts); chunk('lid', 'cut(@)', cuts);
  const tops = pl.tops.filter(q => q.on);
  chunk('lid', 'cut(@)', tops.map(q => `cyl(${n3(q.d / 2)},${n3(o.roof + 2)},segs=${SEG},z0=${n3(zi - 1)},at=(${n3(q.at[0])},${n3(q.at[1])},0))`));
  if (o.vents) {
    const slots = [], keep = [...posts.map(p => [p.at, 6]), ...tops.map(q => [q.at, q.d / 2 + 2])], w = Math.min(24, pl.size[1] - 14);
    for (let x = -Math.min(24, pl.size[0] / 2 - 9); w >= 8 && x <= Math.min(24, pl.size[0] / 2 - 9); x += 4) if (keep.every(([c, r]) => segDist(c, [x, -w / 2], [x, w / 2]) > r)) slots.push(`box(1.8,${n3(w)},${o.roof + 2},at=(${n3(x)},0,${n3(zi + o.roof / 2)}))`);
    slots.length ? chunk('lid', 'cut(@)', slots) : notes.push('上蓋放不下散熱孔');
  }
  ln.push(`base = base | mat("base", color=(0.93,0.62,0.13), roughness=0.6)`, `lid = lid | mat("lid", color=(0.93,0.62,0.13), roughness=0.6)`);
  // 檢查用的實體：板子加每個零件的方塊（孔要挖掉，不然螺絲柱會被當成碰撞）
  const chk = [`pcb = extrude2d(${poly(pl.outline)},${n3(zb + 0.02)},${n3(zt)})`];
  const solids = pl.parts.map(p => { const b = box2(p.body), z = p.back ? [zb - p.h, zb - 0.05] : [zt + 0.05, zt + p.h]; return { id: p.id, code: `box(${n3(Math.max(0.2, b[2] - b[0]))},${n3(Math.max(0.2, b[3] - b[1]))},${n3(z[1] - z[0])},at=(${n3((b[0] + b[2]) / 2)},${n3((b[1] + b[3]) / 2)},${n3((z[0] + z[1]) / 2)}))` }; });
  return { script: ln.join('\n'), check: chk, solids, notes, shop: [...shop].map(([k, n]) => `${k} 公釐，${n} 顆`), posts, useHoles, z: { zb, zt, zi, zT, H, S }, outer: [n3(bb[2] - bb[0] + 2 * (G + W)), n3(bb[3] - bb[1] + 2 * (G + W)), zT], opt: o };
}
