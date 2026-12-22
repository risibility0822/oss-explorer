// 五個名字、五種格式：瀏覽器用的 WASM 輸出寫到 out/parity/，再由 parity.sh 跟官方 CLI 比
import { readFileSync, writeFileSync, mkdirSync } from "node:fs";
import init, { Studio, add_font, font_families } from "../app/engine/zigzag_editor.js";
await init({ module_or_path: readFileSync("../app/engine/zigzag_editor_bg.wasm") });
add_font(readFileSync("../app/fonts/jf-openhuninn-2.1.ttf"));
const F = JSON.parse(font_families())[0]; mkdirSync("out/parity", { recursive: true });
for (const [i, n] of ["林小美", "陳冠宇", "Emma", "鄭雅婷", "歐陽菲菲"].entries()) {
  // 名稱設成跟 CLI 一樣（CLI 用輸入檔名當設計名稱），比對才公平
  const s = new Studio(); s.set_settings(JSON.stringify({ name: String(i), hoop: [180, 130] })); s.add_text(n, F, 14, "satin", "#1b3a6b", 0, 0); s.plan();
  writeFileSync(`out/parity/${i}.svg`, s.to_svg()); writeFileSync(`out/parity/${i}.points`, String(s.stitch_points().length / 2));
  for (const e of ["pes", "dst", "jef", "exp", "vp3"]) writeFileSync(`out/parity/${i}.wasm.${e}`, s.export(e));
}
