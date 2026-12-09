// 用真的 Chromium 開機 unkernel，量開機時間，再跑 workloads.sh（每次開機跑一輪）。
// 用法：python3 serve_range.py 8766 <repo 根目錄> & ; node bench.js [輪數]
const {chromium}=require('playwright'); const fs=require('fs');
const ROUNDS=+(process.argv[2]||5);
const W=fs.readFileSync(__dirname+'/workloads.sh','utf8').split('\n').filter(l=>l&&!l.startsWith('#'));
(async()=>{
 const b=await chromium.launch(); const out={chromium:b.version(),date:new Date().toISOString(),runs:[]};
 for(let r=0;r<ROUNDS;r++){
  const ctx=await b.newContext(); const p=await ctx.newPage();
  const tNav=Date.now();
  await p.goto('http://127.0.0.1:8766/ep-013-unkernel/lab/bench.html');
  await p.waitForFunction(()=>window.tPrompt,null,{timeout:60000});
  const boot=await p.evaluate(()=>({tPrompt:window.tPrompt,stages:window.stages,init:(window.buf.match(/\[\s*([\d.]+)\] Run \/init/)||[])[1]}));
  boot.navToPromptMs=Date.now()-tNav;
  const res={};
  for(const line of W){
   const n=await p.evaluate(c=>{const n=window.buf.length;window.vm.write(c+'\n');return n},line);
   if(!line.startsWith('t ')) { await p.waitForTimeout(300); continue; }
   const h0=Date.now();
   await p.waitForFunction(n=>/__R \w+ [\d.]+ [\d.]+ \d+/.test(window.buf.slice(n).replace(/t \w+ '[^']*'/,'')),n,{timeout:300000});
   const hostMs=Date.now()-h0;
   const m=(await p.evaluate(n=>window.buf.slice(n),n)).match(/__R (\w+) ([\d.]+) ([\d.]+)/g).pop().split(' ');
   res[m[1]]={guestS:+(m[3]-m[2]).toFixed(2),hostMs};
  }
  out.runs.push({boot,res}); console.log(JSON.stringify({boot,res}));
  await ctx.close();
 }
 fs.writeFileSync(__dirname+'/bench_unkernel.json',JSON.stringify(out,null,1)); await b.close();
})();
