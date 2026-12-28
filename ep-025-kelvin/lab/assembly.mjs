// 裝得進去嗎：把「板子＋零件」從上往下放進底座、再把上蓋往下蓋，每 1 公釐查一次有沒有撞到。用法：node assembly.mjs <sculta.wasm> <json 資料夾> [名稱…]
import { readFileSync, readdirSync } from 'fs'; import { openCase } from './src/engines.js'; import { plan, build } from './src/case.js';
const [sw, dir, ...only] = process.argv.slice(2), eng = await openCase(readFileSync(sw)), out = {};
for (const f of readdirSync(dir).sort()) {
  const n = f.slice(0, -5); if (only.length && !only.includes(n)) continue; let pl; try { pl = plan(JSON.parse(readFileSync(`${dir}/${f}`))); } catch { continue; }
  const p = build(pl), s = eng.createSession(); s.setUnit('mm'); s.eval(p.script); const bad = { base: new Set(), lid: new Set() };
  const solids = [{ id: '板子', code: p.check[0].slice(6) }, ...p.solids], hit = (code, part, dz) => { try { s.eval(`t = ${code} | move(0,0,${dz})\nassert clearance(${part}, t) > 0.02, "hit"`); return false; } catch (e) { if (/hit/.test(e.message)) return true; throw e; } };
  for (const q of solids) for (let z = 0; z <= p.z.zT; z++) { if (hit(q.code, 'base', z)) bad.base.add(`${q.id}@${z}`); if (hit(q.code, 'lid', -z) ) bad.lid.add(`${q.id}@${z}`); }
  const plugs = pl.openings.filter(q => q.on && q.plug && /USB[_-]?C|TYPE-?C/i.test(q.lib)).map(q => { // USB-C 插頭殼 12.35×6.5（常見的最大尺寸），從牆外一路到接頭前緣
    const bb = pl.bb, e = q.nx > 0 ? bb[2] : q.nx < 0 ? -bb[0] : q.ny > 0 ? bb[3] : -bb[1], r0 = e - q.deep + q.out + 0.1, r1 = e + 12, m = (r0 + r1) / 2, z = p.z.zt + (q.z0 + q.z1) / 2, code = `box(${q.nx ? r1 - r0 : 12.35},${q.nx ? 12.35 : r1 - r0},6.5,at=(${q.nx * m - q.ny * q.mid},${q.ny * m + q.nx * q.mid},${z}))`;
    return q.id + (hit(code, 'base', 0) || hit(code, 'lid', 0) ? ' 擋住' : ' 插得進'); });
  bad.base.delete('板子@0'); // 板子坐在柱子上，本來就會碰到
  s.free(); out[n] = { base: [...bad.base], lid: [...bad.lid], plugs }; console.log(n, JSON.stringify(out[n]).slice(0, 300));
}
