// 用真正要上線的 WASM + judge.mjs 重跑機場考卷；並跟原生 Tachyon 逐字比對。
// node eval.mjs <wasm> <idx> <names.bin> <airports.dat> <native-bin> <out.json>
import fs from 'fs'; import { execFileSync } from 'child_process'; import Papa from 'papaparse';
import { boot } from './engine.mjs'; import { judge, solve } from './judge.mjs'; import { asks } from './places.mjs';
import { table } from './names.mjs';
const [wasm, idx, names, air, bin, out] = process.argv.slice(2);
const full = table(new Uint8Array(fs.readFileSync(names)).buffer), t0 = performance.now(), E = await boot(fs.readFileSync(wasm), fs.readFileSync(idx)), load = performance.now() - t0;
const km = (a, b, c, d) => { const p = Math.PI / 180; return 12742 * Math.asin(Math.sqrt(Math.sin((c - a) * p / 2) ** 2 + Math.cos(a * p) * Math.cos(c * p) * Math.sin((d - b) * p / 2) ** 2)); };
const seen = new Set(), rows = [];
for (const r of Papa.parse(fs.readFileSync(air, 'utf8').trim(), { escapeChar: '\\' }).data) { const c = (r[2] || '').trim(), k = (r[3] || '').trim(), id = c + '|' + k; if (!c || seen.has(id)) continue; seen.add(id); rows.push([c, k, +r[6], +r[7]]); }
const typo = s => { const m = s.length >> 1, L = /\p{Ll}/u; for (const i of [...Array(s.length).keys()].slice(m).concat([...Array(m).keys()].slice(1))) if (i > 0 && s[i + 1] && L.test(s[i]) && L.test(s[i + 1]) && s[i] !== s[i + 1]) return s.slice(0, i) + s[i + 1] + s[i] + s.slice(i + 2); return null; };
function run(list, save, smart = true) {
  const S = {}, t = performance.now(), raws = [], wrong = [];
  for (const [q, la, lo] of list) { let raw = '', h, j; if (smart) { const r = solve(asks(q), (x, cc) => JSON.parse(raw = E.raw(x, cc, 20)), full); h = r.hits; j = r; } else { raw = E.raw(q, '', 10); h = JSON.parse(raw); j = judge(q, h, full); h = j.hits; } raws.push(raw); const o = S[j.s] ??= { n: 0, hit: 0, inTen: 0 }; o.n++;
    if (h[0]) { const near = f => km(la, lo, f.geometry.coordinates[1], f.geometry.coordinates[0]) <= 100; const ok = near(h[0]); o.hit += ok; o.inTen += h.slice(0, 10).some(near); if (!ok && j.s === 'ok') wrong.push([q, h[0].properties.name + ', ' + (h[0].properties.state || '') + ', ' + h[0].properties.countrycode, Math.round(km(la, lo, h[0].geometry.coordinates[1], h[0].geometry.coordinates[0]))]); } }
  return { n: list.length, msEach: +((performance.now() - t) / list.length).toFixed(3), hit: Object.values(S).reduce((a, b) => a + b.hit, 0), by: S, wrongOk: wrong.length, ...(save ? { wrongSample: wrong.slice(0, 40) } : {}), raws };
}
const A = run(rows.map(r => [r[0] + ', ' + r[1], r[2], r[3]]), true), P = run(rows.map(r => [r[0] + ', ' + r[1], r[2], r[3]]), false, false), B = run(rows.map(r => [r[0], r[2], r[3]]), true);
const T = rows.filter(r => r[0].length >= 5).map(r => [typo(r[0]), r]).filter(x => x[0]), C = run(T.map(([t, r]) => [t + ', ' + r[1], r[2], r[3]])), D = run(T.map(([, r]) => [r[0] + ', ' + r[1], r[2], r[3]]));
let same = 0; if (bin !== '-') { const o = execFileSync(bin, [idx], { input: rows.map(r => r[0] + ', ' + r[1]).join('\n') + '\n', maxBuffer: 1 << 30, encoding: 'utf8' }).trim().split('\n'); o.forEach((l, i) => { same += JSON.stringify(JSON.parse(l)) === JSON.stringify(JSON.parse(P.raws[i])); }); }
for (const x of [A, B, C, D, P]) delete x.raws;
const R = { exam: 'OpenFlights airports.dat，城市去重，第一名離機場 100 公里內算對', loadMs: Math.round(load), memMB: Math.round(E.mem() / 1048576), parity: { same, of: rows.length }, cityCountry: A, plainCityCountry: P, cityOnly: B, typo: C, typoClean: D };
fs.writeFileSync(out, JSON.stringify(R, null, 1)); const br = x => JSON.stringify({ n: x.n, hit: x.hit, ms: x.msEach, by: x.by, wrongOk: x.wrongOk }); for (const k of ['cityCountry', 'plainCityCountry', 'cityOnly', 'typo', 'typoClean']) console.log(k, br(R[k])); console.log(R.parity, R.loadMs, R.memMB, JSON.stringify(A.wrongSample.slice(0, 40)));
