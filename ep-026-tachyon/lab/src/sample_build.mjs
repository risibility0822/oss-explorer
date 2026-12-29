// 範例的答案：用同一個 WASM、同一份索引算好存起來，第一次打開不用先下載 14 MB 就看得到。
import fs from 'fs'; import { boot } from './engine.mjs'; import { solve } from './judge.mjs'; import { asks } from './places.mjs'; import { trim } from './trim.mjs'; import { SAMPLES } from './samples.mjs'; import { read } from './table.mjs';
import { table } from './names.mjs';
const [wasm, idx, names, out] = process.argv.slice(2), E = await boot(fs.readFileSync(wasm), fs.readFileSync(idx)), R = {}, full = table(new Uint8Array(fs.readFileSync(names)).buffer);
for (const [k, s] of Object.entries(SAMPLES)) { const t = read(s.text); R[k] = t.rows.map(r => trim(solve(asks(r[t.place], t.country >= 0 ? r[t.country] : ''), (q, c) => JSON.parse(E.raw(q, c, 20)), full))); console.log(k, R[k].map((r, i) => t.rows[i][t.place] + ':' + r.s + ':' + (r.hits[0]?.zh || r.hits[0]?.n || '')).join(' | ')); }
fs.writeFileSync(out, JSON.stringify(R));
