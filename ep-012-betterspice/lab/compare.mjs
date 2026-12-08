// 同一個電路：BetterSPICE（WASM，跟網頁 Demo 同一份引擎）跑一次 → exportSpice 匯出網表 → ngspice 再跑一次 → 比較
import fs from 'node:fs';
import { execFileSync } from 'node:child_process';
import { initSync, tran, exportSpice } from '../pkg/bs_wasm.js';
const WASM = process.env.BS_WASM || new URL('../pkg/bs_wasm_bg.opt.wasm', import.meta.url);
initSync({ module: fs.readFileSync(WASM) });
const NG = process.env.NGSPICE || 'ngspice';
const OUT = process.env.OUT || 'out';
fs.mkdirSync(OUT, { recursive: true });
const CIRCUITS = [
  { key: 'rc', file: 'rc-charge.bsc', part: 'R1', param: 'r', values: [220, 470, 1000, 2200, 4700], sig: 'V(C1)', ng: 'v(c1)', uic: false },
  { key: 'rect', file: 'half-wave-rectifier-filtered.bsc', part: 'C1', param: 'c', values: [22e-6, 47e-6, 100e-6, 220e-6, 470e-6, 1000e-6], sig: 'V(OUT)', ng: 'v(out)', uic: false },
  { key: 'rectfine', file: 'half-wave-rectifier-filtered.bsc', part: 'C1', param: 'c', values: [22e-6, 47e-6, 100e-6, 220e-6, 470e-6, 1000e-6], sig: 'V(OUT)', ng: 'v(out)', uic: false, maxStep: 5e-5 },
  { key: 'lc', file: 'lc-tank.bsc', part: 'R1', param: 'r', values: [0.2, 1, 3, 10, 30], sig: 'V(TANK)', ng: 'v(tank)', uic: true },
];
const med = a => [...a].sort((x, y) => x - y)[Math.floor(a.length / 2)];
const interp = (xs, ys, x) => { let lo = 0, hi = xs.length - 1; if (x <= xs[0]) return ys[0]; if (x >= xs[hi]) return ys[hi];
  while (hi - lo > 1) { const m = (lo + hi) >> 1; if (xs[m] <= x) lo = m; else hi = m; }
  const k = (x - xs[lo]) / (xs[hi] - xs[lo]); return ys[lo] + k * (ys[hi] - ys[lo]); };
const results = [];
for (const C of CIRCUITS) {
  const base = JSON.parse(fs.readFileSync(C.file, 'utf8'));
  const stop = base.sim.simulate.stop, maxStep = C.maxStep ?? base.sim.simulate.maxStep;
  for (const v of C.values) {
    const c = structuredClone(base);
    c.parts.find(p => p.id === C.part).p[C.param] = v;
    const j = JSON.stringify(c);
    // BetterSPICE：跑 3 次取中位數
    const tb = []; let r;
    for (let i = 0; i < 3; i++) { const t0 = performance.now(); r = tran(j, stop, maxStep); tb.push(performance.now() - t0); }
    const s = r.series.find(x => x.name === C.sig);
    // ngspice：同一份網表加上 .tran 與輸出指令
    const deck = exportSpice(j).replace(/\.end\s*$/, '') +
      `.tran ${maxStep} ${stop}${C.uic ? ' uic' : ''}\n.control\nrun\nwrdata ${OUT}/ng_${C.key}_${v}.txt ${C.ng}\nquit\n.endc\n.end\n`;
    const deckPath = `${OUT}/deck_${C.key}_${v}.cir`; fs.writeFileSync(deckPath, deck);
    const tn = [];
    for (let i = 0; i < 3; i++) { const t0 = performance.now(); execFileSync(NG, ['-b', deckPath], { stdio: 'pipe' }); tn.push(performance.now() - t0); }
    const rows = fs.readFileSync(`${OUT}/ng_${C.key}_${v}.txt`, 'utf8').trim().split('\n').map(l => l.trim().split(/\s+/).map(Number)).filter(a => a.length >= 2 && a.every(Number.isFinite));
    const nt = rows.map(a => a[0]), ny = rows.map(a => a[1]);
    const swing = Math.max(...ny) - Math.min(...ny);
    let maxErr = 0, se = 0;
    for (let i = 0; i < nt.length; i++) { const d = Math.abs(interp(r.t, s.values, nt[i]) - ny[i]); maxErr = Math.max(maxErr, d); se += d * d; }
    const rms = Math.sqrt(se / nt.length);
    // 給網頁畫圖用：兩邊都取 801 個等距點
    const N = 800, pts = [...Array(N + 1)].map((_, i) => stop * i / N);
    const bsGrid = pts.map(t => +interp(r.t, s.values, t).toFixed(5)), ngGrid = pts.map(t => +interp(nt, ny, t).toFixed(5));
    // 網頁 Demo 用的同一種算法：兩邊都在 801 個等距點上比
    let m4 = 0; for (let i = 0; i <= N; i++) m4 = Math.max(m4, Math.abs(bsGrid[i] - ngGrid[i]));
    // 整流的漣波：最後一個週期（0.1–0.12 s）的最大－最小
    let ripple = null;
    if (C.key.startsWith('rect')) { const w = (ts, ys) => { const a = ys.filter((_, i) => ts[i] >= 0.1); return Math.max(...a) - Math.min(...a); };
      ripple = { bs: w(r.t, s.values), ng: w(nt, ny) }; }
    const row = { circuit: C.key, stop, maxStep, part: C.part, param: C.param, value: v, signal: C.sig, bsPoints: r.t.length, ngPoints: nt.length,
      swing, maxErr, maxErrPct: 100 * maxErr / swing, maxErrGridPct: 100 * m4 / swing, rmsPct: 100 * rms / swing, bsMs: tb, ngMs: tn, bsMed: med(tb), ngMed: med(tn), ripple, bsGrid, ngGrid };
    results.push(row);
    console.log(C.key, C.part, v, `pts bs=${r.t.length} ng=${nt.length}`, `maxErr=${row.maxErrPct.toFixed(3)}% rms=${row.rmsPct.toFixed(3)}%`, `bs=${row.bsMed.toFixed(1)}ms ng=${row.ngMed.toFixed(1)}ms`, ripple ? `ripple bs=${ripple.bs.toFixed(3)} ng=${ripple.ng.toFixed(3)}` : '');
  }
}
fs.writeFileSync(`${OUT}/compare.json`, JSON.stringify({ date: new Date().toISOString(), ngspice: execFileSync(NG, ['-v']).toString().split('\n').find(l => /ngspice-/.test(l))?.trim(), node: process.version, results }, null, 1));
