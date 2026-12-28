// 兩個引擎的薄包裝。Node（lab 腳本）和瀏覽器 Worker 共用。
import { WASI, File, OpenFile, ConsoleStdout, PreopenDirectory } from '@bjorn3/browser_wasi_shim';
import { ScultaEngine, loadSculta } from './sculta-edge.mjs';

export async function readBoard(module, bytes) { // Kelvin：把 .kicad_pcb 放進一個假的檔案系統，跑一次命令列程式，收 stdout
  const out = [], err = [];
  const fds = [new OpenFile(new File([])), new ConsoleStdout(b => out.push(b.slice())), new ConsoleStdout(b => err.push(b.slice())), new PreopenDirectory('/', new Map([['board.kicad_pcb', new File(bytes)]]))];
  const wasi = new WASI(['boardcase', '/board.kicad_pcb'], [], fds, { debug: false });
  const inst = await WebAssembly.instantiate(module, { wasi_snapshot_preview1: wasi.wasiImport });
  try { wasi.start(inst); } catch (e) { const t = await new Blob(err).text(); throw new Error('KELVIN_CRASH ' + (t || e.message).slice(0, 300)); }
  return new Blob(out).text();
}

const EPS = 0.02;
export async function openCase(wasm) { return loadSculta(wasm); }
export function makeCase(eng, plan) { // Sculta：跑腳本、檢查封閉、逐一檢查零件有沒有撞到外殼
  const s = eng.createSession(); s.setUnit('mm'); s.eval(plan.script);
  const solid = ['base', 'lid'].map(n => { const v = s.invariants(n); return { name: n, watertight: v.watertight, bad: v.non_manifold_edges + v.boundary_edges, pieces: v.components, volume: v.volume, bbox: [v.bbox_min, v.bbox_max] }; });
  const mesh = Object.fromEntries(['base', 'lid'].map(n => { const m = s.exportIndexedTriangles({ part: n }); return [n, { pos: m.positions.slice(), idx: m.indices.slice() }]; }));
  const c = eng.createSession(); c.setUnit('mm'); c.eval(plan.script);
  const hit = [], touches = (code, part) => { try { c.eval(`${code}\nassert clearance(${part}, t) > ${EPS}, "hit"`); return false; } catch (e) { if (/hit/.test(e.message)) return true; throw e; } };
  for (const part of ['base', 'lid']) { if (touches(plan.check.join('\n').replace(/^pcb/, 't'), part) && part === 'lid') hit.push({ id: '板子本身', part }); for (const q of plan.solids) if (touches('t = ' + q.code, part)) hit.push({ id: q.id, part }); }
  c.free();
  return { session: s, solid, mesh, hit };
}
export function exportCase(eng, plan, format) {
  if (format === 'sculta') return new TextEncoder().encode('# 單位：公釐。用 sculta eval --unit mm --out case.3mf 這個檔.sculta 重跑\n' + plan.script + '\n');
  const s = eng.createSession(); s.setUnit('mm');
  const lay = format === 'step' ? '' : `\nlid = lid | rot(180,0,0) | align_z0(0) | move(0,${(plan.outer[1] + (plan.posts.some(p => p.ear) ? 16 : 6)).toFixed(1)},0)`; // 列印檔：上蓋翻過來放旁邊
  s.eval(plan.script + lay); const b = s.exportSceneBytes(format).slice(); s.free(); return b;
}
