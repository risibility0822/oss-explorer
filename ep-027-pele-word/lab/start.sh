mkdir mermaid-word && cd mermaid-word && npm init -y >/dev/null && npm install pele@1.13.0 weavon@0.3.3
cat > draw.mjs <<'EOF'
import { writeFileSync } from 'node:fs';
import { render } from 'pele';
import { loadWeavon } from 'weavon';
const weavon = await loadWeavon();
const pic = render('flowchart LR\n  A[寫稿] --> B[交件]', { maxWidth: 602 });
writeFileSync('flow.svg', pic.svg);                      // 圖：用瀏覽器打開
writeFileSync('note.docx', weavon.convertBytes({ input: '# 你好\n\n**粗體**', to: 'docx' }));  // 文字：用 Word 打開
console.log(pic.type, pic.width, 'x', pic.height);
EOF
node draw.mjs && ls flow.svg note.docx
