import initDefault, { initSync, tran } from './pkg/bs_wasm.js';
window.BSPICE = {
  async load(url) { const r = await fetch(url); if (!r.ok) throw new Error('wasm ' + r.status); await initDefault({ module_or_path: await r.arrayBuffer() }); },
  tran
};
