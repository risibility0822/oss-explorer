// 其他實測：缺字會怎樣、布料差多少
import { readFileSync, writeFileSync } from "node:fs";
import init, { Studio, add_font, font_families, fabrics } from "../app/engine/zigzag_editor.js";
await init({ module_or_path: readFileSync("../app/engine/zigzag_editor_bg.wasm") });
add_font(readFileSync("../app/fonts/jf-openhuninn-2.1.ttf")); const F = JSON.parse(font_families())[0], out = { missing: [], fabric: [], list: [] };
const run = (t, size, o = {}) => { const s = new Studio(); s.set_settings(JSON.stringify({ hoop: [180, 130], ...o })); s.add_text(t, F, size, "satin", "#feba35", 0, 0); const p = JSON.parse(s.plan()); s.free(); return { text: t, size, stitches: p.stitches, thread_m: +p.thread_m.toFixed(3), trims: p.trims, bounds: p.bounds.map((x) => +x.toFixed(2)), issues: p.issues.map((x) => x.brief) }; };
for (const t of ["𠮷", "한", "😀"]) out.missing.push(run(t, 20));
for (const f of JSON.parse(fabrics())) out.fabric.push({ fabric: f.name, ...run("鄭雅婷", 14, { fabric: f.id }) });
for (const size of [10, 13, 14]) for (const t of ["林小美", "陳冠宇", "鄭雅婷", "Emma", "詹子晴", "王大明", "Leo", "歐陽菲菲"]) out.list.push(run(t, size));
writeFileSync("out/cases.json", JSON.stringify(out, null, 1)); for (const k in out) for (const x of out[k]) console.log(k, x.fabric || "", x.text, x.size, x.stitches, x.thread_m, x.issues.join("|"));
