// 整流電路的 0.9% 從哪來？把最大時間步從 0.2 ms 縮到 0.01 ms 再比一次（兩邊同樣設定）
import fs from 'node:fs';
import { execFileSync } from 'node:child_process';
import { initSync, tran, exportSpice } from '../pkg/bs_wasm.js';
initSync({ module: fs.readFileSync(new URL('../pkg/bs_wasm_bg.opt.wasm', import.meta.url)) });
const NG = process.env.NGSPICE || 'ngspice', OUT = process.env.OUT || 'out';
const interp = (xs, ys, x) => { let lo = 0, hi = xs.length - 1; if (x <= xs[0]) return ys[0]; if (x >= xs[hi]) return ys[hi];
  while (hi - lo > 1) { const m = (lo + hi) >> 1; if (xs[m] <= x) lo = m; else hi = m; } const k = (x - xs[lo]) / (xs[hi] - xs[lo]); return ys[lo] + k * (ys[hi] - ys[lo]); };
const base = JSON.parse(fs.readFileSync('half-wave-rectifier-filtered.bsc', 'utf8'));
const res = [];
for (const c of [22e-6, 100e-6, 470e-6]) for (const ms of [2e-4, 5e-5, 1e-5]) {
  const b = structuredClone(base); b.parts.find(p => p.id === 'C1').p.c = c; const j = JSON.stringify(b);
  const r = tran(j, 0.12, ms); const s = r.series.find(x => x.name === 'V(OUT)');
  const deck = exportSpice(j).replace(/\.end\s*$/, '') + `.tran ${ms} 0.12\n.control\nrun\nwrdata ${OUT}/step_ng.txt v(out)\nquit\n.endc\n.end\n`;
  fs.writeFileSync(`${OUT}/step_deck.cir`, deck); execFileSync(NG, ['-b', `${OUT}/step_deck.cir`], { stdio: 'pipe' });
  const rows = fs.readFileSync(`${OUT}/step_ng.txt`, 'utf8').trim().split('\n').map(l => l.trim().split(/\s+/).map(Number));
  const nt = rows.map(a => a[0]), ny = rows.map(a => a[1]); const sw = Math.max(...ny) - Math.min(...ny);
  let m = 0, at = 0; for (let i = 0; i < nt.length; i++) { const d = Math.abs(interp(r.t, s.values, nt[i]) - ny[i]); if (d > m) { m = d; at = nt[i]; } }
  const row = { c, maxStep: ms, bsPoints: r.t.length, ngPoints: nt.length, maxErrPct: 100 * m / sw, atMs: at * 1000 }; res.push(row); console.log(JSON.stringify(row));
}
fs.writeFileSync(`${OUT}/step_check.json`, JSON.stringify(res, null, 1));
