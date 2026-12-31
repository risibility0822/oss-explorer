import { readFileSync, writeFileSync } from 'node:fs'
import { Matcher, splitLine, countSets } from './match.js'
import * as C from './corpus.mjs'
const m = new Matcher(JSON.parse(readFileSync(new URL('../../data/catalog.json', import.meta.url))))
const out = {}
for (const k of process.argv.slice(2)) {
  const rows = C[k].map(([line, want]) => { const s = splitLine(line), r = m.find(s.name, s.dose, s.extra); const ok = want ? want.includes(r.best) : r.best === null; return { line, name: s.name, dose: s.dose, got: r.best, sure: r.sure, assume: r.assume, ok, near: !!want && r.list.some((c) => want.includes(c.id)) } })
  out[k] = { n: rows.length, ok: rows.filter((r) => r.ok).length, wrongButSure: rows.filter((r) => !r.ok && r.sure).length, wrongAsk: rows.filter((r) => !r.ok && !r.sure).length }
  console.log(k, out[k]); for (const r of rows) if (!r.ok || process.env.V) console.log(' ', r.ok ? 'o' : 'X', r.line, '|', r.name, '|', r.dose, '→', r.got, r.sure ? '確定' : r.assume ?? '找不到', r.near ? '（候選裡有）' : '')
  writeFileSync(new URL(`../out/match-${k}.json`, import.meta.url), JSON.stringify({ summary: out[k], rows }, null, 1))
}

// 684 個動作的中文名、英文名都要配回自己；組數要算對
const items = m.items.map((i) => i.x), bad = items.flatMap((x) => [x.zh, x.en].filter((n) => { const s = splitLine(n + ' 3x10'), r = m.find(s.name, s.dose, s.extra); return r.best !== x.id }).map((n) => `${n} → ${m.byId.get(m.find(n).best)?.zh}`))
console.log('配不回自己', bad.length, bad); const wrong = C.sets.filter(([d, n]) => countSets(d) !== n); console.log('組數算錯', wrong.map(([d, n]) => [d, n, countSets(d)]))
writeFileSync(new URL('../out/match-names.json', import.meta.url), JSON.stringify({ names: items.length * 2, notSelf: bad, setsWrong: wrong }, null, 1))
