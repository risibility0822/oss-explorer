// 3D 檢視：外殼用 Sculta 算出來的網格，板子和零件畫成示意方塊。
import * as T from 'three';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';
export function makeView(canvas, colors) {
  const R = new T.WebGLRenderer({ canvas, antialias: true, alpha: true, preserveDrawingBuffer: true }), scene = new T.Scene(), cam = new T.PerspectiveCamera(32, 1, 1, 4000);
  cam.up.set(0, 0, 1);
  const ctl = new OrbitControls(cam, canvas); ctl.enablePan = false; ctl.enableZoom = true; ctl.minPolarAngle = 0.05; ctl.maxPolarAngle = Math.PI - 0.05;
  canvas.addEventListener('wheel', e => { if (!e.ctrlKey && document.activeElement !== canvas) e.stopImmediatePropagation(); }, { capture: true }); // 沒點進來之前，滾輪還是捲頁面
  scene.add(new T.HemisphereLight(0xffffff, 0x8a8fa8, 2.1)); const sun = new T.DirectionalLight(0xffffff, 2.2); sun.position.set(-60, -90, 160); scene.add(sun);
  const g = new T.Group(); scene.add(g);
  let lid, board, open = 1, zspan = 20, size = 0, first = true, mid = [0, 0], half = [30, 30];
  const draw = () => R.render(scene, cam);
  const flat = (m, c, alpha = 1) => { const geo = new T.BufferGeometry(); geo.setAttribute('position', new T.BufferAttribute(m.pos, 3)); geo.setIndex(new T.BufferAttribute(m.idx, 1)); const ng = geo.toNonIndexed(); ng.computeVertexNormals(); const o = new T.Mesh(ng, new T.MeshStandardMaterial({ color: c, roughness: 0.75, transparent: alpha < 1, opacity: alpha })); o.add(new T.LineSegments(new T.EdgesGeometry(geo, 32), new T.LineBasicMaterial({ color: colors.line, transparent: true, opacity: 0.55 }))); return o; };
  const fit = () => { const b = canvas.parentElement.clientWidth, h = canvas.clientHeight; if (!b || !h) return; R.setPixelRatio(Math.min(2, devicePixelRatio)); R.setSize(b, h, false); cam.aspect = b / h; cam.updateProjectionMatrix(); draw(); };
  const lift = v => v * (zspan * 1.5 + 8), place = () => { if (lid) lid.position.z = lift(open); if (board) board.position.z = lift(open) * 0.3; draw(); };
  const home = () => { // 把「掀開的樣子」整個放進畫面：用八個角算出剛好的距離
    const top = lift(1) + zspan, c = new T.Vector3(mid[0], mid[1], top / 2), dir = new T.Vector3(-0.42, -0.66, 0.5).normalize(), up = new T.Vector3(0, 0, 1), rt = new T.Vector3().crossVectors(up, dir).normalize(), u2 = new T.Vector3().crossVectors(dir, rt), ty = Math.tan(cam.fov * Math.PI / 360), tx = ty * cam.aspect; let d = 0;
    for (const x of [-1, 1]) for (const y of [-1, 1]) for (const z of [-1, 1]) { const v = new T.Vector3(x * half[0], y * half[1], z * top / 2), f = v.dot(dir); d = Math.max(d, f + Math.abs(v.dot(rt)) / tx, f + Math.abs(v.dot(u2)) / ty); }
    cam.position.copy(c).addScaledVector(dir, d * 1.06); ctl.target.copy(c); ctl.update(); draw(); };
  ctl.addEventListener('change', draw); new ResizeObserver(fit).observe(canvas.parentElement);
  return {
    set(mesh, pl, plan) {
      g.traverse(o => { o.geometry?.dispose(); o.material?.dispose(); }); g.clear();
      g.add(flat(mesh.base, colors.shell)); lid = flat(mesh.lid, colors.shell); g.add(lid);
      board = new T.Group(); const { zb, zt } = plan.z, sh = new T.Shape(pl.outline.map(p => new T.Vector2(...p)));
      for (const h of pl.holes) { const c = new T.Path(); c.absarc(h.at[0], h.at[1], h.d / 2, 0, Math.PI * 2, true); sh.holes.push(c); }
      const pcb = new T.Mesh(new T.ExtrudeGeometry(sh, { depth: pl.t, bevelEnabled: false }), new T.MeshStandardMaterial({ color: colors.pcb, roughness: 0.5 })); pcb.position.z = zb; board.add(pcb);
      const conn = new Set(pl.openings.filter(o => o.on).map(o => o.id));
      for (const p of pl.parts) { const x = p.body.map(q => q[0]), y = p.body.map(q => q[1]), w = Math.max(.4, Math.max(...x) - Math.min(...x)), d = Math.max(.4, Math.max(...y) - Math.min(...y)), m = new T.Mesh(new T.BoxGeometry(w, d, p.h), new T.MeshStandardMaterial({ color: conn.has(p.id) ? colors.conn : colors.part, roughness: 0.6 })); m.position.set((Math.max(...x) + Math.min(...x)) / 2, (Math.max(...y) + Math.min(...y)) / 2, p.back ? zb - p.h / 2 : zt + p.h / 2); board.add(m); }
      g.add(board); zspan = plan.z.zT; const lo = [1e9, 1e9], hi = [-1e9, -1e9]; for (let i = 0; i < mesh.base.pos.length; i++) if (i % 3 < 2) { const v = mesh.base.pos[i]; lo[i % 3] = Math.min(lo[i % 3], v); hi[i % 3] = Math.max(hi[i % 3], v); } mid = [0, 1].map(i => (lo[i] + hi[i]) / 2); half = [0, 1].map(i => (hi[i] - lo[i]) / 2); const ns = Math.hypot(...half, zspan), moved = Math.abs(ns - size) > size * 0.12; size = ns; fit(); if (first || moved) home(); first = false; place();
    },
    open(v) { open = v; place(); }, home, draw, state: () => ({ open, lidZ: lid?.position.z ?? 0, tris: R.info.render.triangles }),
  };
}
