// 頁碼證據包：PDFium (WASM) extracts characters, the unmodified pdfctx (Pyodide) indexes and searches,
// and the page turns the chosen evidence into a Markdown pack the reader copies into any AI chat.
import { init } from '@embedpdf/pdfium';
import { extractPdf, initPdfium, openForRender, closeRender, renderPage } from './extract.js';

const $ = (id) => document.getElementById(id);
const BASE = new URL('./', location.href).href;
const PYODIDE = new URL('../vendor/pyodide-314.0.8/', location.href).href;
const PDFIUM_WASM = new URL('../vendor/embedpdf-pdfium-2.15.1/pdfium.wasm', location.href).href;

const SAMPLES = {
  northwind: { file: 'samples/northwind-annual-report-2025.pdf', label: '虛構年報（7 頁）',
    qs: ['How much was spent on property, plant and equipment in 2025?', 'Revenue from Germany'] },
  fedreg: { file: 'samples/federal-register-2020-17221.pdf', label: '真實的三欄公報（15 頁）',
    qs: ['When must comments be received?', 'What does the AOA sensor system test cost?'] },
};

let pdfium = null, py = null, app = null, renderHandle = null;
let doc = null;          // {name, isPdf, info}
let packData = null;     // last pack result
let busy = false, nDoc = 0;

const status = (t) => { $('status').textContent = t; };
const meter = (f) => { $('meter').style.width = Math.round(f * 100) + '%'; };
const showErr = (t) => { const e = $('err'); e.textContent = t; e.hidden = !t; };
const fmt = (n) => n.toLocaleString('en-US');

async function loadScript(src) {
  await new Promise((ok, bad) => { const s = document.createElement('script'); s.src = src; s.onload = ok; s.onerror = () => bad(new Error('載入失敗：' + src)); document.head.appendChild(s); });
}

async function engine() {
  if (app) return;
  status('正在下載 PDFium 與 Python（約 9 MB，只下載一次，之後都在你的瀏覽器裡算）…'); meter(0.05);
  const wasm = fetch(PDFIUM_WASM).then((r) => { if (!r.ok) throw new Error('PDFium 下載失敗 ' + r.status); return r.arrayBuffer(); });
  await loadScript(PYODIDE + 'pyodide.js');
  meter(0.2);
  pdfium = await initPdfium(init, new Uint8Array(await wasm));
  meter(0.35);
  py = await globalThis.loadPyodide({ indexURL: PYODIDE });
  meter(0.7);
  const zip = await fetch(BASE + 'py/pdfctx-0.4.1.zip').then((r) => r.arrayBuffer());
  py.unpackArchive(zip, 'zip', { extractDir: '/lib/py' });
  py.runPython("import sys; sys.path.insert(0, '/lib/py')");
  app = py.pyimport('pdfctx_app');
  meter(1);
  status('準備好了：選一份文件，或先載入範例。');
}

const SUPPORTED = /\.(pdf|docx|pptx|html?|md|markdown|txt)$/i;

