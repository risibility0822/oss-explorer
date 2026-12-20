// 中文站內搜尋打包器：放文章 → 建索引、試搜尋、健檢 → 下載一包放上靜態網站。
// 全部在瀏覽器裡跑：解析檔案、edge-search 建索引、gzip、打 zip。
import { buildIndex, snapshotGzip, evaluate, sampleFragments, loadGzip, type Doc, type Cjk } from './core';
import { mount } from './widget';

const $ = <T extends HTMLElement = HTMLElement>(s: string) => document.querySelector(s) as T;

// ---------- 解析使用者的檔案 ----------
const pick = (o: any, keys: string[]) => {
  for (const k of Object.keys(o)) if (keys.includes(k.toLowerCase().trim())) return String(o[k] ?? '');
  return '';
};
const TITLE = ['title', 'name', '標題', '名稱'], BODY = ['body', 'content', 'text', 'description', '內容', '內文', '說明'];
const URLK = ['url', 'link', 'href', '網址', '連結'], CAT = ['category', 'categories', 'tag', 'tags', 'type', '分類', '類別', '標籤'];

function fromRecord(o: any, i: number, file: string): Doc | null {
  let title = pick(o, TITLE), body = pick(o, BODY);
  if (!title && !body) {
    const vals = Object.values(o).map((v) => String(v ?? ''));
    title = vals[0] ?? ''; body = vals.slice(1).join('\n');
  }
  if (!title && !body) return null;
  return { id: `${file}#${i + 1}`, title: title || body.slice(0, 30), body, url: pick(o, URLK), category: pick(o, CAT).split(/[,，、]/)[0]!.trim() };
}

function parseCsv(text: string): string[][] {
  const rows: string[][] = []; let row: string[] = [], cell = '', q = false;
  for (let i = 0; i < text.length; i++) {
    const c = text[i]!;
    if (q) { if (c === '"') { if (text[i + 1] === '"') { cell += '"'; i++; } else q = false; } else cell += c; }
    else if (c === '"') q = true;
    else if (c === ',') { row.push(cell); cell = ''; }
    else if (c === '\n' || c === '\r') { if (c === '\r' && text[i + 1] === '\n') i++; row.push(cell); rows.push(row); row = []; cell = ''; }
    else cell += c;
  }
  if (cell || row.length) { row.push(cell); rows.push(row); }
  return rows.filter((r) => r.some((x) => x.trim()));
}

function stripMd(s: string) {
  return s.replace(/```[\s\S]*?```/g, (m) => m.replace(/```\w*/g, ''))
    .replace(/!\[([^\]]*)\]\([^)]*\)/g, '$1').replace(/\[([^\]]*)\]\([^)]*\)/g, '$1')
    .replace(/^#{1,6}\s+/gm, '').replace(/[*_`>~|]/g, '').replace(/\n{3,}/g, '\n\n').trim();
}

