import { SAMPLES } from './samples.mjs'; import { read, csv } from './table.mjs'; import { makeMap } from './map.mjs'; import { CODES } from './places.mjs';
const $ = id => document.getElementById(id), base = new URL('.', document.currentScript?.src || location.href), SIZES = __SIZES__;
const el = (t, a = {}, ...k) => { const e = document.createElement(t); for (const [n, v] of Object.entries(a)) n in e && n !== 'list' ? e[n] = v : e.setAttribute(n, v); e.append(...k); return e; };
const region = new Intl.DisplayNames(['zh-Hant'], { type: 'region' }), land = cc => { try { return cc ? region.of(cc.toUpperCase()) : ''; } catch { return cc; } };
const LIGHT = { ok: ['●', '可以直接用', '確定'], look: ['▲', '請看一眼', '請確認'], bad: ['■', '可能不對', '可能不對'], none: ['○', '找不到', '找不到'], pick: ['✓', '你確認過', '你確認的'], skip: ['–', '不要', '不要'] };
const ORDER = { bad: 0, none: 1, look: 2, pick: 3, ok: 4, skip: 5 }, SHOW = innerWidth < 860 ? 10 : 120;
let T = null, R = [], open = -1, filter = '', name = '我的清單', sample = false, stale = false, limit = SHOW, worker, ready = false, job = 0, busy = false, src = '', waitOne = null;
const map = makeMap($('gz-map'), $('gz-ink'), i => { open = i; filter = ''; limit = Math.max(limit, R.length); render(); const li = document.querySelector(`#gz-list [data-i="${i}"]`); li?.scrollIntoView({ block: 'nearest' }); });
const say = (t, k = '') => { $('gz-say').textContent = t; $('gz-say').dataset.k = k; };
const light = r => r.skip ? 'skip' : r.pick != null ? 'pick' : r.s, hit = r => r.hits[r.pick ?? 0], gives = r => ['ok', 'look', 'pick'].includes(light(r));
const place = i => T.rows[i][T.place], label = h => h.zh && h.zh !== h.n ? `${h.zh}（${h.n}）` : h.n, where = h => [h.ty === 'state' ? land(h.cc) + '的州省' : h.ty === 'country' ? '國家' : h.st, h.ty === 'country' || h.ty === 'state' ? '' : land(h.cc)].filter(Boolean).join('，');
const deg = h => `${Math.abs(h.y).toFixed(2)}°${h.y < 0 ? 'S' : 'N'} ${Math.abs(h.x).toFixed(2)}°${h.x < 0 ? 'W' : 'E'}`;
function engine() {
  if (worker) return worker; worker = new Worker(new URL('worker.js', base));
  worker.onmessage = ({ data: m }) => {
    if (m.type === 'progress') { $('gz-bar').hidden = false; $('gz-bar').value = m.p; say(`第一次使用，正在下載地名資料… ${Math.round(m.p * 100)}%`); }
    else if (m.type === 'ready') { ready = true; $('gz-bar').hidden = true; if (busy) say('地名資料好了，正在查…'); }
    else if (m.type === 'error') { $('gz-bar').hidden = true; if (waitOne?.id === m.id) { waitOne.no(m.message); waitOne = null; } busy = false; lock(); say(`沒有查成：${m.message}。檢查網路後再按一次「查座標」。`, 'bad'); if (!ready) { worker.terminate(); worker = null; } }
    else if (m.type === 'part') { if (waitOne?.id === m.id) { waitOne.ok(m.out[0]); waitOne = null; return; } if (m.id !== job) return; R.push(...m.out); if (!m.end) say(`查了 ${m.done} / ${T.rows.length} 列…`); else { busy = false; done(m.ms); } }
  };
  worker.onerror = () => { busy = false; lock(); say('這個瀏覽器開不了查詢引擎，請換新版的 Chrome、Edge、Firefox 或 Safari。', 'bad'); }; return worker;
}
function parse(asFile) {
  const text = $('gz-in').value; if (!text.trim()) { T = null; R = []; $('gz-cols').hidden = true; render(); say('先貼上地名，一行一個；也可以貼整張表格。', 'warn'); return false; }
  const t = read(text, asFile); if (T && T.src === text) { t.place = T.place; t.country = T.country; } t.src = text; T = t;
  if (!T.rows.length) { R = []; render(); say('只有標題列，沒有資料。', 'warn'); return false; }
  if (T.rows.length > 20000) { R = []; T = null; render(); say('一次最多 20,000 列，請分批貼。', 'bad'); return false; } return true;
}
function cols() {
  $('gz-cols').hidden = T.head.length < 2; for (const [id, v, none] of [['gz-place', T.place], ['gz-country', T.country, '沒有']]) { const s = $(id); s.replaceChildren(...(none ? [el('option', { value: -1, textContent: none })] : []), ...T.head.map((h, i) => el('option', { value: i, textContent: h }))); s.value = v; }
}
function go(asFile = false, saved = null) {
  if (!parse(asFile)) return; cols(); R = []; rows = new Map(); open = -1; filter = ''; limit = SHOW; src = $('gz-in').value; stale = false; $('gz-go').dataset.stale = '';
  if (saved) { R = structuredClone(saved); busy = false; job++; done(); return; }
  busy = true; lock(); render(); say(ready ? '正在查…' : '準備地名資料…');
  engine().postMessage({ type: 'solve', id: ++job, home: $('gz-home').value, sizes: SIZES, rows: T.rows.map(r => ({ place: r[T.place], country: T.country >= 0 ? r[T.country] : '' })) });
}
const one = (p, home) => new Promise((ok, no) => { const id = -(++one.n); waitOne = { id, ok, no }; engine().postMessage({ type: 'solve', id, home, sizes: SIZES, rows: [{ place: p, country: '' }] }); }); one.n = 0;
let took = '';
function done(ms) { took = ms ? `這次查詢花了 ${ms < 1000 ? Math.max(1, Math.round(ms)) + ' 毫秒' : (ms / 1000).toFixed(1) + ' 秒'}。` : ''; lock(); render(); }
function tell() { if (busy || !R.length) return; if (stale) return say($('gz-in').value.trim() ? '清單改過了，按「查座標」更新。' : '貼上地名，一行一個，再按「查座標」。', 'warn'); const c = count(), got = R.filter(gives).length, rest = [c.bad && `${c.bad} 列可能不對`, c.none && `${c.none} 列找不到`].filter(Boolean).join('，'); $('gz-took').textContent = took; say(`${sample ? '範例 ' : ''}${R.length} 列：${got === R.length ? '全部' : got + ' 列'}有座標${c.look ? `（${c.look} 列請看一眼）` : ''}${rest ? '，' + rest : ''}`); }
const count = () => R.reduce((a, r) => (a[light(r)] = (a[light(r)] || 0) + 1, a), {});
function lock() { $('gz-go').disabled = busy; const none = busy || stale || !R.some(gives); document.querySelectorAll('.gz-take').forEach(b => b.disabled = none); }
function set(i, f) { Object.assign(R[i], f); render(); }
function detail(i) {
  const r = R[i], box = el('div', { className: 'gz-more' });
  if (r.hits.length) box.append(el('p', { textContent: '是哪一個？' }), el('div', { className: 'gz-cand' }, ...r.hits.slice(0, r.all ? 10 : 4).map((h, k) => { const b = el('button', { type: 'button', className: 'demo-btn', onclick: () => { open = -1; set(i, { pick: k, skip: false }); } }, el('b', { textContent: label(h) }), el('span', { textContent: where(h) })); b.setAttribute('aria-pressed', String(r.pick === k)); return b; }), ...(r.hits.length > 4 && !r.all ? [el('button', { type: 'button', className: 'demo-btn', textContent: `再看 ${r.hits.length - 4} 個候選`, onclick: () => { r.all = true; rows.get(i).sig = ''; render(); } })] : [])));
  const inp = el('input', { type: 'text', value: place(i), ariaLabel: '換個寫法再查' }), msg = el('p', { className: 'demo-small' }); let ime = false;
  const again = async () => { if (!inp.value.trim()) return; msg.textContent = ready ? '查詢中…' : '第一次要先下載地名資料…'; try { const n = await one(inp.value, $('gz-home').value); T.rows[i][T.place] === undefined || (r.asked = inp.value); if (!n.hits.length) { msg.textContent = '還是找不到。試試英文名，或在後面加上國家。'; return; } Object.assign(r, n, { pick: n.s === 'ok' ? 0 : undefined, skip: false }); open = n.s === 'ok' ? -1 : i; render(); } catch (e) { msg.textContent = '沒有查成：' + e; } };
  inp.addEventListener('compositionstart', () => ime = true); inp.addEventListener('compositionend', () => setTimeout(() => ime = false)); inp.addEventListener('keydown', e => { if (e.key === 'Enter' && !ime && !e.isComposing) again(); });
  box.append(el('div', { className: 'gz-again' }, inp, el('button', { type: 'button', className: 'demo-btn', textContent: '再查', onclick: again }), el('button', { type: 'button', className: 'demo-btn', textContent: r.skip ? '還是要這列' : '不要這列', onclick: () => { open = -1; set(i, { skip: !r.skip }); } })), msg); return box;
}
// 每列的元素只建一次、之後就地更新，這樣點下去焦點不會跑掉
let rows = new Map();
function row(i) {
  const r = R[i], k = light(r), h = hit(r); let o = rows.get(i);
  if (!o) { const b = el('button', { type: 'button', className: 'gz-line', onclick: () => { open = open === i ? -1 : i; render(); } }), li = el('li', { className: 'gz-row' }, b); li.dataset.i = i; rows.set(i, o = { li, b }); }
  const why = k === 'pick' ? '' : k === 'skip' ? '不會匯出座標' : r.why, tail = k === 'bad' ? '，先不給座標' : '', sig = [k, r.pick, r.asked, r.hits.length, r.why].join('|');
  if (o.sig !== sig) {
    o.li.dataset.k = k; o.b.replaceChildren(el('i', { textContent: LIGHT[k][0], ariaHidden: 'true' }), el('b', { textContent: r.asked || place(i) }), el('span', { className: 'gz-hit', textContent: h ? `${label(h)}，${where(h)}` : '資料裡沒有這個地方' }), el('span', { className: 'gz-deg', textContent: h && gives(r) ? deg(h) : '' }), el('span', { className: 'gz-why', textContent: h ? why + tail : '' }));
    o.b.setAttribute('aria-label', `${LIGHT[k][1]}：${place(i)}${h ? '，' + label(h) + '，' + where(h) : ''}。${why}`);
  }
  o.b.setAttribute('aria-expanded', String(open === i));
  if (o.more && (open !== i || o.sig !== sig)) { o.more.remove(); o.more = null; } if (open === i && !o.more) { o.li.append(o.more = detail(i)); setTimeout(() => { const L = $('gz-list'); if (L.scrollHeight > L.clientHeight + 2) L.scrollTop += o.li.getBoundingClientRect().top - L.getBoundingClientRect().top; }, 0); } o.sig = sig; return o.li;
}
const same = (box, L) => { if (box.children.length !== L.length || L.some((x, i) => box.children[i] !== x)) box.replaceChildren(...L); };
const lamps = {};
function lamp(k, n) { const b = lamps[k] ??= el('button', { type: 'button', onclick: () => { filter = filter === k ? '' : k; limit = SHOW; render(); } }, el('i', { textContent: LIGHT[k][0], ariaHidden: 'true' }), el('span')); b.dataset.k = k; b.lastChild.textContent = `${LIGHT[k][1]} ${n}`; b.setAttribute('aria-pressed', String(filter === k)); return b; }
function render() {
  const c = count(); if (filter && !c[filter]) filter = '';
  const ids = R.map((_, i) => i).filter(i => !filter || light(R[i]) === filter).sort((a, b) => ORDER[R[a].s0 ??= light(R[a])] - ORDER[R[b].s0 ??= light(R[b])] || a - b);
  same($('gz-lights'), ['ok', 'look', 'bad', 'none', 'pick', 'skip'].filter(k => c[k]).map(k => lamp(k, c[k]))); same($('gz-list'), ids.slice(0, limit).map(row));
  $('gz-moreb').hidden = ids.length <= limit; $('gz-moreb').textContent = `再顯示 ${Math.min(SHOW * 5, ids.length - limit)} 列`; $('gz-res').hidden = !R.length;
  map.set(R.map((r, i) => ({ i, s: light(r), ...(hit(r) && gives(r) ? { x: hit(r).x, y: hit(r).y } : { x: null }), label: r.asked || place(i) })), open); $('gz-zoom').hidden = !map.zoomed(); lock(); tell();
}
const save = (blob, f) => { const a = el('a', { href: URL.createObjectURL(blob), download: f }); a.click(); setTimeout(() => URL.revokeObjectURL(a.href), 5000); };
// 使用者的表格已經有同名欄位時，改叫 lat_2、note_2…，不蓋掉原本的
const free = n => { const H = new Set(T.head.map(h => h.trim().toLowerCase())); let k = n, i = 2; while (H.has(k)) k = `${n}_${i++}`; return k; };
const fileName = x => `${name}-座標.${x}`, out = r => { const h = hit(r), g = gives(r); return [g ? h.y : '', g ? h.x : '', h && !r.skip ? h.n : '', h && !r.skip ? h.st : '', h && !r.skip ? h.cc : '', LIGHT[light(r)][2], light(r) === 'pick' ? '' : r.why]; };
$('gz-csv').onclick = () => save(new Blob([csv([[...T.head, ...['lat', 'lon', 'matched', 'region', 'country_code', 'status', 'note'].map(free)], ...T.rows.map((x, i) => [...x, ...out(R[i])])])], { type: 'text/csv;charset=utf-8' }), fileName('csv'));
$('gz-geo').onclick = () => save(new Blob([JSON.stringify({ type: 'FeatureCollection', attribution: 'GeoNames (https://www.geonames.org/), CC BY 4.0', features: T.rows.flatMap((x, i) => gives(R[i]) ? [{ type: 'Feature', geometry: { type: 'Point', coordinates: [hit(R[i]).x, hit(R[i]).y] }, properties: { ...Object.fromEntries(T.head.map((h, k) => [h, x[k]])), matched: hit(R[i]).n, country_code: hit(R[i]).cc, geonames_id: hit(R[i]).id, status: LIGHT[light(R[i])][2] } }] : []) })], { type: 'application/geo+json' }), fileName('geojson'));
$('gz-png').onclick = () => map.picture(1600, 820, '地名資料：GeoNames（CC BY 4.0）').toBlob(b => save(b, fileName('png')));
$('gz-copy').onclick = async e => { const t = [['lat', 'lon'], ...R.map(r => out(r).slice(0, 2))].map(r => r.join('\t')).join('\n'), b = e.currentTarget, old = '複製座標兩欄'; try { await navigator.clipboard.writeText(t); b.textContent = '複製好了，貼回試算表'; } catch { b.textContent = '瀏覽器不讓複製，請下載 CSV'; } setTimeout(() => b.textContent = old, 2500); };
$('gz-go').onclick = () => { sample = false; go(); if (innerWidth <= 860) $('gz-say').scrollIntoView({ block: 'start', behavior: 'smooth' }); };
$('gz-clear').onclick = () => { $('gz-in').value = ''; $('gz-in').dispatchEvent(new Event('input')); $('gz-in').focus(); }; $('gz-moreb').onclick = () => { limit += SHOW * 5; render(); };
$('gz-in').addEventListener('input', () => { stale = $('gz-in').value !== src; $('gz-go').dataset.stale = stale ? '1' : ''; if (stale) { name = '我的清單'; } lock(); tell(); document.querySelectorAll('[data-eg]').forEach(b => b.setAttribute('aria-pressed', 'false')); });
for (const [id, k] of [['gz-place', 'place'], ['gz-country', 'country']]) $(id).onchange = e => { T[k] = +e.target.value; go(); };
$('gz-home').append(...CODES.map(c => [c.toLowerCase(), region.of(c)]).sort((a, b) => a[1].localeCompare(b[1], 'zh-Hant')).map(([v, t]) => el('option', { value: v, textContent: t }))); $('gz-home').onchange = () => { if ($('gz-in').value.trim()) go(); };
$('gz-zoom').onclick = e => { const w = e.currentTarget.getAttribute('aria-pressed') !== 'true'; e.currentTarget.setAttribute('aria-pressed', String(w)); map.world(w); };
async function file(f) {
  if (!f) return; if (/\.(xlsx?|numbers|ods)$/i.test(f.name)) return say('Excel 檔請先「另存新檔」成 CSV，或直接複製儲存格貼上來。', 'bad'); if (f.size > 5e6) return say('檔案超過 5 MB，請分批。', 'bad');
  const buf = await f.arrayBuffer(); let t; try { t = new TextDecoder('utf-8', { fatal: true }).decode(buf); } catch { t = new TextDecoder('big5').decode(buf); if (/\uFFFD/.test(t)) return say('讀不懂這個檔案的文字編碼，請存成 UTF-8 的 CSV。', 'bad'); }
  if (/\0/.test(t)) return say('這不是文字檔。請給 CSV、TSV 或 TXT。', 'bad'); $('gz-in').value = t; $('gz-in').dispatchEvent(new Event('input')); name = f.name.replace(/\.[^.]+$/, ''); sample = false; go(/\.(csv|tsv)$/i.test(f.name));
}
$('gz-file').onchange = e => { file(e.target.files[0]); e.target.value = ''; };
$('demo').addEventListener('dragover', e => { e.preventDefault(); $('demo').dataset.drop = 1; }); $('demo').addEventListener('dragleave', () => delete $('demo').dataset.drop); $('demo').addEventListener('drop', e => { e.preventDefault(); delete $('demo').dataset.drop; file(e.dataTransfer.files[0]); });
let saved; const eg = k => { const s = SAMPLES[k]; name = s.file; $('gz-in').value = s.text; $('gz-home').value = ''; T = null; sample = true; go(false, saved?.[k]); document.querySelectorAll('[data-eg]').forEach(b => b.setAttribute('aria-pressed', String(b.dataset.eg === k))); };
document.querySelectorAll('[data-eg]').forEach(b => b.onclick = () => eg(b.dataset.eg));
window.__qaReady = fetch(new URL('sample.json', base)).then(r => r.json()).then(j => { saved = j; eg('messy'); }).catch(() => say('貼上地名，按「查座標」。'));
window.GZ = { get busy() { return busy || !!waitOne; }, get R() { return R; }, get T() { return T; }, light: i => light(R[i]), hit: i => hit(R[i]), at: i => map.at(i) };
