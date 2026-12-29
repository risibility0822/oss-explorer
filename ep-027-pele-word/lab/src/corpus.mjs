// 從 Mermaid 12.1.0 官方文件（docs/syntax/*.md）抽出全部 mermaid-example 範例當考卷
import {readdirSync,readFileSync,writeFileSync} from 'fs';
const dir=process.argv[2],out=[];
for(const f of readdirSync(dir).filter(f=>f.endsWith('.md')).sort()){
  const t=readFileSync(`${dir}/${f}`,'utf8');
  for(const m of t.matchAll(/^([ \t]*)```mermaid-example[^\n]*\n([\s\S]*?)^\1```/gm)){
    const pad=m[1]; out.push({file:f,src:m[2].split('\n').map(l=>l.startsWith(pad)?l.slice(pad.length):l).join('\n').replace(/\n+$/,'')});
  }
}
writeFileSync(process.argv[3],JSON.stringify(out));console.log(out.length);
