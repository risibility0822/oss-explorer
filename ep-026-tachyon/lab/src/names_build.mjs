// node names_build.mjs <dump.jsonl> <extra.tsv> <names.bin>
import fs from 'fs'; import readline from 'readline'; import { mark, norm } from './names.mjs';
const [dump, extra, out] = process.argv.slice(2), S = new Set();
for (const l of fs.readFileSync(extra, 'utf8').split('\n')) { const p = l.split('\t'); if (p[3] && norm(p[3])) S.add(mark(p[3], +p[1])); }
for await (const l of readline.createInterface({ input: fs.createReadStream(dump) })) { const o = JSON.parse(l); if (o.type === 'Place') for (const v of Object.values(o.content.name)) for (const n of v.split(';')) if (norm(n)) S.add(mark(n, o.content.object_id)); }
fs.writeFileSync(out, Buffer.from(Uint32Array.from(S).sort().buffer)); console.log(S.size, '個名字');
