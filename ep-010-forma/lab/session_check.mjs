import { loadForma } from "forma-3d";
const eng = await loadForma();
const s = eng.createSession();
let t=performance.now();
let o = s.eval("flange = box(4, 2, 0.4) | cut(cyl(0.5, 1))");
console.log("ok", o.ok, o.elapsed_ms, Object.keys(o.parts), performance.now()-t);
try { o = s.eval("flange = flange | cut(box(9,9,9))"); console.log("bad", o.ok, o.text.slice(0,200)); } catch(e){ console.log("threw", e.message.slice(0,200)); }
console.log(JSON.stringify(s.invariants("flange")).slice(0,300));
t=performance.now(); const png = s.exportViewPngBytes({view:"iso", size:512}); console.log("png", png.length, performance.now()-t);
console.log("stl", s.exportBytes("stl").length, "glb", s.exportBytes("glb").length);