export async function parseFile(f: File): Promise<Doc[]> {
  const name = (f as any).webkitRelativePath || f.name;
  const ext = name.split('.').pop()!.toLowerCase();
  const text = await f.text();
  const folder = name.includes('/') ? name.split('/').slice(-2, -1)[0]! : '';
  if (ext === 'json') {
    const data = JSON.parse(text);
    const arr = Array.isArray(data) ? data : Array.isArray(data?.docs) ? data.docs : [data];
    return arr.map((o: any, i: number) => fromRecord(o, i, f.name)).filter(Boolean) as Doc[];
  }
  if (ext === 'csv') {
    const rows = parseCsv(text);
    const head = rows.shift() ?? [];
    return rows.map((r, i) => fromRecord(Object.fromEntries(head.map((h, j) => [h, r[j] ?? ''])), i, f.name)).filter(Boolean) as Doc[];
  }
  if (ext === 'html' || ext === 'htm') {
    const d = new DOMParser().parseFromString(text, 'text/html');
    d.querySelectorAll('script,style,nav,footer,header,noscript,svg').forEach((n) => n.remove());
    const main = d.querySelector('main,article') ?? d.body;
    const title = d.querySelector('h1')?.textContent?.trim() || d.title || f.name;
    const body = (main?.textContent ?? '').replace(/\s+\n/g, '\n').replace(/[ \t]+/g, ' ').trim();
    return [{ id: name, title, body, url: name, category: folder }];
  }
  // md / markdown / txt：讀 front matter 的 title、category／tags
  let body = text, title = '', category = folder;
  const fm = text.match(/^---\r?\n([\s\S]*?)\r?\n---\r?\n?/);
  if (fm) {
    body = text.slice(fm[0].length);
    for (const line of fm[1]!.split(/\r?\n/)) {
      const m = line.match(/^(\w+):\s*(.*)$/);
      if (!m) continue;
      const v = m[2]!.replace(/^["'[]+|["'\]]+$/g, '').split(/[,，]/)[0]!.trim();
      if (m[1] === 'title') title = v;
      if (['category', 'categories', 'tags', 'tag'].includes(m[1]!) && v) category = v;
    }
  }
  const h1 = body.match(/^#\s+(.+)$/m);
  if (!title) title = h1 ? h1[1]!.trim() : f.name.replace(/\.[^.]+$/, '');
  const slug = name.replace(/\.(md|markdown|txt)$/i, '.html');
  return [{ id: name, title, body: ext === 'txt' ? body.trim() : stripMd(body), url: slug, category }];
}

// ---------- zip（不壓縮的 store 格式；index 本身已經 gzip） ----------
const CRC = (() => { const t = new Uint32Array(256); for (let n = 0; n < 256; n++) { let c = n; for (let k = 0; k < 8; k++) c = c & 1 ? 0xedb88320 ^ (c >>> 1) : c >>> 1; t[n] = c >>> 0; } return t; })();
const crc32 = (b: Uint8Array) => { let c = 0xffffffff; for (let i = 0; i < b.length; i++) c = CRC[(c ^ b[i]!) & 0xff]! ^ (c >>> 8); return (c ^ 0xffffffff) >>> 0; };
export function zip(files: { name: string; data: Uint8Array }[]): Blob {
  const enc = new TextEncoder(), parts: Uint8Array[] = [], central: Uint8Array[] = [];
  let off = 0;
  for (const f of files) {
    const n = enc.encode(f.name), crc = crc32(f.data), sz = f.data.length;
    const h = new DataView(new ArrayBuffer(30));
    h.setUint32(0, 0x04034b50, true); h.setUint16(4, 20, true); h.setUint16(6, 0x0800, true); h.setUint16(8, 0, true);
    h.setUint16(10, 0, true); h.setUint16(12, 0x5b21, true); h.setUint32(14, crc, true); h.setUint32(18, sz, true); h.setUint32(22, sz, true);
    h.setUint16(26, n.length, true); h.setUint16(28, 0, true);
    parts.push(new Uint8Array(h.buffer), n, f.data);
    const c = new DataView(new ArrayBuffer(46));
    c.setUint32(0, 0x02014b50, true); c.setUint16(4, 20, true); c.setUint16(6, 20, true); c.setUint16(8, 0x0800, true); c.setUint16(10, 0, true);
    c.setUint16(12, 0, true); c.setUint16(14, 0x5b21, true); c.setUint32(16, crc, true); c.setUint32(20, sz, true); c.setUint32(24, sz, true);
    c.setUint16(28, n.length, true); c.setUint32(42, off, true);
    central.push(new Uint8Array(c.buffer), n);
    off += 30 + n.length + sz;
  }
  const csize = central.reduce((a, b) => a + b.length, 0);
  const e = new DataView(new ArrayBuffer(22));
  e.setUint32(0, 0x06054b50, true); e.setUint16(8, files.length, true); e.setUint16(10, files.length, true);
  e.setUint32(12, csize, true); e.setUint32(16, off, true);
  return new Blob([...parts, ...central, new Uint8Array(e.buffer)] as BlobPart[], { type: 'application/zip' });
}

const b64 = (b: Uint8Array) => { let s = ''; for (let i = 0; i < b.length; i += 0x8000) s += String.fromCharCode(...b.subarray(i, i + 0x8000)); return btoa(s); };
const escHtml = (s: string) => s.replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]!);

export async function buildPackage(docs: Doc[], cjk: Cjk, site: string, gz: Uint8Array) {
  const enc = new TextEncoder();
  const widget = await (await fetch(new URL('es-widget.js', location.href))).text();
  const license = await (await fetch(new URL('LICENSE-edge-search.txt', location.href))).text();
  const safe = escHtml(site || '本站');
  const searchHtml = `<!DOCTYPE html>
<html lang="zh-Hant"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>搜尋｜${safe}</title>
<style>body{max-width:720px;margin:32px auto;padding:0 16px;font-family:system-ui,"PingFang TC","Noto Sans TC",sans-serif}h1{font-size:22px}</style></head>
<body><h1>搜尋 ${safe}</h1><div id="site-search"></div>
<script>${widget.replace(/<\/script/gi, '<\\/script')}</script>
<script id="es-index" type="application/octet-stream">${b64(gz)}</script>
<script>
var raw=atob(document.getElementById('es-index').textContent.trim()),b=new Uint8Array(raw.length);
for(var i=0;i<raw.length;i++)b[i]=raw.charCodeAt(i);
EdgeSearchWidget.mount('#site-search',{index:b,cjk:'${cjk}'});
</script></body></html>`;
  const embed = `<!-- 把 search/ 資料夾放到網站根目錄，再把下面三行貼到要放搜尋框的頁面 -->
<div id="site-search"></div>
<script src="/search/es-widget.js"></script>
<script>EdgeSearchWidget.mount('#site-search', { index: '/search/index.ndjson.gz', cjk: '${cjk}' });</script>
`;
  const readme = `站內搜尋包（${site || '本站'}）
由「開源探索誌 #020 中文站內搜尋打包器」產生，${new Date().toISOString().slice(0, 10)}。

文章數：${docs.length}
中文處理：${cjk === 'bigrams' ? '二元切詞（每兩個字一組，各種瀏覽器結果一致）' : '字詞切分（Intl.Segmenter，不同瀏覽器可能切得不一樣）'}

檔案
- search.html         直接用瀏覽器打開就能搜（索引已內嵌，離線可用）
- index.ndjson.gz     搜尋索引（edge-search 0.5.1 記憶體後端 v3 快照，gzip）
- es-widget.js        搜尋框程式（edge-search MIT＋開源探索誌的介面）
- embed.html          放進自己網站的三行程式碼
- LICENSE-edge-search.txt  edge-search 的 MIT 授權

注意
- 索引裡有每篇文章的全文，任何人都能下載：只放本來就公開的內容。
- 文章改了要重新打包（目前沒有增量更新）。
- 只打一個中文字時，二元切詞容易找不到，請讀者多打一個字。
`;
  const files = [
    { name: 'search/search.html', data: enc.encode(searchHtml) },
    { name: 'search/index.ndjson.gz', data: gz },
    { name: 'search/es-widget.js', data: enc.encode(widget) },
    { name: 'search/embed.html', data: enc.encode(embed) },
    { name: 'search/README.txt', data: enc.encode(readme) },
    { name: 'search/LICENSE-edge-search.txt', data: enc.encode(license) },
  ];
  return { blob: zip(files), files };
}

// ---------- 頁面 ----------
const state: { docs: Doc[]; gz: Uint8Array | null; cjk: Cjk; health: any } = { docs: [], gz: null, cjk: 'bigrams', health: null };
const kb = (n: number) => (n < 1024 ? `${n} B` : n < 1048576 ? `${(n / 1024).toFixed(1)} KB` : `${(n / 1048576).toFixed(2)} MB`);

function setStep(n: number) {
  document.querySelectorAll<HTMLElement>('#demo [data-step]').forEach((el) => el.classList.toggle('on', Number(el.dataset.step) <= n));
}
function status(msg: string, kind: '' | 'err' | 'ok' = '') {
  const s = $('#pk-status'); s.textContent = msg; s.dataset.kind = kind;
}

async function rebuild() {
  if (!state.docs.length) return;
  state.cjk = ($('#demo input[name=cjk]:checked') as HTMLInputElement).value as Cjk;
  status(`建索引中…（${state.docs.length} 篇）`);
  await new Promise((r) => setTimeout(r, 30));
  const t0 = performance.now();
  const idx = buildIndex(state.docs, state.cjk);
  await idx.search({ q: '暖身', limit: 1 } as any);
  const ms = performance.now() - t0;
  state.gz = await snapshotGzip(idx);
  const chars = state.docs.reduce((a, d) => a + d.title.length + d.body.length, 0);
  $('#pk-stats').innerHTML = `<b>${state.docs.length}</b> 篇，<b>${chars.toLocaleString()}</b> 字<br>建索引 <b>${ms.toFixed(0)}</b> 毫秒　索引檔 <b>${kb(state.gz.length)}</b>`;
  await mount('#pk-preview', { index: state.gz, cjk: state.cjk, placeholder: '試搜你的文章…' });
  status('完成：試搜尋看看，沒問題就下載。', 'ok');
  $<HTMLButtonElement>('#pk-download').disabled = false;
  $<HTMLButtonElement>('#pk-health').disabled = false;
  $('#pk-health-out').innerHTML = '';
  setStep(3);
}

async function load(docs: Doc[], label: string) {
  const bad = docs.filter((d) => !d.body.trim() && !d.title.trim()).length;
  docs = docs.filter((d) => d.body.trim() || d.title.trim());
  if (!docs.length) { status('讀不到任何文章：請放 .md、.txt、.html，或有 title／body 欄位的 .csv／.json。', 'err'); return; }
  const seen = new Map<string, number>();
  for (const d of docs) { const n = (seen.get(d.id) ?? 0) + 1; seen.set(d.id, n); if (n > 1) d.id += `~${n}`; }
  state.docs = docs;
  $('#pk-source').textContent = `${label}${bad ? `（略過 ${bad} 筆空白）` : ''}`;
  setStep(2);
  await rebuild();
}

async function onFiles(list: FileList | File[]) {
  const files = [...list].filter((f) => /\.(md|markdown|txt|html?|json|csv)$/i.test(f.name));
  if (!files.length) { status('沒有可用的檔案：支援 .md .txt .html .csv .json。', 'err'); return; }
  status(`讀取 ${files.length} 個檔案…`);
  const docs: Doc[] = [];
  const errs: string[] = [];
  for (const f of files) {
    try { docs.push(...(await parseFile(f))); } catch (e) { errs.push(`${f.name}（${(e as Error).message.slice(0, 40)}）`); }
  }
  if (errs.length) status(`有 ${errs.length} 個檔案讀不了：${errs.slice(0, 3).join('、')}`, 'err');
  await load(docs, `你的 ${files.length} 個檔案 → ${docs.length} 篇`);
}

async function health() {
  const btn = $<HTMLButtonElement>('#pk-health');
  btn.disabled = true;
  const out = $('#pk-health-out');
  out.innerHTML = '<p>健檢中：從你的文章隨機抽中文片段，用三種方式搜…</p>';
  await new Promise((r) => setTimeout(r, 30));
  const qs = sampleFragments(state.docs, 60);
  if (qs.length < 5) { out.innerHTML = '<p>文章裡連續的中文太少，健檢需要至少幾段四個字以上的中文。</p>'; btn.disabled = false; return; }
  const big = await evaluate(buildIndex(state.docs, 'bigrams'), state.docs, qs);
  const wordsIdx = buildIndex(state.docs, 'words');
  const words = await evaluate(wordsIdx, state.docs, qs);
  const android = await evaluate(wordsIdx, state.docs, qs, true);
  state.health = { qs, big, words, android };
  const row = (label: string, r: any, note: string) =>
    `<tr><th scope="row">${label}<small>${note}</small></th><td><span class="bar"><i style="width:${(r.recall * 100).toFixed(1)}%"></i></span><b>${(r.recall * 100).toFixed(0)}%</b><small>${r.zero} 個片段一篇都沒找到</small></td></tr>`;
  const missed = words.rows.filter((r: any) => r.found < r.truth).slice(0, 6).map((r: any) => `「${escHtml(r.q)}」`).join(' ');
  out.innerHTML = `<p class="hl">抽了 <b>${big.queries}</b> 個你文章裡真的有的片段（例如 ${qs.slice(0, 3).map((q) => `「${escHtml(q)}」`).join('')}），看三種方式找回幾成：</p>
<table><thead><tr><th>切法</th><th>找回幾成</th></tr></thead><tbody>
${row('每兩個字一組', big, '建議：每支手機結果一樣')}
${row('照詞切', words, '跨詞的片段會漏')}
${row('照詞切＋Android 手機', android, '模擬：查詢被逐字切開')}
</tbody></table>
${missed ? `<p class="small">照詞切漏掉的例子：${missed}</p>` : ''}
<p class="small">抽樣跟下方的實測不同（這裡 ${big.queries} 個、實測 120 個），百分比會有些差異。</p>`;
  btn.disabled = false;
}

async function download() {
  if (!state.gz) return;
  const site = ($('#pk-site') as HTMLInputElement).value.trim();
  const { blob } = await buildPackage(state.docs, state.cjk, site, state.gz);
  const a = document.createElement('a');
  a.href = URL.createObjectURL(blob);
  a.download = 'site-search.zip';
  document.body.appendChild(a); a.click(); a.remove();
  setTimeout(() => URL.revokeObjectURL(a.href), 4000);
  status(`已下載 site-search.zip（${kb(blob.size)}）：解開後先打開 search.html 試試。`, 'ok');
}

function init() {
  const input = $<HTMLInputElement>('#pk-files');
  input.addEventListener('change', () => input.files && onFiles(input.files));
  const drop = $('#pk-drop');
  drop.addEventListener('dragover', (e) => { e.preventDefault(); drop.classList.add('over'); });
  drop.addEventListener('dragleave', () => drop.classList.remove('over'));
  drop.addEventListener('drop', (e) => { e.preventDefault(); drop.classList.remove('over'); if (e.dataTransfer?.files) onFiles(e.dataTransfer.files); });
  $('#pk-sample').addEventListener('click', async () => {
    status('載入範例…');
    const docs = await (await fetch(new URL('sample-oss-explorer.json', location.href))).json();
    ($('#pk-site') as HTMLInputElement).value ||= '開源探索誌';
    await load(docs, '範例：開源探索誌第 1–19 集');
  });
  document.querySelectorAll('#demo input[name=cjk]').forEach((r) => r.addEventListener('change', rebuild));
  $('#pk-health').addEventListener('click', health);
  $('#pk-download').addEventListener('click', download);
  setStep(1);
}

(window as any).ESPacker = { parseFile, buildIndex, evaluate, sampleFragments, snapshotGzip, loadGzip, buildPackage, state, ready: true };
if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init); else init();
