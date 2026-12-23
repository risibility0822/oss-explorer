// 每個有角色的特效 × 一張圖：照原樣輸出多大？自動調整後多大？用法：node bench.mjs <圖> <輸出.json>
import fs from 'fs';import {PNG} from 'pngjs';import * as S from './src/sticker.js';import {effects} from 'pixelfx/fx/index';
const [,,img,out]=process.argv;const p=PNG.sync.read(fs.readFileSync(img));const a=S.makeActor({w:p.width,h:p.height,data:p.data});
const rows=[];
for(const [id,mod] of Object.entries(effects)){ if(!mod.meta.actor||id.startsWith('moves/'))continue;
 const r=S.renderFrames(mod,a,{fps:mod.meta.fps,hold:0});const raw=S.encode(r,{colors:256});
 const row={id,loop:!!mod.meta.loop,seconds:mod.meta.duration,rawFrames:raw.frames,rawBytes:raw.bytes.length};
 for(const k of ['slack','discord']){const t0=performance.now();const g=S.fit(mod,a,S.LIMITS[k]);row[k]={ok:g.ok,bytes:g.bytes?.length,frames:g.frames,fps:g.fps,colors:g.maxColors,ms:Math.round(performance.now()-t0)}}
 rows.push(row)}
fs.writeFileSync(out,JSON.stringify(rows,null,1));
const c=f=>rows.filter(f).length,med=x=>x.sort((a,b)=>a-b)[x.length>>1];
console.log(img,'n',rows.length,'raw>128k',c(r=>r.rawBytes>128000),'raw>50f',c(r=>r.rawFrames>50),'either',c(r=>r.rawBytes>128000||r.rawFrames>50),'raw>256k',c(r=>r.rawBytes>256000),'slack ok',c(r=>r.slack.ok),'discord ok',c(r=>r.discord.ok),'median raw',med(rows.map(r=>r.rawBytes)),'max',Math.max(...rows.map(r=>r.rawBytes)),'median slack',med(rows.map(r=>r.slack.bytes)),'fps',JSON.stringify(rows.reduce((o,r)=>(o[r.slack.fps+'/'+r.slack.colors]=(o[r.slack.fps+'/'+r.slack.colors]||0)+1,o),{})),'ms',med(rows.map(r=>r.slack.ms)),Math.max(...rows.map(r=>r.slack.ms)));
