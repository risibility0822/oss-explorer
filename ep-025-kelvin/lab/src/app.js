import { plan as makePlan, build, DEFAULTS } from './case.js';
import { makeView } from './view.js';
const $ = id => document.getElementById(id), here = new URL('app/', location.href).href;
const css = k => { const e = $('kc-colors').querySelector(`[data-c=${k}]`); return getComputedStyle(e).color; };
const w = new Worker(here + 'worker.js'), wait = new Map(); let seq = 0;
w.onmessage = ({ data }) => { const p = wait.get(data.n); wait.delete(data.n); data.err ? p[1](new Error(data.err)) : p[0](data); };
w.onerror = () => { for (const p of wait.values()) p[1](new Error('WORKER')); wait.clear(); };
const ask = (cmd, a = {}) => new Promise((ok, no) => { wait.set(++seq, [ok, no]); w.postMessage({ n: seq, cmd, ...a }); });
const KC = window.KC = { busy: true, pl: null, plan: null, res: null, name: '' };
const say = (t, k = '') => { $('kc-say').textContent = t; $('kc-say').dataset.k = k; };
const el = (tag, props = {}, ...kids) => { const e = Object.assign(document.createElement(tag), props); e.append(...kids); return e; };
const opt = () => ({ shape: $('kc-shape').value, gap: +$('kc-gap').value, wall: +$('kc-wall').value, vents: $('kc-vents').checked });
const lock = v => { for (const b of document.querySelectorAll('.kc-dl')) b.disabled = v; $('kc-lift').disabled = $('kc-home').disabled = !KC.plan; };
let view, token = 0;

const WHY = [
  [/NO_OUTLINE/, '這塊板子沒有封閉的外框。回 KiCad 把 Edge.Cuts 圖層的線接起來再存檔。'],
  [/newer KiCad|format \d+/, '這個檔案是更新版的 KiCad 存的，Kelvin 還讀不懂。'],
  [/LOAD|WORKER/, '引擎沒有載入成功，重新整理頁面再試。'],
  [/KELVIN_CRASH/, 'Kelvin 讀這個檔案時當掉了。試試在 KiCad 重新存檔。'],
];
const explain = e => WHY.find(([re]) => re.test(e.message))?.[1] ?? `讀不懂這個檔案：${e.message.slice(0, 120)}`;

