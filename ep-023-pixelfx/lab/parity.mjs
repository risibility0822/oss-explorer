// 同一個官方角色：我的 64×64 畫法 vs pixelfx 自己的 tools/lib/fxlib.mjs，逐格逐像素比（扣掉邊緣 6 格的光暈漸弱）
import {renderFrames as official} from '../src/pixelfx/tools/lib/fxlib.mjs';import {stockActor} from 'pixelfx';import {effects} from 'pixelfx/fx/index';import * as S from './src/sticker.js';import fs from 'fs';
let fx=0,frames=0,px=0,bad=0,badFx=[];const skip=[];
for(const [id,mod] of Object.entries(effects)){const m=mod.meta;if(!m.actor||id.startsWith('moves/'))continue;
 const fps=m.fps??30;if(Math.abs(m.duration*fps-Math.round(m.duration*fps))>1e-6){skip.push(id);continue}
 const mar=80,o=official({id,mod,meta:{...m,origin:[32,60]}},{bg:'none',margin:mar});const mine=S.renderFrames(mod,{...stockActor(m.actor)},{fps,hold:0});
 const ox=mar,oy=mar; // 兩邊原點都放 (32,60)：網點是照畫面座標排的，位置不同就會差幾點
 let b=0;
 mine.frames.forEach((f,i)=>{frames++;const g=o.frames[i].color;for(let y=6;y<58;y++)for(let x=6;x<58;x++){px++;const p=(y*64+x)*4,q=((y+oy)*o.w+x+ox)*4;if(f[p]!==g[q]||f[p+1]!==g[q+1]||f[p+2]!==g[q+2]||f[p+3]!==g[q+3])b++}});
 fx++;bad+=b;if(b)badFx.push([id,b])}
const r={effects:fx,frames,pixels:px,different:bad,badFx,skipped:skip};console.log(JSON.stringify(r));fs.writeFileSync(process.argv[2]||'out/parity-official.json',JSON.stringify(r,null,1));