async function openFile(name, bytes) {
  if (busy) return;
  busy = true; showErr(''); setStage('doc');
  try {
    await engine();
    if (!SUPPORTED.test(name)) throw new Error('原型只吃 PDF、Word（.docx）、PowerPoint（.pptx）、HTML、Markdown 或純文字檔。');
    const isPdf = /\.pdf$/i.test(name);
    nDoc += 1;
    const dir = `/work/d${nDoc}`;
    py.FS.mkdirTree(dir);
    const safe = name.replace(/[\\/]/g, '_');
    py.FS.writeFile(`${dir}/${safe}`, bytes);
    let extracted = '';
    const t0 = performance.now();
    if (isPdf) {
      status('PDFium 正在讀每一頁的字…'); meter(0);
      const ex = await extractPdf(pdfium, bytes, async (i, n) => { meter(i / n * 0.6); if (i % 3 === 0 || i === n) { status(`PDFium 正在讀字：第 ${i} / ${n} 頁`); await new Promise((r) => setTimeout(r)); } });
      if (ex.error) throw new Error(ex.error === 4 ? '這份 PDF 有密碼，原型沒做解鎖。請先用 PDF 閱讀器移除密碼再試。' : '這個檔案打不開，可能不是完整的 PDF（PDFium 錯誤碼 ' + ex.error + '）。');
      extracted = py.toPy(ex);
    }
    const t1 = performance.now();
    status('pdfctx 正在切段落、認表格、建索引…'); meter(0.7);
    await new Promise((r) => setTimeout(r, 30));
    const info = JSON.parse(app.open_document(`${dir}/${safe}`, extracted));
    if (extracted) extracted.destroy();
    const t2 = performance.now();
    if (info.status !== 'ok') {
      const why = { no_text: '這份文件找不到文字層，可能是掃描檔或圖片。原型沒做 OCR（文字辨識）。', encrypted: '這份 PDF 加密了，原型沒做解鎖。', failed: '讀檔失敗：' + (info.error || '未知原因') };
      throw new Error(why[info.status] || ('讀檔失敗：' + info.status));
    }
    closeRender(pdfium, renderHandle); renderHandle = isPdf ? openForRender(pdfium, bytes) : null;
    doc = { name, isPdf, info, extractMs: t1 - t0, indexMs: t2 - t1 };
    meter(1);
    status(`讀完了：${name}`);
    $('docName').textContent = name;
    $('docFacts').textContent = `${info.pages} 頁｜切成 ${info.blocks} 段、認出 ${info.tables} 個表格｜全文約 ${fmt(info.fullTokens)} token｜${isPdf ? `讀字 ${(doc.extractMs/1000).toFixed(2)} 秒、` : ''}整理段落 ${(doc.indexMs/1000).toFixed(2)} 秒`;
    $('docBox').hidden = false;
    setStage('ask');
    $('q').disabled = false; $('btnAsk').disabled = !$('q').value.trim();
    renderChips();
    clearPack();
  } catch (e) {
    console.warn(e);
    showErr(e.message || String(e)); status('沒有讀成。'); meter(0);
    if (!doc) setStage('empty');
  } finally { busy = false; }
}

let currentSample = null;
function renderChips() {
  const box = $('chips'); box.textContent = '';
  const s = currentSample && doc && doc.name === SAMPLES[currentSample].file.split('/').pop() ? SAMPLES[currentSample] : null;
  box.hidden = !s;
  if (!s) return;
  const lab = document.createElement('span'); lab.className = 'demo-chips-l'; lab.textContent = '範例問題：'; box.append(lab);
  for (const q of s.qs) {
    const b = document.createElement('button'); b.type = 'button'; b.className = 'demo-chip'; b.textContent = q;
    b.addEventListener('click', () => { $('q').value = q; $('btnAsk').disabled = false; ask(); });
    box.append(b);
  }
}

async function loadSample(key) {
  if (busy) return;
  currentSample = key;
  const s = SAMPLES[key];
  try {
    status('下載範例文件…');
    const r = await fetch(BASE + s.file);
    if (!r.ok) throw new Error('範例下載失敗 ' + r.status);
    await openFile(s.file.split('/').pop(), new Uint8Array(await r.arrayBuffer()));
  } catch (e) { showErr(e.message); }
}

function setStage(s) { $('demo').dataset.stage = s; }

function clearPack() {
  packData = null; $('list').textContent = ''; $('listEmpty').hidden = false; $('packSum').hidden = true;
  $('out').value = ''; $('btnCopy').disabled = true; $('btnDl').disabled = true; $('preview').hidden = true; $('previewEmpty').hidden = false;
}

const KIND = { paragraph: '段落', heading: '標題', row: '表格的一列', table: '表格', list: '清單' };

async function ask() {
  const q = $('q').value.trim();
  if (!q || !app || !doc || busy) return;
  if (/[\u3400-\u9fff]/.test(q)) {
    showErr('pdfctx 的搜尋用空白和標點切詞，中文整句會被當成一個詞，幾乎都找不到。請改用文件裡的英文關鍵字（中文文件目前不適用）。');
  } else showErr('');
  busy = true;
  try {
    const budget = Number($('budget').value);
    const r = JSON.parse(app.pack(q, budget));
    packData = { ...r, items: [] };
    $('preview').hidden = true; $('previewSlot').append($('preview'));
    for (const s of r.sections) for (const b of s.blocks) packData.items.push({ ...b, path: s.path, on: true });
    drawList(); updatePack();
    $('packSum').hidden = false;
  } catch (e) { showErr('搜尋失敗：' + (e.message || e)); } finally { busy = false; }
}

