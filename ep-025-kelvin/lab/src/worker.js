import { readBoard, openCase, makeCase, exportCase } from './engines.js';
let kelvin, sculta;
const get = async (url, name) => { for (let i = 0; ; i++) { try { const r = await fetch(url); if (!r.ok) throw new Error(r.status); return await r.arrayBuffer(); } catch (e) { if (i > 2) throw new Error('LOAD ' + name); await new Promise(r => setTimeout(r, 600 * (i + 1))); } } };
onmessage = async ({ data: { n, cmd, ...a } }) => {
  try {
    if (cmd === 'load') { [kelvin, sculta] = await Promise.all([get(a.kelvin, 'Kelvin').then(b => WebAssembly.compile(b)), get(a.sculta, 'Sculta').then(b => openCase(new Uint8Array(b)))]); postMessage({ n, ok: true }); }
    if (cmd === 'read') { const t = performance.now(), text = await readBoard(kelvin, new Uint8Array(a.bytes)); postMessage({ n, ok: JSON.parse(text), ms: performance.now() - t }); }
    if (cmd === 'build') { const t = performance.now(), r = makeCase(sculta, a.plan); r.session.free(); postMessage({ n, ok: { solid: r.solid, mesh: r.mesh, hit: r.hit }, ms: performance.now() - t }); }
    if (cmd === 'export') { const b = exportCase(sculta, a.plan, a.format); postMessage({ n, ok: b }, [b.buffer]); }
  } catch (e) { postMessage({ n, err: String(e.message || e) }); }
};
