// 批次：Kelvin（WASM）讀每一塊板子 → 做外殼 → 查封閉、碰撞 → 存 3MF／STL。用法：node bench.mjs <kelvin.wasm> <sculta.wasm> <板子資料夾> <輸出資料夾> [--fit|--box]
import { readFileSync, writeFileSync, readdirSync, mkdirSync } from 'fs';
import { readBoard, openCase, makeCase, exportCase } from './src/engines.js';
import { plan, build } from './src/case.js';
const [kw, sw, dir, out, only] = process.argv.slice(2), mod = await WebAssembly.compile(readFileSync(kw)), eng = await openCase(readFileSync(sw)); mkdirSync(out + '/json', { recursive: true });
const med = a => a.sort((x, y) => x - y)[a.length >> 1], rows = [];
for (const f of readdirSync(dir).filter(f => f.endsWith('.kicad_pcb')).sort()) {
  const name = f.slice(0, -10), bytes = readFileSync(`${dir}/${f}`), row = { name, kb: Math.round(bytes.length / 1024) };
  try {
    const ts = []; let text; for (let i = 0; i < 3; i++) { const t = performance.now(); text = await readBoard(mod, new Uint8Array(bytes)); ts.push(performance.now() - t); }
    writeFileSync(`${out}/json/${name}.json`, text); row.readMs = Math.round(med(ts)); const b = JSON.parse(text); row.format = b.format; const pl = plan(b); row.size = pl.size; row.parts = b.parts.length; row.holes = pl.holes.length; row.openings = pl.openings.map(o => o.id + '/' + o.side); row.tops = pl.tops.length;
    for (const shape of ['fit', 'box']) { try { const p = build(pl, { shape }), tb = []; let r; for (let i = 0; i < 3; i++) { const t = performance.now(); r = makeCase(eng, p); r.session.free(); tb.push(performance.now() - t); } row[shape] = { ok: r.solid.every(s => s.watertight && !s.bad && s.pieces === 1), pieces: r.solid.map(s => s.pieces), ms: Math.round(med(tb)), hit: r.hit.map(h => h.id + '/' + h.part), screws: p.shop, notes: p.notes, h: p.z.zT }; for (const x of ['3mf', 'stl', 'step']) writeFileSync(`${out}/${name}-${shape}.${x}`, exportCase(eng, p, x)); } catch (e) { row[shape] = { error: e.message.slice(0, 300) }; } }
  } catch (e) { row.error = e.message.slice(0, 300); }
  rows.push(row); console.log(JSON.stringify(row));
}
writeFileSync(out + '/bench.json', JSON.stringify(rows, null, 1));
