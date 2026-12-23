import fs from 'fs';import {PNG} from 'pngjs';import * as S from './src/sticker.js';import {effects} from 'pixelfx/fx/index';
const [,,img,out,filter='actor',bgs='']=process.argv;
const p=PNG.sync.read(fs.readFileSync(img));const actor=S.makeActor({w:p.width,h:p.height,data:p.data});
const list=(Array.isArray(effects)?effects:Object.entries(effects).map(([id,mod])=>({id,mod})));
const ids=list.filter(e=>filter==='actor'?(e.mod??e).meta.actor&&!e.id.startsWith('moves'):filter.split(',').some(q=>e.id===q||e.id.startsWith(q+'/')));
const N=10,C=66;const W=N*C,H=ids.length*C;const o=new PNG({width:W*2,height:H*2});
ids.forEach((e,r)=>{const f=S.renderFrames(e.mod??e,actor,{fps:20,hold:0});for(let c=0;c<N;c++){const h=S.hardAlpha(f.frames[Math.floor(c*f.frames.length/N)],64);for(let y=0;y<C*2;y++)for(let x=0;x<C*2;x++){const sx=x>>1,sy=y>>1,d=((r*C*2+y)*W*2+c*C*2+x)*4;let q=c%2?[245,245,245]:[49,51,56];if(sx<64&&sy<64&&h[(sy*64+sx)*4+3])q=[...h.slice((sy*64+sx)*4,(sy*64+sx)*4+3)];o.data.set([...q,255],d)}}});
fs.writeFileSync(out,PNG.sync.write(o));ids.forEach((e,i)=>console.log(i,e.id));
