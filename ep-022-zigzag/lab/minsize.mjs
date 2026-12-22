// 每個字：從字級 4 起每 0.5 級試一次，找「連續 3 個尺寸都沒有警告」的最小字級，記筆畫外框的真正高度
import {readFileSync,writeFileSync} from 'node:fs'
import init,{Studio,add_font,font_families} from '../app/engine/zigzag_editor.js'
await init({module_or_path:readFileSync('../app/engine/zigzag_editor_bg.wasm')})
add_font(readFileSync('../app/fonts/jf-openhuninn-2.1.ttf')); const F=JSON.parse(font_families())[0]
const S=[...'陳林黃張李王吳劉蔡楊許鄭謝郭洪曾邱廖賴周徐蘇葉莊呂江何蕭羅高潘簡朱鍾彭游詹胡施沈余盧梁趙顏柯翁魏孫戴'],L=[...'ABCDEFGHIJKLMNOPQRSTUVWXYZ'],X=[...'龍鬱小一']
const all=[...S.map(c=>[c,'surname']),...L.map(c=>[c,'latin']),...X.map(c=>[c,'extra'])]
const [me,n]=process.argv.slice(2).map(Number); const out=[]
for(const [i,[c,g]] of all.entries()){ if(i%n!==me)continue
 let ok=[],hit=null; const log=[]
 for(let sz=4;sz<=32;sz+=0.5){ const s=new Studio(); s.add_text(c,F,sz,'satin','#1b3a6b',0,0); const p=JSON.parse(s.plan())
  const o=JSON.parse(s.shapes())[0].bounds; const h=o[3]-o[1]; const w=p.issues.filter(x=>x.level!=='note'&&x.level!=='info')
  log.push([sz,+h.toFixed(2),w.map(x=>x.brief)]); s.free()
  if(!w.length){ok.push([sz,h,p.stitches]); if(ok.length===3){hit=ok[0];break}} else ok=[] }
 let strokes=null; try{strokes=JSON.parse(readFileSync(`node_modules/hanzi-writer-data/${c}.json`)).strokes.length}catch{}
 out.push({char:c,group:g,strokes,size:hit&&hit[0],height_mm:hit&&+hit[1].toFixed(1),stitches:hit&&hit[2],log})}
writeFileSync(`out/minsize_${me}.json`,JSON.stringify(out))
