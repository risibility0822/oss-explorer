// 對照實驗：不經過瀏覽器，直接把 Pele 的 SVG 交給 weavon 放進 Word（node src/svgtest.mjs <輸出.docx>）
import {readFileSync,writeFileSync} from 'fs';
const B=process.env.BUILD+'/node_modules/';const {render}=await import(B+'pele/dist/pele.js');const {createWeavon}=await import(B+'weavon/index.mjs');
const src=(await import('./samples.js')).default.sop.match(/```mermaid\n([\s\S]*?)```/)[1];
const w=await createWeavon(readFileSync(B+'weavon/weavon_wasm.wasm'));
writeFileSync(process.argv[2],w.convertBytes({input:'# 申請流程\n\n![流程圖](a.svg)\n',from:'gfm',to:'docx',files:{'a.svg':render(src,{maxWidth:602}).svg}}));
