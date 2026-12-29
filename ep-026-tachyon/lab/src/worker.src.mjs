import { boot } from './engine.mjs'; import { solve } from './judge.mjs'; import { asks } from './places.mjs'; import { trim } from './trim.mjs'; import { table } from './names.mjs';
let E, full, loading;
const base = new URL('.', self.location.href);
async function get(name, size, on) {
  const r = await fetch(new URL(name, base)); if (!r.ok) throw new Error('下載失敗（' + r.status + '）');
  const rd = r.body.getReader(), out = []; let n = 0;
  for (;;) { const { done, value } = await rd.read(); if (done) break; out.push(value); n += value.length; on(Math.min(1, n / size)); }
  return new Blob(out);
}
async function load(sizes) {
  const [w, nm, z] = await Promise.all([get('tachyon.wasm', sizes.wasm, () => {}), get('names.bin', sizes.idx, () => {}), get('world.idx.gz', sizes.idx, p => postMessage({ type: 'progress', p }))]);
  const head = new Uint8Array(await z.slice(0, 2).arrayBuffer());
  const idx = head[0] === 0x1f && head[1] === 0x8b ? await new Response(z.stream().pipeThrough(new DecompressionStream('gzip'))).arrayBuffer() : await z.arrayBuffer();
  full = table(await nm.arrayBuffer()); E = await boot(await w.arrayBuffer(), new Uint8Array(idx)); postMessage({ type: 'ready' });
}
onmessage = async ({ data: m }) => {
  try {
    if (!E) await (loading ??= load(m.sizes).catch(e => { loading = null; throw e; }));
    if (m.type !== 'solve') return;
    const t = performance.now(), search = (q, cc) => JSON.parse(E.raw(q, cc, 20)); let out = [];
    for (let i = 0; i < m.rows.length; i++) {
      out.push(trim(solve(asks(m.rows[i].place, m.rows[i].country, m.home), search, full)));
      if (out.length === 200) { postMessage({ type: 'part', id: m.id, out, done: i + 1 }); out = []; }
    }
    postMessage({ type: 'part', id: m.id, out, done: m.rows.length, end: true, ms: performance.now() - t });
  } catch (e) { postMessage({ type: 'error', id: m.id, message: String(e.message || e) }); }
};