function drawList() {
  const ul = $('list'); ul.textContent = '';
  $('listEmpty').hidden = packData.items.length > 0;
  if (!packData.items.length) { $('listEmpty').textContent = '沒找到任何相關段落。換個說法，或用文件裡會出現的字。'; }
  let lastPath = null;
  packData.items.forEach((it, i) => {
    const path = it.path.join(' › ');
    if (path !== lastPath) {
      const h = document.createElement('li'); h.className = 'demo-sec'; h.textContent = path || '（文件開頭，沒有章節標題）'; ul.append(h); lastPath = path;
    }
    const li = document.createElement('li'); li.className = 'demo-item'; li.dataset.i = i;
    const cb = document.createElement('input'); cb.type = 'checkbox'; cb.checked = it.on; cb.id = 'it' + i;
    cb.setAttribute('aria-label', `放進證據包：第 ${it.page} 頁的${KIND[it.kind] || it.kind}`);
    cb.addEventListener('change', () => { it.on = cb.checked; li.classList.toggle('off', !it.on); updatePack(); });
    const body = document.createElement('div'); body.className = 'demo-item-b';
    const top = document.createElement('div'); top.className = 'demo-item-t';
    const pg = document.createElement('button'); pg.type = 'button'; pg.className = 'demo-pg'; pg.textContent = `第 ${it.page} 頁`;
    pg.disabled = !doc.isPdf; pg.title = doc.isPdf ? '看它在原頁面的位置' : '只有 PDF 能看原頁面';
    pg.addEventListener('click', () => showPage(it, li));
    const kind = document.createElement('span'); kind.className = 'demo-kind'; kind.textContent = (KIND[it.kind] || it.kind) + (it.rank ? `｜相關度第 ${it.rank} 名` : '｜補上的前一段');
    if (it.rank && it.rank <= 3) { li.classList.add('top'); const t = document.createElement('b'); t.className = 'demo-top'; t.textContent = '最相關'; top.append(t); }
    top.append(pg, kind);
    const tx = document.createElement('p'); tx.className = 'demo-tx'; tx.textContent = it.text;
    body.append(top, tx);
    const lab = document.createElement('label'); lab.className = 'demo-cb'; lab.htmlFor = cb.id; lab.append(cb);
    li.append(lab, body);
    ul.append(li);
  });
}

function packText() {
  const on = packData.items.filter((x) => x.on);
  const used = on.reduce((a, x) => a + x.tokens, 0);
  const lines = [];
  const withNote = $('withNote').checked;
  lines.push(`# 證據包：${packData.query}`, '');
  lines.push(`來源：${doc.name}（${doc.info.pages} 頁）。由 pdfctx ${doc.info.version} 在瀏覽器裡挑出 ${on.length} 段，約 ${fmt(used)} token（全文約 ${fmt(doc.info.fullTokens)} token）。`, '');
  if (withNote) {
    lines.push('請只根據下面的摘錄回答問題。每個論點後面用〔第 N 頁〕標出出處。摘錄裡找不到答案就直接說找不到，不要猜。', '');
  }
  lines.push(`問題：${packData.query}`, '');
  let last = null;
  for (const it of on) {
    const path = it.path.join(' › ');
    if (path !== last) { lines.push(`## ${path || '文件開頭'}`, ''); last = path; }
    lines.push(`〔第 ${it.page} 頁〕${it.text.replace(/\n+/g, ' ')}`, '');
  }
  return { text: lines.join('\n'), used, n: on.length };
}

function updatePack() {
  if (!packData) return;
  const p = packText();
  $('out').value = p.text;
  const pct = doc.info.fullTokens && p.used ? Math.max(1, Math.round(p.used / doc.info.fullTokens * 100)) : 0;
  $('sumN').textContent = p.n; $('sumTok').textContent = fmt(p.used); $('sumPct').textContent = pct + '%';
  $('sumMs').textContent = packData.ms;
  $('barUsed').style.width = Math.min(100, p.used / Math.max(1, doc.info.fullTokens) * 100) + '%';
  $('btnCopy').disabled = p.n === 0; $('btnDl').disabled = p.n === 0;
  $('copied').textContent = '';
}

