// 對照組：同一份地名（含全部別名）、同一套拆國家的規則，但只認「一字不差」（忽略大小寫與重音），同名取人口最多。
// node exact.mjs <dump.jsonl> <extra.tsv> <airports.dat> <eval.json> <out.json>
import fs from 'fs'; import readline from 'readline'; import Papa from 'papaparse'; import { asks } from './places.mjs'; import { fold } from './judge.mjs';
const [dump, extra, air, evalf, out] = process.argv.slice(2), P = new Map(), X = new Map();
for (const l of fs.readFileSync(extra, 'utf8').split('\n')) { const p = l.split('\t'); if (p[3]) (X.get(+p[1]) ?? X.set(+p[1], []).get(+p[1])).push(p[3]); }
for await (const l of readline.createInterface({ input: fs.createReadStream(dump) })) { const o = JSON.parse(l); if (o.type !== 'Place') continue; const c = o.content, pop = +c.extra.population; if (c.osm_value === 'country' || c.osm_value === 'state') continue;
  for (const n of new Set([...Object.values(c.name).flatMap(v => v.split(';')), ...(X.get(c.object_id) || [])].map(fold))) for (const k of [n, n + '|' + c.country_code]) if (!P.has(k) || P.get(k)[0] < pop) P.set(k, [pop, ...c.centroid]); }
const km = (a, b, c, d) => { const p = Math.PI / 180; return 12742 * Math.asin(Math.sqrt(Math.sin((c - a) * p / 2) ** 2 + Math.cos(a * p) * Math.cos(c * p) * Math.sin((d - b) * p / 2) ** 2)); };
const typo = s => { const m = s.length >> 1, L = /\p{Ll}/u; for (const i of [...Array(s.length).keys()].slice(m).concat([...Array(m).keys()].slice(1))) if (i > 0 && s[i + 1] && L.test(s[i]) && L.test(s[i + 1]) && s[i] !== s[i + 1]) return s.slice(0, i) + s[i + 1] + s[i] + s.slice(i + 2); return null; };
const seen = new Set(), rows = []; for (const r of Papa.parse(fs.readFileSync(air, 'utf8').trim(), { escapeChar: '\\' }).data) { const c = (r[2] || '').trim(), k = (r[3] || '').trim(), id = c + '|' + k; if (!c || seen.has(id)) continue; seen.add(id); rows.push([c, k, +r[6], +r[7]]); }
const run = L => { let hit = 0, none = 0; for (const [q, la, lo] of L) { let h; for (const a of asks(q)) { h = P.get(fold(a.q) + (a.cc ? '|' + a.cc : '')); if (h) break; } if (!h) none++; else hit += km(la, lo, h[2], h[1]) <= 100; } return { n: L.length, hit, none }; };
const T = rows.filter(r => r[0].length >= 5).map(r => [typo(r[0]), r]).filter(x => x[0]), E = JSON.parse(fs.readFileSync(evalf));
const R = { clean: run(T.map(([, r]) => [r[0] + ', ' + r[1], r[2], r[3]])), typo: run(T.map(([t, r]) => [t + ', ' + r[1], r[2], r[3]])), all: run(rows.map(r => [r[0] + ', ' + r[1], r[2], r[3]])), tachyon: { clean: E.typoClean.hit, typo: E.typo.hit, n: E.typo.n }, sampleTypos: T.slice(0, 8).map(x => x[0]) };
fs.writeFileSync(out, JSON.stringify(R, null, 1)); console.log(R);
