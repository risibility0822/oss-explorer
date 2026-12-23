// 圖 1：貓怎麼一格一格化成灰。圖 3：同一格光暈，原本的半透明 vs GIF 只能有或沒有。輸出放大 6 倍的 PNG
import fs from 'fs';import {PNG} from 'pngjs';import * as S from './src/sticker.js';import {SET} from './src/set.js';
const p=PNG.sync.read(fs.readFileSync('img/catc42.png'));const a=S.makeActor({w:p.width,h:p.height,data:p.data});const m=k=>SET.find(s=>s.key===k).mod;
const out=(rgba,name,k=6)=>{const o=new PNG({width:64*k,height:64*k});for(let y=0;y<64*k;y++)for(let x=0;x<64*k;x++){const s=((y/k|0)*64+(x/k|0))*4;o.data.set(rgba.slice(s,s+4),(y*64*k+x)*4)}fs.writeFileSync(`out/fig-${name}.png`,PNG.sync.write(o))};
const r=S.renderFrames(m('disintegrate'),a,{fps:20,hold:0.1});
console.log(r.frames.length);[0,10,16,24,32].forEach((i,j)=>out(S.hardAlpha(r.frames[i],64),'ash'+j));
const h=S.renderFrames(m('resurrection'),a,{fps:20,hold:0});const i=+process.argv[2]||40;out(h.frames[i],'soft');out(S.hardAlpha(h.frames[i],64),'hard');
