import { render, PeleError } from 'pele';
import { createWeavon } from 'weavon/core';
import JSZip from 'jszip';
import { fit, raster, TINY } from './fit.js';
import { mend } from './mend.js';
import samples from './samples.js';
const $ = s => document.querySelector(s), esc = s => String(s).replace(/[&<>"']/g, c => `&#${c.charCodeAt(0)};`);
const here = document.currentScript.src, FROM = 'gfm+tex_math_dollars+yaml_metadata_block';
const NAME = { flowchart: '流程圖', sequence: '循序圖', class: '類別圖', state: '狀態圖', er: '資料表關聯圖', pie: '圓餅圖', gantt: '甘特圖', gitGraph: '版本分支圖', mindmap: '心智圖', timeline: '時間軸', journey: '使用者旅程圖', xychart: '數據圖', quadrantChart: '四象限圖', requirement: '需求圖', c4: '系統架構圖', sankey: '桑基圖', block: '區塊圖', packet: '封包圖', kanban: '看板', architecture: '架構圖', radar: '雷達圖', treemap: '矩形樹圖', treeView: '樹狀圖', venn: '文氏圖', ishikawa: '魚骨圖', swimlane: '泳道圖', usecase: '使用案例圖' };
const INK = { pele: '', gray: '--pele-accent:#6b6b6b;--pele-critical:#2b2b2b;--pele-series-1:#444;--pele-series-2:#8c8c8c;--pele-series-3:#b5b5b5;--pele-series-4:#666;--pele-series-5:#a3a3a3;--pele-series-6:#cfcfcf;--pele-series-7:#777;--pele-series-8:#999;', blue: '--pele-surface:#e4edf7;--pele-surface-alt:#f1f6fb;--pele-border:#3a6ea5;--pele-line:#24476b;--pele-accent:#3a6ea5;', green: '--pele-surface:#e3f1e8;--pele-surface-alt:#f1f8f3;--pele-border:#3c8259;--pele-line:#22523a;--pele-accent:#3c8259;--pele-series-1:#3c8259;', orange: '--pele-surface:#fdebd9;--pele-surface-alt:#fef6ee;--pele-border:#c4671b;--pele-line:#6b3a12;--pele-accent:#c4671b;--pele-series-1:#c4671b;' };
const PAPER = { a4: { W: 11906, H: 16838, t: 1440, r: 1440, b: 1440, l: 1440 }, letter: { W: 12240, H: 15840, t: 1440, r: 1440, b: 1440, l: 1440 } };
const WD = window.WD = { D: [], busy: true, mode: {}, tpl: null, warn: [] }; let W, seq = 0, timer, name = '文件';
const say = (t, k = '') => { $('#wd-say').textContent = t; $('#wd-say').dataset.k = k };
const tw = v => v / 15;    // twip → CSS px

// ── 找出文件裡的 Mermaid 圖 ──
const HEAD = /^\s*(?:%%.*\n\s*)*(graph|flowchart|sequenceDiagram|classDiagram|stateDiagram|erDiagram|gantt|pie|gitGraph|mindmap|timeline|journey|quadrantChart|xychart|sankey|C4\w+)\b/;
const isDia = (cls, src) => cls.some(c => c.replace(/[{}]/g, '').replace(/^\./, '').toLowerCase() === 'mermaid') || (!cls.length && HEAD.test(src));
function fences(text) {      // 原文裡每張圖在第幾行，給「跳到那行」與「幫我修」用
  const L = text.split('\n'), out = []; let o = null;
  L.forEach((l, i) => { const m = l.match(/^([\s>]*(?:(?:[-*+]|\d+[.)])\s+)?)(`{3,}|~{3,})\s*(.*)$/); if (!o) { if (m) o = { a: i + 1, f: m[2], cls: m[3].trim().split(/\s+/).filter(Boolean), pad: m[1].replace(/[^\s>]/g, ' ') } } else if (m && m[2].startsWith(o.f) && !m[3].trim()) { const src = L.slice(o.a, i).map(x => x.startsWith(o.pad) ? x.slice(o.pad.length) : x.trimStart()).join('\n'); if (isDia(o.cls, src)) out.push({ ...o, z: i, src }); o = null } });
  return out;
}
const unwrap = t => { const m = t.trim().match(/^```(?:markdown|md)\s*\n([\s\S]*)\n```$/i); return m ? m[1] : t };

function pageBox() { const p = WD.tpl?.page || PAPER[$('#wd-paper').value]; return { p, page: { w: tw(p.W - p.l - p.r), h: tw(p.H - p.t - p.b) - 130 }, land: { w: tw(p.H - p.l - p.r), h: tw(p.W - p.t - p.b) - 100 } } }
const plain = x => Array.isArray(x) ? x.map(plain).join('') : !x ? '' : x.t === 'Str' ? x.c : x.t === 'Space' || x.t === 'SoftBreak' ? ' ' : x.t === 'Code' || x.t === 'Math' ? x.c[1] : Array.isArray(x.c) ? plain(x.c.filter(y => typeof y === 'object')) : '';

async function run() {
  const me = ++seq; WD.busy = true; clearTimeout(timer);
  const text = unwrap($('#wd-in').value.replace(/\r\n?/g, '\n')); take(false);
  if (!text.trim()) { WD.D = []; list(); paper([]); $('#wd-mendall').hidden = true; delete $('#demo').dataset.bad; say('先貼上文字稿，或按一個範例。', 'idle'); WD.busy = false; return }
  if (text.length > 1.5e6) { say('這份超過 150 萬字，瀏覽器會卡住。請先拆成幾份。', 'bad'); WD.busy = false; return }
  if (!W) { WD.busy = true; return }
  try {
    const doc = JSON.parse(W.convert({ input: text, from: FROM, to: 'json' })), F = fences(text), { page, land } = pageBox(), D = [], vars = INK[$('#wd-ink').value]; let head = '';
    name = plain(doc.meta.title?.c) || ''; WD.warn = [];
    const visit = (arr, top, deep = 0) => arr.forEach((b, i) => {
      if (b.t === 'Header') { const t = plain(b.c[2]); name ||= t; head = t.replace(/^[\d.、一二三四五六七八九十]+[.、\s]\s*/, '') || t }
      else if (b.t === 'CodeBlock' && isDia(b.c[0][1], b.c[1])) { const f = F[D.length], d = { i: D.length, arr, at: i, top, deep, src: b.c[1], block: b, head, f: f && f.src.trim() === b.c[1].trim() ? f : null }; D.push(d) }
      else for (const c of kids(b)) visit(c, false, deep + (b.t !== 'Div'));
    });
    visit(doc.blocks, true); name ||= '文件'; WD.left = 0;
    (function count(x) { if (Array.isArray(x)) x.forEach(count); else if (x && typeof x === 'object') { if (x.t === 'CodeBlock' && isDia(x.c[0][1], x.c[1])) WD.left++; count(x.c) } })(doc.blocks); WD.left -= D.length;   // 註腳、表格裡的圖沒處理，要說
    for (const d of D) {
      const mode = d.top ? WD.mode[d.i] || 'auto' : 'port';
      try { Object.assign(d, fit(render, d.src, { w: Math.max(200, page.w - 52 * d.deep), h: page.h }, land, mode, { idPrefix: 'd' + d.i })); d.label = `${NAME[d.type] || '圖'}${d.head ? '：' + d.head : ''}`; const px = Math.min(4200, Math.round(d.w * d.k * 3)); d.png = await raster(d.svg, d.w, d.h, px, vars) }
      catch (e) { d.err = e; d.label = '畫不出來' }
      if (me !== seq) return;
    }
    WD.D.forEach(d => d.url && URL.revokeObjectURL(d.url)); D.forEach(d => { if (d.png) d.url = URL.createObjectURL(d.png) });
    WD.D = D; WD.doc = doc; list(); paper(cut(doc, D)); report();
  } catch (e) { console.warn(e); say('這份文件轉不過去：' + String(e.message || e).slice(0, 120), 'bad') }
  WD.busy = false;
}
function kids(b) { const c = b.c; return b.t === 'BlockQuote' ? [c] : b.t === 'BulletList' ? c : b.t === 'OrderedList' || b.t === 'Div' ? (b.t === 'Div' ? [c[1]] : c[1]) : b.t === 'DefinitionList' ? c.flatMap(x => x[1]) : [] }

function report() {
  const D = WD.D, bad = D.filter(d => d.err), ok = D.filter(d => !d.err), tiny = ok.filter(d => d.pt < TINY), low = ok.length ? Math.min(...ok.map(d => d.pt)) : 0;
  const s = !D.length ? (WD.left ? '轉好了。' : '轉好了。這份文件沒有 Mermaid 圖，只有文字和表格。') : bad.length ? `${bad.length} 張圖的語法有錯，${ok.length ? `${ok.length} 張畫好了` : '看下面怎麼修'}。` : tiny.length ? `圖都畫好了，但有 ${tiny.length} 張的字太小（${low.toFixed(1)}\u00a0pt），印出來會難讀。` : `${D.length} 張圖都畫好了，最小的字 ${low.toFixed(1)}\u00a0pt，印出來${low >= 8.95 ? '看得清楚' : '偏小，但還能讀'}。`;
  const can = bad.filter(d => d.f && mend(render, d.src)).length, mb = $('#wd-mendall'); mb.hidden = !can; mb.textContent = can > 1 ? `幫我修這 ${can} 張` : '幫我修這張'; if (bad.length) $('#demo').dataset.bad = 1; else delete $('#demo').dataset.bad;
  say(s + (WD.left ? `另有 ${WD.left} 張在註腳或表格裡，會留下原始碼。` : ''), bad.length ? 'bad' : tiny.length ? 'look' : 'ok'); take(true);
}
const take = on => { $('#wd-docx').disabled = !on; $('#wd-zip').disabled = !on || !WD.D.some(d => d.png) };

// ── 圖的清單 ──
function list() {
  $('#wd-list').innerHTML = WD.D.map(d => d.err ? `<li data-i="${d.i}" data-k="bad"><p><b><i>✕</i>圖 ${d.i + 1}　畫不出來</b><span>${esc(why(d))}</span></p><div class="demo-row">${mend(render, d.src) && d.f ? '<button type="button" class="demo-btn go" data-do="mend">幫我修</button>' : ''}${d.f ? '<button type="button" class="demo-btn" data-do="jump">看那一行</button>' : ''}</div></li>`
    : `<li data-i="${d.i}" data-k="${d.pt < TINY ? 'look' : 'ok'}"><p><b><i>${d.pt < TINY ? '▲' : '●'}</i>圖 ${d.i + 1}　${esc(d.label)}</b><span>印出來 ${d.pt.toFixed(1)} pt，${d.name}${d.pt < TINY ? '。太小了，建議拆成兩張' : ''}</span></p><div class="demo-row">${d.top ? `<label class="wd-lay"><span>排法</span><select data-do="mode"><option value="auto">自動</option><option value="port">直式</option><option value="land">橫放一頁</option></select></label>` : ''}<button type="button" class="demo-btn" data-do="png">存 PNG</button><button type="button" class="demo-btn" data-do="copy">複製圖</button></div></li>`).join('');
  WD.D.forEach(d => { const s = $(`#wd-list [data-i="${d.i}"] select`); if (s) s.value = WD.mode[d.i] || 'auto' }); $('#wd-cards').hidden = !WD.D.length;
}
function why(d) { const e = d.err; if (!(e instanceof PeleError)) return String(e.message || e).slice(0, 100); const n = e.line, l = n && d.src.split('\n')[n - 1]; return l ? `圖裡第 ${n} 行看不懂：${l.trim().slice(0, 60)}` : 'Pele 認不出這是哪一種圖，檢查第一行' }

// ── 紙張預覽：跟下載的 Word 用同一份內容、同一張圖 ──
function cut(doc, D) {     // 橫放的圖自成一頁，連同它前面的標題
  const L = new Map(D.filter(d => d.top && d.land && !d.err).map(d => [d.at, d])), out = []; let cur = { land: false, b: [] };
  doc.blocks.forEach((b, i) => { if (L.has(i)) { let h = cur.b.length && cur.b.at(-1).t === 'Header' ? [cur.b.pop()] : []; if (cur.b.length) out.push(cur); out.push({ land: true, b: [...h, b] }); cur = { land: false, b: [] } } else cur.b.push(b) });
  if (cur.b.length) out.push(cur); return out;
}
const pic = (d, src) => ({ t: 'Para', c: [{ t: 'Image', c: [['', ['wd'], [['width', (d.w * d.k / 96).toFixed(3) + 'in']]], [{ t: 'Str', c: d.label }], [src, '']] }] });
function swap(blocks, src, view) {    // view＝預覽：原始 HTML 不顯示、外部圖片只留說明文字，跟 Word 檔一致
  const m = new Map(WD.D.filter(d => !d.err).map(d => [d.block, d])); const go = x => Array.isArray(x) ? x.map(go) : x && typeof x === 'object' ? (m.has(x) ? pic(m.get(x), src(m.get(x))) : x.t === 'RawInline' && /^<br\s*\/?>$/i.test(x.c[1]) ? { t: 'LineBreak' } : view && x.t === 'RawInline' ? { t: 'Str', c: '' } : view && x.t === 'RawBlock' ? { t: 'Plain', c: [] } : view && x.t === 'Image' && !/^data:image\//.test(x.c[2][0]) ? { t: 'Emph', c: x.c[1] } : x.t && x.c !== undefined ? { t: x.t, c: go(x.c) } : x) : x; return go(blocks) }
const CSS = `html{background:transparent}body{margin:0;font:14.7px/1.6 Calibri,"PingFang TC","Microsoft JhengHei","WenQuanYi Zen Hei",sans-serif;color:#1c1c1c}.s{background:#fff;box-sizing:border-box;margin:0 auto 18px;overflow-wrap:anywhere}h1,h2,h3{line-height:1.3;color:#233546;margin:1em 0 .4em}h1{font-size:26px}h2{font-size:20px}.s>:first-child{margin-top:0}table{border-collapse:collapse;margin:10px 0}td,th{border-bottom:1px solid #b8c4cc;padding:4px 14px 4px 6px;text-align:left}th{background:#e8eef2}pre{background:#eff3f6;padding:8px;white-space:pre-wrap}p:has(>img.wd){text-align:center}img.wd{height:auto;cursor:pointer}img:not(.wd){max-width:100%}`;
function paper(segs) {
  const f = $('#wd-paper-view'), { p } = pageBox(), pw = tw(p.W);
  const body = segs.map(s => { const html = W.convert({ input: JSON.stringify({ 'pandoc-api-version': WD.doc['pandoc-api-version'], meta: {}, blocks: swap(s.b, d => d.url, true) }), from: 'json', to: 'html' }); const [w, h] = s.land ? [p.H, p.W] : [p.W, p.H]; return `<div class="s" style="${s.land ? `zoom:${(p.W / p.H).toFixed(4)};` : ''}width:${tw(w)}px;min-height:${s.land ? tw(h) : 0}px;padding:${tw(p.t) * .75}px ${tw(p.r)}px ${tw(p.b) * .6}px ${tw(p.l)}px">${html}</div>` }).join('');
  f.onload = () => { const d = f.contentDocument; if (!d?.body) return; const size = () => { const box = $('#wd-sheet'), k = box.clientWidth / pw; f.style.width = pw + 'px'; f.style.transform = `scale(${k})`; const h = d.body.scrollHeight; f.style.height = h + 'px'; $('#wd-roll').style.height = h * k + 'px' }; WD.size = size; size();
    d.querySelectorAll('img.wd').forEach((im, n) => im.addEventListener('click', () => { const s = im.src, x = WD.D.find(q => q.url === s); if (x) focusCard(x.i) })); d.querySelectorAll('a').forEach(a => { a.removeAttribute('href') }) };
  const none = !segs.length; $('#wd-empty').hidden = !none; $('#wd-sheet').hidden = none; $('#wd-zoom').hidden = none; $('#wd-desk').classList.toggle('nil', none);
  f.srcdoc = segs.length ? `<!DOCTYPE html><html lang="zh-Hant"><meta charset="utf-8"><title>紙張預覽</title><meta http-equiv="Content-Security-Policy" content="default-src 'none';img-src blob: data:;style-src 'unsafe-inline'"><style>${CSS}</style><body>${body}</body></html>` : '<!DOCTYPE html><title>紙張預覽</title><body></body>';
}
function focusCard(i) { const li = $(`#wd-list [data-i="${i}"]`); if (!li) return; document.querySelectorAll('#wd-list .on').forEach(x => x.classList.remove('on')); li.classList.add('on'); li.scrollIntoView({ block: 'nearest' }) }

// ── 做出 Word 檔 ──
const mark = k => ({ t: 'RawBlock', c: ['openxml', `<w:p><w:r><w:t>@@SECT-${k}@@</w:t></w:r></w:p>`] });
async function build() {
  const segs = cut(WD.doc, WD.D), files = {}, blocks = [];
  for (const d of WD.D) if (d.png) files[`tu${d.i + 1}.png`] = new Uint8Array(await d.png.arrayBuffer());
  segs.forEach((s, i) => { blocks.push(...swap(s.b, d => `tu${d.i + 1}.png`)); if (i < segs.length - 1) blocks.push(mark(s.land ? 'L' : 'P')) });
  if ($('#wd-src').checked && WD.D.length) { if (segs.at(-1)?.land) blocks.push(mark('L')); blocks.push({ t: 'Header', c: [1, ['', [], []], [{ t: 'Str', c: '附錄：圖的原始碼' }]] }); for (const d of WD.D) blocks.push({ t: 'Para', c: [{ t: 'Strong', c: [{ t: 'Str', c: `圖 ${d.i + 1}　${d.label}` }] }] }, { t: 'CodeBlock', c: [['', [], []], d.src] }) }
  const tail = segs.at(-1)?.land && !$('#wd-src').checked;
  const r = W.convertBytesWithLog({ input: JSON.stringify({ ...WD.doc, blocks }), from: 'json', to: 'docx', files, ...(WD.tpl ? { referenceDoc: WD.tpl.bytes } : {}) });
  WD.warn = (r.log || []).filter(l => l.type === 'CouldNotFetchResource').map(l => l.path);
  const z = await JSZip.loadAsync(r.output); let x = await z.file('word/document.xml').async('string');
  // 版面：沒有範本時補上紙張大小；橫放的圖自成一節
  const at = x.lastIndexOf('<w:sectPr'), end = x.indexOf('</w:sectPr>', at) + 11, { p } = pageBox(); let last = x.slice(at, end);
  const size = l => `<w:pgSz w:w="${l ? p.H : p.W}" w:h="${l ? p.W : p.H}"${l ? ' w:orient="landscape"' : ''}/>`;
  const mar = `<w:pgMar w:top="${p.t}" w:right="${p.r}" w:bottom="${p.b}" w:left="${p.l}" w:header="${p.hd || 720}" w:footer="${p.ft || 720}" w:gutter="0"/>`;
  if (!/<w:pgSz/.test(last)) last = `<w:sectPr>${size(false)}${mar}</w:sectPr>`;
  const sect = l => last.replace(/<w:pgSz[^>]*\/>/, size(l));
  const brk = l => `<w:p><w:pPr><w:spacing w:before="0" w:after="0" w:line="20" w:lineRule="exact"/>${sect(l)}</w:pPr></w:p>`;
  x = x.slice(0, at) + sect(tail) + x.slice(end);
  x = x.replace(/<w:p><w:r><w:t>@@SECT-([LP])@@<\/w:t><\/w:r><\/w:p>/g, (_, k) => brk(k === 'L'));
  // weavon 會把圖壓到 5.5 吋寬以內，這裡改回我們算好的尺寸，印出來才會是畫面上寫的 pt
  x = x.replace(/<w:drawing>[\s\S]*?<\/w:drawing>/g, t => { const d = WD.D[(t.match(/descr="tu(\d+)\.png"/)?.[1] || 0) - 1]; if (!d) return t; const e = ` cx="${Math.round(d.w * d.k * 9525)}" cy="${Math.round(d.h * d.k * 9525)}"`; return t.replace(/(<(?:wp:extent|a:ext)) cx="\d+" cy="\d+"/g, (_, a) => a + e) });
  x = x.replace(/(<w:p><w:pPr><w:pStyle [^>]*\/>)(<\/w:pPr><w:r><w:drawing>)/g, '$1<w:jc w:val="center"/>$2');
  z.file('word/document.xml', x);
  if (!WD.tpl) { let s = await z.file('word/styles.xml').async('string'); s = s.replace(/w:eastAsia="Calibri[^"]*"/g, 'w:eastAsia="Microsoft JhengHei"').replace(/w:eastAsia="zh-CN"/g, 'w:eastAsia="zh-TW"'); z.file('word/styles.xml', s) }
  else { let s = await z.file('word/styles.xml').async('string'); const add = Object.entries(MISSING).filter(([k]) => !s.includes(`w:styleId="${k}"`)).map(x => x[1]).join(''); z.file('word/styles.xml', s.replace('</w:styles>', add + '</w:styles>')) }
  return z.generateAsync({ type: 'blob', compression: 'DEFLATE', mimeType: 'application/vnd.openxmlformats-officedocument.wordprocessingml.document' });
}
const MISSING = {   // 公司範本通常沒有這幾個樣式，補上才不會散掉
  BodyText: '<w:style w:type="paragraph" w:styleId="BodyText"><w:name w:val="Body Text"/><w:pPr><w:spacing w:after="120"/></w:pPr></w:style>',
  FirstParagraph: '<w:style w:type="paragraph" w:customStyle="1" w:styleId="FirstParagraph"><w:name w:val="First Paragraph"/><w:basedOn w:val="BodyText"/></w:style>',
  Compact: '<w:style w:type="paragraph" w:customStyle="1" w:styleId="Compact"><w:name w:val="Compact"/><w:basedOn w:val="BodyText"/><w:pPr><w:spacing w:before="36" w:after="36"/></w:pPr></w:style>',
  VerbatimChar: '<w:style w:type="character" w:customStyle="1" w:styleId="VerbatimChar"><w:name w:val="Verbatim Char"/><w:rPr><w:rFonts w:ascii="Consolas" w:hAnsi="Consolas"/></w:rPr></w:style>',
  Table: '<w:style w:type="table" w:customStyle="1" w:styleId="Table"><w:name w:val="Table"/><w:tblPr><w:tblBorders><w:top w:val="single" w:sz="4" w:color="808080"/><w:bottom w:val="single" w:sz="4" w:color="808080"/><w:insideH w:val="single" w:sz="4" w:color="BFBFBF"/></w:tblBorders><w:tblCellMar><w:left w:w="110" w:type="dxa"/><w:right w:w="110" w:type="dxa"/></w:tblCellMar></w:tblPr><w:tblStylePr w:type="firstRow"><w:rPr><w:b/></w:rPr></w:tblStylePr></w:style>' };
const safe = s => s.replace(/[\\/:*?"<>|\n\r\t]+/g, ' ').trim().slice(0, 60) || '文件';
function save(blob, n) { const a = document.createElement('a'); a.href = URL.createObjectURL(blob); a.download = n; a.click(); setTimeout(() => URL.revokeObjectURL(a.href), 20000) }
async function ready() { if (timer || WD.busy) { clearTimeout(timer); timer = 0; await run() } }

const shift = t => unwrap(t) !== t ? t.split('\n').findIndex(x => /^```(markdown|md)/i.test(x.trim())) + 1 : 0;   // 整份被包在 ```markdown 裡時，行號要往後移
async function fix(d) { const T = $('#wd-in'), t = T.value.replace(/\r\n?/g, '\n'), L = t.split('\n'), off = shift(t), m = mend(render, d.src); L.splice(off + d.f.a, d.f.z - d.f.a, ...m.split('\n').map(x => d.f.pad + x)); T.value = L.join('\n'); await run() }
const later = () => { WD.busy = true; take(false); clearTimeout(timer); timer = setTimeout(() => { timer = 0; run() }, 350) };
$('#wd-in').addEventListener('input', () => { WD.mode = {}; later() });
for (const s of ['#wd-paper', '#wd-ink']) $(s).addEventListener('change', run);
document.querySelectorAll('[data-eg]').forEach(b => b.addEventListener('click', () => { document.querySelectorAll('[data-eg]').forEach(x => x.setAttribute('aria-pressed', x === b)); $('#wd-in').value = samples[b.dataset.eg]; $('#wd-in').scrollTop = 0; WD.mode = {}; run() }));
$('#wd-mendall').addEventListener('click', async () => { for (let n = 0; n < 200; n++) { const b = $('#wd-list [data-do=mend]'); if (!b) break; await fix(WD.D[+b.closest('li').dataset.i]) } });
$('#wd-zoom').addEventListener('click', e => { const on = $('#wd-desk').classList.toggle('big'); e.currentTarget.setAttribute('aria-pressed', on); e.currentTarget.textContent = on ? '縮回整頁' : '放大看'; WD.size?.(); const k = $('#wd-desk'); const { p } = pageBox(); k.scrollLeft = on ? k.scrollWidth * p.l / p.W * .8 : 0 });
$('#wd-clear').addEventListener('click', () => { $('#wd-in').value = ''; document.querySelectorAll('[data-eg]').forEach(x => x.setAttribute('aria-pressed', 'false')); WD.mode = {}; run(); $('#wd-in').focus() });
const read = async f => { if (!f) return; const b = new Uint8Array(await f.arrayBuffer()); if (/\.docx?$/i.test(f.name) || b[0] === 0x50 && b[1] === 0x4b) return say('這是 Word 檔。這裡要放的是 Markdown；公司範本請放「套公司範本」。', 'bad'); if (b.subarray(0, 4000).includes(0)) return say('這不是文字檔。請開 .md 或 .txt。', 'bad'); $('#wd-in').value = new TextDecoder().decode(b); WD.mode = {}; await run() };
$('#wd-file').addEventListener('change', e => { read(e.target.files[0]); e.target.value = '' });
const box = $('#demo'); box.addEventListener('dragover', e => { e.preventDefault(); box.dataset.drop = 1 }); box.addEventListener('dragleave', () => delete box.dataset.drop); box.addEventListener('drop', e => { e.preventDefault(); delete box.dataset.drop; read(e.dataTransfer.files[0]) });
$('#wd-tpl').addEventListener('change', async e => {
  const f = e.target.files[0]; e.target.value = ''; if (!f) return;
  try { const bytes = new Uint8Array(await f.arrayBuffer()), z = await JSZip.loadAsync(bytes), x = await z.file('word/document.xml').async('string'), s = x.slice(x.lastIndexOf('<w:sectPr')), g = (t, a) => Math.abs(+(s.match(new RegExp(`<w:${t}[^>]*w:${a}="(-?[\\d.]+)"`))?.[1])), P = PAPER.a4; let W0 = g('pgSz', 'w') || P.W, H0 = g('pgSz', 'h') || P.H; if (W0 > H0) [W0, H0] = [H0, W0]; const m = (a, d) => { const v = g('pgMar', a); return Number.isFinite(v) ? v : d };
    WD.tpl = { name: f.name, bytes, page: { W: W0, H: H0, t: m('top', 1440), r: m('right', 1440), b: m('bottom', 1440), l: m('left', 1440), hd: m('header', 720), ft: m('footer', 720) } }; $('#wd-tplname').textContent = `已套用 ${f.name}`; $('#wd-untpl').hidden = false; $('#wd-paper').disabled = true; await run() }
  catch (err) { say('讀不懂這個範本。請用 Word 另存成 .docx 再試一次。', 'bad') }
});
$('#wd-untpl').addEventListener('click', () => { WD.tpl = null; $('#wd-tplname').textContent = ''; $('#wd-untpl').hidden = true; $('#wd-paper').disabled = false; run() });
$('#wd-docx').addEventListener('click', async () => { await ready(); if ($('#wd-docx').disabled) return; try { const b = await build(); save(b, safe(name) + '.docx'); const bad = WD.D.filter(d => d.err).length; say(`Word 檔做好了（${Math.max(1, Math.round(b.size / 1024))} KB）。${bad ? `${bad} 張畫不出來的圖，原始碼留在原位。` : ''}${WD.warn.length ? `${WD.warn.length} 張外部圖片沒放進去，只留文字說明。` : ''}`, bad || WD.warn.length ? 'look' : 'ok') } catch (e) { console.warn(e); say('Word 檔做不出來：' + String(e.message || e).slice(0, 120), 'bad') } });
$('#wd-zip').addEventListener('click', async () => { await ready(); const z = new JSZip(); for (const d of WD.D) if (d.png) z.file(`${String(d.i + 1).padStart(2, '0')} ${safe(d.label)}.png`, d.png); save(await z.generateAsync({ type: 'blob' }), safe(name) + ' 圖片.zip') });
$('#wd-list').addEventListener('click', async e => {
  const b = e.target.closest('button[data-do]'); if (!b) return; const d = WD.D[+b.closest('li').dataset.i], k = b.dataset.do, T = $('#wd-in'), t = T.value.replace(/\r\n?/g, '\n');
  if (k === 'png') save(d.png, safe(`圖 ${d.i + 1} ${d.label}`) + '.png');
  if (k === 'copy') { try { await navigator.clipboard.write([new ClipboardItem({ 'image/png': d.png })]); b.textContent = '已複製' } catch { b.textContent = '請用存 PNG' } setTimeout(() => b.textContent = '複製圖', 1600) }
  const L = t.split('\n'), off = shift(t);
  if (k === 'jump') { const n = off + d.f.a + Math.max(1, d.err.line || 1) - 1, s = L.slice(0, n).join('\n').length + (n ? 1 : 0); T.focus(); T.setSelectionRange(s, s + L[n].length); T.scrollTop = Math.max(0, T.scrollHeight * n / L.length - T.clientHeight / 2) }
  if (k === 'mend') await fix(d);
});
$('#wd-list').addEventListener('change', e => { if (e.target.dataset.do === 'mode') { WD.mode[+e.target.closest('li').dataset.i] = e.target.value; const i = e.target.closest('li').dataset.i; run().then(() => $(`#wd-list [data-i="${i}"] select`)?.focus()) } });
addEventListener('resize', () => WD.size?.());

window.__qaReady = (async () => {
  $('#wd-in').value = samples.sop; const bar = $('#wd-bar'); bar.hidden = false;
  try {
    const r = await fetch(new URL('weavon_wasm.wasm', here)); if (!r.ok) throw Error(r.status); const rd = r.body.getReader(), parts = []; let n = 0; const all = 13089632;
    for (;;) { const { done, value } = await rd.read(); if (done) break; parts.push(value); n += value.length; bar.value = n / all; say(`正在載入轉檔程式… ${Math.min(99, Math.round(100 * n / all))}%`) }
    W = await createWeavon(await new Blob(parts).arrayBuffer()); WD.W = W; bar.hidden = true; await run();
  } catch (e) { console.warn(e); bar.hidden = true; WD.busy = false; say('轉檔程式沒載完，請檢查網路後重新整理。', 'bad') }
})();