async function load(bytes, name) {
  const my = ++token; KC.busy = true; lock(true); say('Kelvin 正在讀板子…');
  try {
    const text = new TextDecoder().decode(bytes.slice(0, 400));
    if (!/\(kicad_pcb/.test(text)) throw Object.assign(new Error('x'), { say: /^PCBNEW-BOARD/.test(text) ? '這是 KiCad 4 以前的舊格式，先用新版 KiCad 開啟再另存。' : /kicad_sch|kicad_pro|"board"/.test(text) ? '這是線路圖或專案檔。要放的是同一個資料夾裡的 .kicad_pcb。' : '這不是 KiCad 的板子檔。副檔名應該是 .kicad_pcb。' });
    const { ok: board, ms } = await ask('read', { bytes }); if (my !== token) return;
    KC.pl = makePlan(board); KC.name = name.replace(/\.kicad_pcb$/i, ''); KC.readMs = ms; list(); await rebuild();
  } catch (e) { if (my !== token) return; KC.pl = KC.plan = KC.res = null; $('kc-set').hidden = true; $('kc-facts').textContent = ''; $('kc-notes').replaceChildren(); $('kc-stage').dataset.wait = '1'; say(e.say ?? explain(e), 'bad'); KC.busy = false; }
}
let again = false, building = false;
async function rebuild() {
  if (!KC.pl) return; if (building) { again = true; return; } building = true; KC.busy = true; lock(true); const my = token; $('kc-stage').dataset.busy = '1';
  try {
    do {
      again = false; say('Sculta 正在做外殼…'); const pl = KC.pl, p = build(pl, opt()), { ok, ms } = await ask('build', { plan: p });
      if (my !== token || again) continue; KC.plan = p; KC.res = ok; KC.buildMs = ms; view ??= makeView($('kc-cv'), { shell: css('shell'), line: css('line'), pcb: css('pcb'), part: css('part'), conn: css('conn') }); delete $('kc-stage').dataset.wait; view.set(ok.mesh, pl, p); report();
    } while (again);
  } catch (e) { if (my === token) { KC.plan = KC.res = null; say('這組設定做不出封閉的外殼。改一下牆厚、間隙，或換成方盒。', 'bad'); KC.last = e.message; } }
  building = false; delete $('kc-stage').dataset.busy; if (my !== token) return rebuild(); KC.busy = false;
}
function report() {
  const { plan: p, res: r, pl } = KC, bad = r.solid.some(s => !s.watertight || s.bad || s.pieces !== 1), hit = [...new Set(r.hit.map(h => h.id))], bx = r.solid.map(s => s.bbox), dim = [0, 1, 2].map(i => Math.max(...bx.map(b => b[1][i])) - Math.min(...bx.map(b => b[0][i])));
  if (bad) say('外殼有破面或斷成兩塊，先別印。換成方盒通常會好。', 'bad'); else if (hit.length) say(`外殼做好了，但有 ${hit.length} 個零件會卡到`, 'warn'); else say('做好了，照估計沒查到零件卡到');
  $('kc-facts').textContent = `外殼 ${dim.map(v => v.toFixed(1)).join(' × ')} 公釐；板子 ${pl.size.map(v => v.toFixed(1)).join(' × ')}，厚 ${pl.t}`;
  const screw = `螺絲：${p.shop.join('；')}，從底下往上鎖（M 後面是粗細，× 後面是長度）`, n = []; if (hit.length) n.push(`會卡到：${hit.join('、')}。關掉旁邊的開口或固定孔，或改零件高度試試。`); n.push(...p.notes.map(x => x + '。')); if (pl.extraOutlines) n.push('檔案裡有好幾塊板子，只做最大的那塊。'); n.push(screw);
  $('kc-notes').replaceChildren(...n.map(t => el('li', { textContent: t }))); lock(bad);
}
const num = (v, min, max, step, label, on) => { const i = el('input', { type: 'number', value: +(+v).toFixed(2), min, max, step }); i.setAttribute('aria-label', label); i.onchange = () => { const x = Math.min(max, Math.max(min, +i.value || min)); i.value = x; on(x); rebuild(); }; return i; };
const where = (q, pl) => (q[1] > pl.size[1] / 6 ? '後' : q[1] < -pl.size[1] / 6 ? '前' : '中') + (q[0] > pl.size[0] / 6 ? '右' : q[0] < -pl.size[0] / 6 ? '左' : '間');
const fold = (ul, keep = 7) => { const x = [...ul.children].slice(keep); if (x.length < 2) return; for (const e of x) e.hidden = true; const b = el('button', { type: 'button', className: 'demo-btn', textContent: `再顯示 ${x.length} 項` }); b.onclick = () => { for (const e of x) e.hidden = false; b.parentElement.remove(); x[0].querySelector('input')?.focus(); }; ul.append(el('li', {}, b)); };
function list() {
  const pl = KC.pl, tick = (o, label) => { const c = el('input', { type: 'checkbox', checked: o.on }); c.onchange = () => { o.on = c.checked; rebuild(); }; return el('label', { className: 'demo-chk' }, c, label); }, li = (...k) => el('li', {}, ...k);
  $('kc-set').hidden = false;
  $('kc-open').replaceChildren(...pl.openings.map(o => li(tick(o, `${o.id}（${o.side}側）`), el('span', { className: 'kc-n' }, '寬', num(o.w, 2, 80, 0.5, `${o.id} 開口寬度`, v => { o.w = v; }), '高', num(o.z1 - o.z0, 1, 40, 0.5, `${o.id} 開口高度`, v => { const c = (o.z0 + o.z1) / 2; if (o.z0 > -0.3) o.z1 = o.z0 + v; else { o.z0 = c - v / 2; o.z1 = c + v / 2; } })))));
  if (!pl.openings.length) $('kc-open').append(li('板邊沒有找到接頭'));
  $('kc-hole').replaceChildren(...pl.holes.map(h => li(tick(h, `${pl.holes.filter(x => x.ref === h.ref).length > 1 || !h.ref ? where(h.at, pl) + '固定孔' : h.ref}，孔徑 ${h.d.toFixed(1)}`))), ...pl.tops.map(t => li(tick(t, `${t.id} 上方開${t.kind}孔`), el('span', { className: 'kc-n' }, '直徑', num(t.d, 1, 20, 0.5, `${t.id} 孔直徑`, v => { t.d = v; })))));
  if (!pl.holes.length && !pl.tops.length) $('kc-hole').append(li('沒有固定孔，也沒有按鈕和燈'));
  fold($('kc-open')); fold($('kc-hole'));
  const tall = [...pl.parts].filter(p => !/^(R|C)_\d{4}/.test(p.lib)).sort((a, b) => b.ask - a.ask || b.h - a.h);
  $('kc-tall').replaceChildren(...tall.map(p => li(el('span', { className: 'kc-id' }, el('b', { textContent: p.id }), `${p.back ? '（背面）' : ''} ${p.why}`), el('span', { className: 'kc-n' }, num(p.h, 0.3, 80, 0.1, `${p.id} 高度`, v => { p.h = v; p.why = '你填的'; }), '公釐'))));
  $('kc-tall').prepend(li(el('span', { className: 'kc-id' }, el('b', { textContent: '板子厚度' }), pl.tFile ? ' 先用一般厚度' : ' 檔案寫的'), el('span', { className: 'kc-n' }, num(pl.t, 0.4, 8, 0.1, '板子厚度', v => { pl.t = v; }), '公釐')));
  fold($('kc-tall'), Math.max(6, tall.filter(p => p.ask).length + 3));
}
for (const id of ['kc-shape', 'kc-gap', 'kc-wall', 'kc-vents']) $(id).onchange = rebuild;
$('kc-lift').oninput = e => view?.open(e.target.value / 100);
$('kc-home').onclick = () => view?.home();
$('kc-file').onchange = async e => { const f = e.target.files[0]; e.target.value = ''; if (f) take(f); };
const take = async f => { document.querySelectorAll('[data-eg]').forEach(b => b.removeAttribute('aria-pressed')); if (f.size > 40e6) return say('檔案超過 40 MB，這個原型吃不下。', 'bad'); await ready; load(await f.arrayBuffer(), f.name); };
const D = $('demo'); for (const t of ['dragenter', 'dragover']) D.addEventListener(t, e => { e.preventDefault(); D.dataset.drop = ''; }); for (const t of ['dragleave', 'drop']) D.addEventListener(t, e => { e.preventDefault(); if (t === 'drop' || !D.contains(e.relatedTarget)) delete D.dataset.drop; }); D.addEventListener('drop', e => { const f = [...e.dataTransfer.files]; const k = f.find(x => /\.kicad_pcb$/i.test(x.name)) ?? f[0]; if (k) take(k); });
for (const b of document.querySelectorAll('[data-eg]')) b.onclick = async () => { document.querySelectorAll('[data-eg]').forEach(x => x.setAttribute('aria-pressed', x === b)); const my = ++token; KC.busy = true; lock(true); say('正在下載範例…'); try { await ready; const r = await fetch(`${here}boards/${b.dataset.eg}.kicad_pcb`); if (!r.ok) throw 0; const d = await r.arrayBuffer(); if (my === token) load(d, b.dataset.eg + '.kicad_pcb'); } catch { if (my === token) { say('範例沒有下載成功，再點一次。', 'bad'); KC.busy = false; } } };
for (const b of document.querySelectorAll('.kc-dl')) b.onclick = async () => {
  if (!KC.plan) return; KC.busy = true; const f = b.dataset.fmt; try { const { ok } = await ask('export', { plan: KC.plan, format: f }); const a = el('a', { href: URL.createObjectURL(new Blob([ok])), download: `${KC.name}-case.${f}` }); document.body.append(a); a.click(); a.remove(); setTimeout(() => URL.revokeObjectURL(a.href), 4e3); } catch (e) { say('存檔失敗：' + e.message.slice(0, 80), 'bad'); } KC.busy = false; };
KC.view = () => view?.state(); KC.DEFAULTS = DEFAULTS;
const ready = ask('load', { kelvin: here + 'kelvin.wasm', sculta: here + 'sculta.wasm' }).then(() => true, e => { say(explain(e), 'bad'); KC.busy = false; throw e; });
window.__qaReady = ready.then(async () => { const b = document.querySelector('[data-eg]'); if (KC.pl || token) return; b.click(); while (KC.busy) await new Promise(r => setTimeout(r, 60)); }).catch(() => {});
