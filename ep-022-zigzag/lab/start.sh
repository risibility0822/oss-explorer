npm init -y && npm install zigzag-embroidery@0.1.27
curl -LO https://raw.githubusercontent.com/justfont/open-huninn-font/master/font/jf-openhuninn-2.1.ttf
cat > name.mjs <<'EOF'
import { readFileSync, writeFileSync } from "node:fs";
import init, { Studio, add_font, font_families } from "zigzag-embroidery/editor";
const wasm = "node_modules/zigzag-embroidery/editor/zigzag_editor_bg.wasm";
await init({ module_or_path: readFileSync(wasm) });
add_font(readFileSync("jf-openhuninn-2.1.ttf"));
const s = new Studio();
s.add_text("林小美", JSON.parse(font_families())[0], 14, "satin", "#feba35", 0, 0);
console.log(JSON.parse(s.plan()).issues);   // 空的就是沒有警告
writeFileSync("name.pes", s.export("pes"));
EOF
node name.mjs
