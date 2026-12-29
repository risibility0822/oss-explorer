// 同一份考卷，三種畫法：Mermaid 12.1.0（真 Chromium）、Pele 1.13.0（真 Chromium）、weavon 0.3.3 內建畫圖（WASM）
// 量：畫不畫得出來、放進 A4 直式（602 px 寬、直向最高 860 px）後文字剩幾 pt、要多久
const {chromium}=require('playwright');const fs=require('fs');const B=process.env.BUILD;const W=602,H=860;
(async()=>{
 const corpus=JSON.parse(fs.readFileSync(process.argv[2]));
 const br=await chromium.launch();const pg=await br.newPage({viewport:{width:1200,height:900}});
 await pg.setContent('<body style="margin:0;font:16px sans-serif"><div id="h"></div></body>');
 await pg.addScriptTag({path:`${B}/node_modules/mermaid/dist/mermaid.min.js`});await pg.addScriptTag({path:`${B}/node_modules/pele/dist/pele.global.js`});
 const f=require(B+'/node_modules/esbuild').buildSync({entryPoints:[__dirname+'/fit.js'],bundle:true,write:false,format:'iife',globalName:'FIT'});await pg.addScriptTag({content:f.outputFiles[0].text});
 const rows=await pg.evaluate(async({corpus,W,H})=>{
  mermaid.initialize({startOnLoad:false,suppressErrorRendering:true,securityLevel:'strict'});
  const h=document.getElementById('h');
  const measure=(svg,w,ht)=>{h.innerHTML=svg;const s=h.querySelector('svg');const k=Math.min(1,W/w,H/ht);s.removeAttribute('style');const st=svg.match(/<svg[^>]*?style="([^"]*)"/);if(st)s.setAttribute('style',st[1]);s.style.maxWidth='none';s.style.width=w*k+'px';s.style.height=ht*k+'px';
   const a=[];for(const e of s.querySelectorAll('text,foreignObject')){if(!e.textContent.trim())continue;const el=e.tagName==='text'?(e.querySelector('tspan')||e):(e.querySelector('p,span,div')||e);const c=(e.getScreenCTM()||{a:0,b:0});a.push(parseFloat(getComputedStyle(el).fontSize)*Math.hypot(c.a,c.b)*.75)}
   a.sort((x,y)=>x-y);h.innerHTML='';return{w:Math.round(w),h:Math.round(ht),k:+k.toFixed(3),pt:a.length?+a[a.length>>1].toFixed(2):null,min:a.length?+a[0].toFixed(2):null}};
  const out=[];let i=0;
  for(const c of corpus){const r={file:c.file};i++;
   try{const t=performance.now();const {svg}=await mermaid.render('m'+i,c.src);r.mMs=performance.now()-t;const d=new DOMParser().parseFromString(svg,'image/svg+xml').documentElement;const vb=(d.getAttribute('viewBox')||'').split(/[\s,]+/).map(Number);r.m=measure(svg,vb[2],vb[3])}catch(e){r.mErr=String(e.message||e).slice(0,160)}
   for(const [k,o] of [['p',{maxWidth:W}],['pn',{}]])try{const t=performance.now();const q=pele.render(c.src,{idPrefix:'p'+i,...o});if(k==='p'){r.pMs=performance.now()-t;r.type=q.type}r[k]=measure(q.svg,q.width,q.height)}catch(e){r[k+'Err']=String(e.message||e).slice(0,160)}
   try{const q=FIT.fit(pele.render,c.src,{w:W,h:800},{w:930,h:502});r.f={pt:+q.pt.toFixed(2),land:q.land,name:q.name}}catch(e){r.fErr=String(e.message).slice(0,160)}
   out.push(r)}
  // 時間：再跑兩輪取中位數
  for(let n=0;n<2;n++){let j=0;for(const c of corpus){const r=out[j++];(r.mt??=[]);(r.pt??=[]);if(!r.mErr){const t=performance.now();await mermaid.render('q'+n+'_'+j,c.src);r.mt.push(performance.now()-t)}if(!r.pErr){const t=performance.now();pele.render(c.src,{maxWidth:W});r.pt.push(performance.now()-t)}}}
  const med=a=>a.sort((x,y)=>x-y)[a.length>>1];
  for(const r of out){if(!r.mErr)r.mMs=+med([r.mMs,...r.mt]).toFixed(2);if(!r.pErr)r.pMs=+med([r.pMs,...r.pt]).toFixed(3);delete r.mt;delete r.pt}
  return out},{corpus,W,H});
 await br.close();
 const {createWeavon}=await import(`file://${B}/node_modules/weavon/index.mjs`);const w=await createWeavon(fs.readFileSync(`${B}/node_modules/weavon/weavon_wasm.wasm`));
 corpus.forEach((c,i)=>{const go=(from)=>{try{const o=w.convert({input:'```mermaid\n'+c.src+'\n```\n',from,to:'html'});return /<svg|data:image\/svg/.test(o)}catch(e){return false}};rows[i].w=go('markdown+x_diagrams')});
 fs.writeFileSync(process.argv[3],JSON.stringify(rows));
 const ok=rows.filter(r=>!r.mErr);const med=a=>{a=a.filter(x=>x!=null).sort((x,y)=>x-y);return a[a.length>>1]};
 const both=ok.filter(r=>!r.pErr&&r.m.pt&&r.p.pt);
 const S={all:rows.length,mermaid:ok.length,pele:ok.filter(r=>!r.pErr).length,weavon:ok.filter(r=>r.w).length,types:new Set(ok.map(r=>r.type)).size,both:both.length,mMs:med(both.map(r=>r.mMs)),pMs:med(both.map(r=>r.pMs)),small7:{m:both.filter(r=>r.m.pt<7).length,p:both.filter(r=>r.p.pt<7).length,pn:both.filter(r=>r.pn.pt<7).length},small8:{m:both.filter(r=>r.m.pt<8).length,p:both.filter(r=>r.p.pt<8).length,pn:both.filter(r=>r.pn.pt<8).length},min6:{m:both.filter(r=>r.m.min<6).length,p:both.filter(r=>r.p.min<6).length},over:{m:both.filter(r=>r.m.w>W).length,pn:both.filter(r=>r.pn.w>W).length,p:both.filter(r=>r.p.w>W).length},fit7:both.filter(r=>r.f.pt<7).length,land:both.filter(r=>r.f.land).length,smallM:{n:both.filter(r=>r.m.pt<7).length,mMed:med(both.filter(r=>r.m.pt<7).map(r=>r.m.pt)),fMed:med(both.filter(r=>r.m.pt<7).map(r=>r.f.pt))}};fs.writeFileSync(process.argv[3].replace('bench','bench-summary'),JSON.stringify(S,null,1));console.log(S);
 console.log(ok.filter(r=>r.pErr).map(r=>r.file+': '+r.pErr).slice(0,12));console.log(rows.filter(r=>r.mErr).map(r=>r.file+': '+r.mErr).slice(0,8));
 const by={};for(const r of ok){const b=by[r.type||r.file]??={n:0,p:0,w:0};b.n++;b.p+=!r.pErr;b.w+=!!r.w}console.log(JSON.stringify(by));
})();
