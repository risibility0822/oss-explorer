// 在背景執行 ZigZag 的刺繡引擎（zigzag-embroidery 0.1.27，未修改）。
import init, { Studio, add_font, font_families } from "./engine/zigzag_editor.js";

const families = () => JSON.parse(font_families());
const load = async (url) => {
  const r = await fetch(new URL(url, import.meta.url));
  if (!r.ok) throw new Error(`${url} 下載失敗（${r.status}）`);
  return new Uint8Array(await r.arrayBuffer());
};
function addFont(bytes) {
  const before = new Set(families());
  add_font(bytes);
  return families().find((f) => !before.has(f)) || null;
}

function studio(o) {
  const s = new Studio();
  s.set_settings(JSON.stringify({ hoop: o.hoop, fabric: o.fabric, name: o.label || "NAME" }));
  // 緞面繡（satin）：線左右來回蓋滿筆畫，名字最常用的繡法
  s.add_text(o.text, o.font, o.size, "satin", o.color, 0, 0);
  return s;
}
const plan = (s) => JSON.parse(s.plan());
const thin = (p) => p.issues.some((x) => x.shape !== null && (x.level === "warning" || x.level === "error"));

const api = {
  async init() {
    await init();
    const [zh, en] = await Promise.all([load("fonts/jf-openhuninn-2.1.ttf"), load("fonts/dancing-script.ttf")]);
    const z = addFont(zh), e = addFont(en);
    return { fonts: [z, e], bytes: [zh, en] };
  },
  font({ bytes }) {
    const name = addFont(new Uint8Array(bytes));
    if (!name) throw new Error("讀不懂這個字型檔，或已經加過了。請用 TTF 或 OTF。");
    return { name };
  },
  plan(o) {
    const s = studio(o);
    try {
      const p = plan(s);
      return { stitches: p.stitches, trims: p.trims, thread: p.thread_m, bounds: p.bounds, issues: p.issues, pts: s.stitch_points(), runs: s.stitch_runs() };
    } finally { s.free(); }
  },
  // 從目前字高往上找：這個名字最小要多大才沒有警告
  smallest(o) {
    for (let size = o.size; size <= o.max; size += 0.5) {
      const s = studio({ ...o, size });
      try { if (!thin(plan(s))) return { size }; } finally { s.free(); }
    }
    return { size: null };
  },
  file(o) {
    const s = studio(o);
    try { s.plan(); return { bytes: s.export(o.ext) }; } finally { s.free(); }
  },
};

self.onmessage = async ({ data: { id, op, arg } }) => {
  try { self.postMessage({ id, ok: await api[op](arg || {}) }); }
  catch (e) { self.postMessage({ id, err: String(e?.message || e) }); }
};