function showPage(it, li) {
  if (!renderHandle) return;
  const box = $('preview');
  const wide = matchMedia('(min-width: 900px)').matches;
  if (!wide) li.after(box); else $('previewSlot').append(box);
  box.hidden = false; $('previewEmpty').hidden = true;
  const cv = $('pageCanvas');
  const cssW = Math.min(box.clientWidth || 360, 560);
  const dpr = Math.min(2, window.devicePixelRatio || 1);
  const r = renderPage(pdfium, renderHandle, it.page - 1, cssW * dpr);
  cv.width = r.img.width; cv.height = r.img.height;
  cv.style.width = cssW + 'px'; cv.style.height = Math.round(r.img.height / dpr) + 'px';
  const g = cv.getContext('2d'); g.putImageData(r.img, 0, 0);
  const [x0, top, x1, bottom] = it.bbox;
  const hl = getComputedStyle($('hlInk'));
  g.strokeStyle = hl.color; g.lineWidth = 1.5 * dpr; g.fillStyle = hl.backgroundColor; g.globalAlpha = 1;
  const pad = 3 * r.scale;
  g.globalAlpha = 0.55; g.fillRect(x0 * r.scale - pad, top * r.scale - pad, (x1 - x0) * r.scale + 2 * pad, (bottom - top) * r.scale + 2 * pad); g.globalAlpha = 1;
  g.strokeRect(x0 * r.scale - pad, top * r.scale - pad, (x1 - x0) * r.scale + 2 * pad, (bottom - top) * r.scale + 2 * pad);
  $('previewCap').textContent = `第 ${it.page} 頁：框起來的是 pdfctx 記下的位置（${KIND[it.kind] || it.kind}）。`;
  for (const x of document.querySelectorAll('.demo-item.now')) x.classList.remove('now');
  li.classList.add('now');
  if (!wide) box.scrollIntoView({ block: 'nearest', behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' });
}

$('file').addEventListener('change', async (e) => {
  const f = e.target.files[0]; if (!f) return;
  currentSample = null;
  if (f.size > 60 * 1024 * 1024) { showErr('檔案超過 60 MB，原型先不處理（瀏覽器記憶體可能不夠）。'); return; }
  await openFile(f.name, new Uint8Array(await f.arrayBuffer()));
  e.target.value = '';
});
$('btnSampleA').addEventListener('click', () => loadSample('northwind'));
$('btnSampleB').addEventListener('click', () => loadSample('fedreg'));
const q = $('q');
let composing = false;
q.addEventListener('compositionstart', () => { composing = true; });
q.addEventListener('compositionend', () => { composing = false; });
q.addEventListener('input', () => { $('btnAsk').disabled = !q.value.trim() || !doc; });
q.addEventListener('keydown', (e) => { if (e.key === 'Enter' && !composing && !e.isComposing) { e.preventDefault(); ask(); } });
$('btnAsk').addEventListener('click', ask);
$('budget').addEventListener('change', () => { if (packData) ask(); else if (!doc) status('上限已設定；先選一份文件或載入範例。'); else status('上限已設定；打一個問題後按「找證據」。'); });
$('withNote').addEventListener('change', updatePack);
$('btnCopy').addEventListener('click', async () => {
  try { await navigator.clipboard.writeText($('out').value); $('copied').textContent = '已複製，貼到 ChatGPT、Claude 或 Gemini 的對話框就好。'; }
  catch { $('out').select(); $('copied').textContent = '瀏覽器不讓網頁直接複製：已幫你選取全文，請按 Ctrl＋C（Mac 按 ⌘＋C）。'; }
});
$('btnDl').addEventListener('click', () => {
  const blob = new Blob([$('out').value], { type: 'text/markdown;charset=utf-8' });
  const a = document.createElement('a'); a.href = URL.createObjectURL(blob);
  a.download = 'evidence-pack-' + doc.name.replace(/\.[^.]+$/, '').replace(/[^\w.-]+/g, '_').slice(0, 40) + '.md';
  document.body.append(a); a.click(); a.remove(); setTimeout(() => URL.revokeObjectURL(a.href), 1000);
});
const drop = $('drop');
drop.addEventListener('dragover', (e) => { e.preventDefault(); drop.classList.add('over'); });
drop.addEventListener('dragleave', () => drop.classList.remove('over'));
drop.addEventListener('drop', async (e) => { e.preventDefault(); drop.classList.remove('over'); const f = e.dataTransfer.files[0]; if (f) { currentSample = null; await openFile(f.name, new Uint8Array(await f.arrayBuffer())); } });

setStage('empty');
window.__qaReady = engine().catch((e) => { showErr('引擎載入失敗：' + e.message + '。請重新整理頁面。'); });
window.__pack = () => packData;
