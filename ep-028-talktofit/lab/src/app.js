import { Matcher, splitLine, countSets, isHeading } from './match.js'
import { Studio, createPlayer, VERSION } from './studio.js'
{
const $ = (id) => document.getElementById(id), DATA = new URL('data', new URL('.', location.href)).href
const h = (tag, props = {}, ...kids) => { const e = Object.assign(document.createElement(tag), props); for (const k of kids) if (k != null) e.append(k); return e }
const esc = (s) => String(s).replace(/[&<>"']/g, (c) => `&#${c.charCodeAt(0)};`)
const EG = {
  gym: ['新手全身課表', '深蹲 3x10 40kg\n槓鈴臥推 3x8 30kg\n坐姿滑輪划船 3x12\n槓鈴羅馬尼亞硬舉 3x10 30kg\n啞鈴肩推 3x10\n棒式 3 組 30 秒'],
  home: ['在家不用器材', '徒手深蹲 3 組 15 下\n跪姿伏地挺身 3 組 8 下\n徒手後跨弓箭步 每邊 3 組 10 下\n橋式 3 組 15 下\n鳥狗 每邊 3 組 8 下\n側棒式 每邊 20 秒'],
  coach: ['教練傳來的英文課表', 'Day 1\nBench 3x8 60\nDB row 3x10/side\nIncline DB press 3x10\nFace pulls 3x15\nDay 2\nRDL 3x8 80kg\nLeg press 3x12\nHanging leg raise 3x10'],
}
const bad0 = { '槓鈴臥推 3x8 30kg#1': { bad: 'hips' } }     // 範例裡手肘外開會被槓鈴擋住，先示範另一個錯
const S = { title: '', rows: [], pick: {}, sample: '' }     // pick：每一行使用者改過的東西（動作、錯誤示範、角度）
let studio, matcher, catalog, run = 0, readyDone; const shots = new Map()
window.__qaReady = new Promise((r) => (readyDone = r))
const say = (t, bad = false, warn = '') => { $('mc-say').replaceChildren(t, ...(warn ? [h('span', { className: 'mc-warn', textContent: warn })] : [])); $('mc-say').dataset.k = bad ? 'bad' : '' }
const accent = () => { const c = h('canvas'); const g = c.getContext('2d'); $('demo').style.setProperty('--probe', 'x'); g.fillStyle = getComputedStyle($('mc-tint')).color; g.fillRect(0, 0, 1, 1); const [r, gg, b] = g.getImageData(0, 0, 1, 1).data; return (r << 16) | (gg << 8) | b }

function parse(text) {
  const seen = {}
  return text.split(/\r?\n/).map((raw) => raw.trim()).filter(Boolean).slice(0, 40).map((raw) => {
    if (isHeading(raw)) return { head: raw.replace(/^[#=【\s]+|[:：=】\s]+$/g, '') }
    const s = splitLine(raw), key = raw + '#' + (seen[raw] = (seen[raw] ?? 0) + 1), p = S.pick[key] ?? {}
    const m = matcher.find(s.name, s.dose, s.extra), id = p.id ?? m.best
    return { key, raw, name: s.name, dose: s.dose, sets: countSets(s.dose), id, x: matcher.byId.get(id), sure: !!p.id || m.sure, assume: p.id ? '' : m.assume, list: m.list, from: p.from, bad: p.bad }
  })
}
const stills = (x) => x.x.filter((m) => m[0] !== 'tempo')
const badOf = (r) => stills(r.x).find((m) => m[0] === r.bad) ?? stills(r.x)[0]
const shotKey = (r) => [r.id, badOf(r)?.[0], r.from?.join()].join('|')

function picks(r) {
  const seen = new Set(), opts = []
  for (const id of [r.id, ...r.list.map((c) => c.id)]) if (id && !seen.has(id)) { seen.add(id); opts.push(id) }
  return opts
}
const set = (r, change) => { S.pick[r.key] = { ...S.pick[r.key], ...change } }
function chooser(r) {
  const sel = h('select', { ariaLabel: `「${r.name}」是哪個動作` })
  if (!r.id) sel.append(h('option', { value: '', textContent: '選一個最像的…' }))
  for (const id of picks(r)) sel.append(h('option', { value: id, textContent: matcher.byId.get(id).zh, selected: id === r.id }))
  sel.append(h('option', { value: '?', textContent: '都不是，搜尋全部動作…' }))
  sel.onchange = () => { if (sel.value === '?') { openFind(r); sel.value = r.id ?? '' } else if (sel.value) { set(r, { id: sel.value, bad: undefined, from: undefined }); make(false) } }
  return sel
}
const pic = (label, cls) => h('div', { className: 'mc-pic ' + (cls ?? '') }, h('div', { className: 'mc-img' }), h('p', { className: 'mc-cap', textContent: label }))
function card(r, n) {
  if (r.head !== undefined) return h('h3', { className: 'mc-head', textContent: r.head })
  const el = h('article', { className: 'mc-card' }); r.el = el
  const info = h('div', { className: 'mc-info' }, h('p', { className: 'mc-name' }, h('b', { textContent: n + '. ' }), r.x ? r.x.zh : r.name))
  if (r.x) info.append(h('p', { className: 'mc-en', lang: 'en', textContent: r.x.en }))
  if (r.dose) info.append(h('p', { className: 'mc-dose', textContent: r.dose }))
  if (r.sets) info.append(h('p', { className: 'mc-sets', ariaLabel: `${r.sets} 組，做完一組勾一格` }, ...Array.from({ length: r.sets }, (_, i) => h('span', { textContent: i + 1 }))))
  if (r.x) info.append(h('p', { className: 'mc-mus', textContent: '練：' + r.x.m.slice(0, 3).map((m) => m[0]).join('、') }))
  el.append(info)
  if (!r.x) {
    el.classList.add('none'); info.append(h('p', { className: 'mc-ask', textContent: '找不到這個動作。選一個最像的，或搜尋全部。不選的話，印出來只有文字。' }), h('div', { className: 'mc-tools' }, chooser(r)))
    return el
  }
  const b = badOf(r), pics = h('div', { className: 'mc-pics' }, pic('開始'), pic('動作中'), pic('錯：' + b[2], 'bad'), pic('對', 'good'))
  el.append(pics)
  const tools = h('div', { className: 'mc-tools' })
  if (!r.sure) tools.append(h('p', { className: 'mc-ask', textContent: r.assume }))
  tools.append(chooser(r))
  const sel = h('select', { ariaLabel: '要示範哪個錯誤' }, ...stills(r.x).map((m) => h('option', { value: m[0], textContent: '常見錯誤：' + m[2], selected: m[0] === b[0] })))
  sel.onchange = () => { set(r, { bad: sel.value }); make(false) }
  const turn = h('button', { type: 'button', className: 'demo-btn', textContent: '轉角度' }); turn.onclick = () => openTurn(r, turn)
  tools.append(sel, turn); el.append(tools)
  return el
}
function fill(r, s) {
  const boxes = r.el.querySelectorAll('.mc-pic'), alt = [`${r.x.zh}：開始姿勢`, `${r.x.zh}：動作中間`, `${r.x.zh}的錯誤示範：${badOf(r)[2]}`, `${r.x.zh}：同一時間的正確姿勢`]
  ;[s.start, s.end, s.wrong, s.right].forEach((b, i) => { const box = boxes[i]; if (!b) { box.remove(); return } box.firstChild.replaceChildren(h('img', { src: b, alt: alt[i], width: 600, height: 680 })) })
  if (!s.end) { boxes[0].lastChild.textContent = '停在這個姿勢'; r.el.querySelector('.mc-pics').classList.add('three') }
  if (s.gap < 0.1) boxes[2].lastChild.append(h('small', { textContent: '差別很小，看圖不容易分' }))
}
const toURL = (b) => (b ? URL.createObjectURL(b) : null)
async function shotsOf(r) {
  const key = shotKey(r)
  if (!shots.has(key)) { const s = await studio.shoot(r.x, badOf(r), r.from); for (const k of ['start', 'end', 'wrong', 'right']) s[k] = toURL(s[k]); shots.set(key, s) }
  return shots.get(key)
}
async function make(scroll = true) {
  const id = ++run, text = $('mc-in').value
  S.title = $('mc-title').value.trim(); S.rows = parse(text)
  const real = S.rows.filter((r) => r.head === undefined), good = real.filter((r) => r.x)
  $('mc-paper').hidden = !real.length; $('mc-empty').hidden = !!real.length
  for (const b of ['mc-print', 'mc-html', 'mc-link']) $(b).disabled = true
  $('mc-ptitle').textContent = S.title || '我的課表'
  let n = 0; $('mc-list').replaceChildren(...S.rows.map((r) => { const e = card(r, r.head === undefined ? ++n : 0); if (n > 2 || (n === 2 && r.head !== undefined)) e.classList.add('mc-late'); return e }))
  if (scroll) $('mc-paper').classList.add('fold')
  $('mc-more').hidden = n < 3; $('mc-more').textContent = `展開全部 ${n} 個動作`
  if (!real.length) { say('先貼上課表，或點一個範例。'); $('mc-bar').hidden = true; return }
  $('mc-bar').hidden = false; $('mc-bar').max = good.length || 1; $('mc-bar').value = 0
  if (scroll && innerWidth < 861) $('mc-out').scrollIntoView({ block: 'start' })
  let done = 0, lost = 0
  for (const r of good) {
    say(`正在擺姿勢拍照：${done + 1}／${good.length}`)
    try { const s = await shotsOf(r); if (id !== run) return; fill(r, s) } catch (e) { if (id !== run) return; lost++; console.warn(e.message); r.el.querySelector('.mc-pics').replaceChildren(h('p', { className: 'mc-ask', textContent: '這個動作的檔案沒抓到。檢查網路，再按一次「做成小抄」。' })) }
    $('mc-bar').value = ++done
  }
  $('mc-bar').hidden = true
  const ask = good.filter((r) => !r.sure).length, none = real.length - good.length
  say([`${good.length} 個動作排好了。`, ask && `其中 ${ask} 個沒寫清楚，是我猜的，請看一眼。`].filter(Boolean).join(''), false, [none && `${none} 個找不到。`, lost && `${lost} 個沒拍成。`].filter(Boolean).join(''))
  for (const b of ['mc-print', 'mc-html', 'mc-link']) $(b).disabled = !good.length && b !== 'mc-link'
}

// —— 帶走 ——
const CSS = `*{box-sizing:border-box}body{margin:0;background:#fff;color:#1b1b1b;font:15px/1.5 system-ui,"Noto Sans TC","PingFang TC","Microsoft JhengHei",sans-serif}main{max-width:820px;margin:auto;padding:16px}h1{font-size:22px;margin:0 0 8px}h2{font-size:17px;margin:16px 0 4px;border-bottom:2px solid #1b1b1b;break-after:avoid}
article{display:grid;grid-template-columns:190px 1fr;gap:12px;padding:10px 0;border-bottom:1px solid #bbb;break-inside:avoid}article p{margin:0}.n{font-weight:800;font-size:17px;line-height:1.35}.e{font-size:12px;color:#555}.d{font-size:17px;font-weight:700;margin-top:4px!important}.s{display:flex;flex-wrap:wrap;gap:6px;margin-top:6px!important}.s label{display:inline-flex;align-items:center;justify-content:center;width:30px;height:30px;border:1.5px solid #1b1b1b;border-radius:4px;font-size:13px;position:relative}.s input{position:absolute;inset:0;opacity:0;margin:0;width:100%;height:100%}.s label:has(input:checked){background:#1b1b1b;color:#fff}.g{font-size:12px;color:#8a4b00}.m{font-size:13px;color:#444;margin-top:5px!important}
.p{display:grid;grid-template-columns:repeat(4,1fr);gap:6px}.p figure{margin:0;min-width:0}.p img{width:100%;height:auto;display:block;border:1px solid #ccc}.p figcaption{font-size:12.5px;line-height:1.35;text-align:center;margin-top:3px}.bad img{border:2px solid #b3261e}.bad figcaption{color:#b3261e;font-weight:700}.good img{border:2px solid #1c7a3f}.good figcaption{color:#1c7a3f;font-weight:700}
.v{overflow:hidden;border:1px solid #ccc;position:relative;aspect-ratio:220/249}.v img{border:0;animation:go var(--t) steps(var(--n)) infinite}@keyframes go{to{transform:translateY(-100%)}}footer{font-size:11.5px;color:#555;padding:10px 0}footer a{color:inherit}
@media(max-width:640px){article{grid-template-columns:1fr}.p{grid-template-columns:repeat(2,1fr)}.v{grid-column:1/-1;max-width:300px;width:100%;justify-self:center}}
@media(prefers-reduced-motion:reduce){.v img{animation:none}}
@page{size:A4;margin:11mm}@media print{main{padding:0;max-width:none}.scr{display:none!important}h1{font-size:18px;margin:0 0 1mm}article{grid-template-columns:1fr 114mm;padding:1.6mm 0}.p{grid-template-columns:repeat(4,27mm)!important;gap:2mm}.p figcaption{margin-top:1px;font-size:11.5px}footer{padding:1.5mm 0 0;font-size:10px}.s label{width:7mm;height:7mm}.s label:has(input:checked){background:none;color:inherit}}`
const CREDIT = `<footer>動作與人體：<a href="https://github.com/cihataykas/talktofit-3d-exercises">TalktoFit 3D Exercises</a>（MIT，© 2026 Mustafa Cihat Aykaş）；健身器材：<a href="https://github.com/devteamdrew/gym3d">gym3d</a>（MIT，© 2026 devteamdrew）。用「動作小抄」做的。圖是電腦算的示範，不是醫療建議；會痛就停。</footer>`
const toData = async (u) => { const b = await (await fetch(u)).blob(); return new Promise((ok) => { const f = new FileReader(); f.onload = () => ok(f.result); f.readAsDataURL(b) }) }
/** move：每張卡多一格會動的畫面（離線檔用；列印不用）。 */
async function sheet(move, step) {
  let n = 0, body = ''
  for (const r of S.rows) {
    if (r.head !== undefined) { body += `<h2>${esc(r.head)}</h2>`; continue }
    n++; step?.(n)
    let pics = ''
    if (r.x && shots.has(shotKey(r))) {
      const s = shots.get(shotKey(r)), b = badOf(r), img = async (u, cls, cap) => (u ? `<figure class="${cls}"><img src="${move ? await toData(u) : u}" alt="${esc(r.x.zh + ' ' + cap)}" width="600" height="680"><figcaption>${esc(cap)}</figcaption></figure>` : '')
      if (move) { const a = await studio.strip(r.x, r.from); pics += `<div class="v scr" style="--t:${a.seconds.toFixed(2)}s;--n:${a.n}"><img src="${a.src}" alt="${esc(r.x.zh)}，連續動作"></div>` }
      pics += await img(s.start, '', s.end ? '開始' : '停在這個姿勢') + await img(s.end, '', '動作中') + await img(s.wrong, 'bad', '✕ ' + b[2]) + await img(s.right, 'good', '○ 對')
    }
    body += `<article><div><p class="n">${n}. ${esc(r.x ? r.x.zh : r.name)}</p>${r.x ? `<p class="e">${esc(r.x.en)}</p>` : ''}${r.x && !r.sure ? `<p class="g">課表寫「${esc(r.name)}」，動作是猜的</p>` : ''}${r.dose ? `<p class="d">${esc(r.dose)}</p>` : ''}${r.sets ? `<p class="s">${Array.from({ length: r.sets }, (_, i) => `<label><input type="checkbox" aria-label="第 ${i + 1} 組">${i + 1}</label>`).join('')}</p>` : ''}${r.x ? `<p class="m">練：${r.x.m.slice(0, 3).map((m) => m[0]).join('、')}</p>` : ''}</div><div class="p">${pics}</div></article>`
  }
  return `<main><h1>${esc(S.title || '我的課表')}</h1>${body}${CREDIT}</main>`
}
$('mc-print').onclick = async () => {
  const html = await sheet(false)
  $('mc-frame')?.remove()
  const f = h('iframe', { id: 'mc-frame', title: '列印用', ariaHidden: 'true', tabIndex: -1 }); f.style.cssText = 'position:fixed;right:0;bottom:0;width:0;height:0;border:0'
  f.srcdoc = `<!DOCTYPE html><html lang="zh-Hant"><head><meta charset="utf-8"><title>${esc(S.title || '我的課表')}</title><style>${CSS}</style></head><body>${html}</body></html>`
  document.body.append(f); await new Promise((r) => (f.onload = r))
  await Promise.all([...f.contentDocument.images].map((i) => i.decode().catch(() => {})))
  say('列印視窗開了。想存檔就選「另存為 PDF」。'); f.contentWindow.focus(); f.contentWindow.print()
}
$('mc-html').onclick = async () => {
  const btn = $('mc-html'), at = run; btn.disabled = true
  try {
    const body = await sheet(true, (n) => say(`正在錄連續動作：第 ${n} 個`))
    if (at !== run) return
    const lic = 'TalktoFit 3D Exercises：MIT License, Copyright (c) 2026 Mustafa Cihat Aykaş。gym3d：MIT License, Copyright (c) 2026 devteamdrew。全文 https://opensource.org/license/mit'
    const doc = `<!DOCTYPE html>\n<!-- ${lic} -->\n<html lang="zh-Hant"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>${esc(S.title || '我的課表')}</title><style>${CSS}</style></head><body>${body}</body></html>`
    const blob = new Blob([doc], { type: 'text/html' }), a = h('a', { href: URL.createObjectURL(blob), download: (S.title || '我的課表').replace(/[\\/:*?"<>|]/g, ' ').trim() + '.html' })
    document.body.append(a); a.click(); a.remove(); setTimeout(() => URL.revokeObjectURL(a.href), 60000)
    say(`存好了，${(blob.size / 1e6).toFixed(1)} MB。傳到手機，沒網路也看得到動作。`)
  } catch (e) { say('沒存成功：' + e.message, true) } finally { btn.disabled = false }
}
const pack = (o) => btoa(String.fromCharCode(...new TextEncoder().encode(JSON.stringify(o)))).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '')
const unpackLink = (s) => JSON.parse(new TextDecoder().decode(Uint8Array.from(atob(s.replace(/-/g, '+').replace(/_/g, '/')), (c) => c.charCodeAt(0))))
$('mc-link').onclick = async () => {
  const keys = new Set(S.rows.map((r) => r.key)), k = Object.fromEntries(Object.entries(S.pick).filter(([a]) => keys.has(a)))
  const url = location.href.split('#')[0] + '#p=' + pack({ t: S.title, x: $('mc-in').value, k })
  try { await navigator.clipboard.writeText(url); say('連結複製好了。課表寫在網址裡，沒有存到任何伺服器。') } catch { history.replaceState(null, '', url); say('連結放進網址列了，請從那裡複製。') }
}

// —— 轉角度 ——
const TURN = '按住拖動可以轉。青綠色是用力的肌肉。'
let live, turning, back
const press = (list, on) => list.forEach((b) => b.setAttribute('aria-pressed', String(b === on)))
async function openTurn(r, from) {
  turning = r; back = from; $('mc-turn').showModal(); $('mc-tname').textContent = r.x.zh; $('mc-tsay').textContent = '載入中…'
  try {
    live ??= createPlayer($('mc-live'), DATA, { accent: accent(), background: 0xffffff })
    await live.load(r.id, 'male', r.x.m.map((m) => m[1])); live.controls.autoRotate = false; live.play()
    if (r.from) { const v = live.home; live.look({ ...v, from: v.from.clone().set(...r.from).normalize() }) }
    $('mc-tsay').textContent = TURN
    const all = [h('button', { type: 'button', className: 'demo-btn', textContent: '正確動作' }), ...r.x.x.map((m) => h('button', { type: 'button', className: 'demo-btn', textContent: '錯：' + m[2] }))]
    all.forEach((b, i) => (b.onclick = () => { press(all, b); $('mc-tsay').textContent = i ? '紅色是做錯的地方。要重拍，請先切回「正確動作」。' : TURN; live.compare(i ? { id: r.x.x[i - 1][0], region: r.x.x[i - 1][1] } : null); $('mc-use').disabled = i > 0 }))
    press(all, all[0]); $('mc-use').disabled = false; $('mc-forms').replaceChildren(...all)
  } catch (e) { $('mc-tsay').textContent = '沒載入成功，關掉再試一次。'; console.warn(e.message) }
}
$('mc-slow').onclick = () => { if (!live) return; const on = live.speed === 1; live.speed = on ? 0.35 : 1; $('mc-slow').setAttribute('aria-pressed', String(on)) }
$('mc-use').onclick = () => { const v = live.camera.position.clone().sub(live.controls.target).normalize(); set(turning, { from: [v.x, v.y, v.z].map((c) => +c.toFixed(3)) }); $('mc-turn').close(); make(false) }
$('mc-turn').onclose = () => { live?.pause(); back?.isConnected && back.focus() }

// —— 搜尋全部動作 ——
let finding
function openFind(r) { finding = r; $('mc-q').value = r.name; list(); $('mc-find').showModal(); $('mc-q').focus() }
function list() {
  const q = $('mc-q').value.trim().toLowerCase(), hit = catalog.filter((x) => !q || x.zh.toLowerCase().includes(q) || x.en.toLowerCase().includes(q) || x.m.some((m) => m[0].includes(q)))
  const near = hit.length ? hit : matcher.find(q).list.filter((c) => c.s > 0.25).map((c) => matcher.byId.get(c.id))
  $('mc-count').textContent = hit.length ? `找到 ${hit.length} 個動作，點一個換上` : near.length ? '沒有一樣的，這些最接近：' : '找不到。試試動作名、英文名或肌肉，例如：闊背'
  $('mc-hits').replaceChildren(...near.map((x) => { const b = h('button', { type: 'button' }, x.zh, h('span', { lang: 'en', textContent: x.en })); b.onclick = () => { set(finding, { id: x.id, bad: undefined, from: undefined }); $('mc-find').close(); make(false) }; return h('li', {}, b) }))
}
$('mc-q').oninput = (e) => { if (!e.isComposing) list() }; $('mc-q').addEventListener('compositionend', list)
for (const d of ['mc-turn', 'mc-find']) $(d).querySelector('[data-x]').onclick = () => $(d).close()

// —— 輸入 ——
const eg = [...document.querySelectorAll('[data-eg]')]
const load = (k, scroll) => { S.pick = k === 'gym' ? structuredClone(bad0) : {}; S.sample = k; $('mc-title').value = EG[k][0]; $('mc-in').value = EG[k][1]; press(eg, eg.find((b) => b.dataset.eg === k)); return make(scroll) }
eg.forEach((b) => (b.onclick = () => load(b.dataset.eg, true)))
$('mc-in').addEventListener('input', () => { press(eg, null); if (S.sample && $('mc-title').value === EG[S.sample][0]) $('mc-title').value = ''; S.sample = '' })
$('mc-more').onclick = () => { $('mc-paper').classList.remove('fold'); $('mc-more').hidden = true }
$('mc-go').onclick = () => make(true)
$('mc-clear').onclick = () => { S.pick = {}; $('mc-in').value = ''; $('mc-title').value = ''; press(eg, null); make(false); $('mc-in').focus() }
;(async () => {
  try {
    if (typeof DecompressionStream === 'undefined') throw new Error('瀏覽器太舊，請更新到 2023 年之後的版本')
    const r = await fetch(DATA + '/catalog.json'); if (!r.ok) throw new Error('動作清單抓不到，請重新整理'); catalog = await r.json()
    matcher = new Matcher(catalog)
    try { studio = new Studio(DATA, accent()) } catch { throw new Error('這個瀏覽器不能畫 3D（WebGL 沒開），換一個瀏覽器試試') }
    $('mc-go').disabled = false
    let shared; try { shared = location.hash.startsWith('#p=') && unpackLink(location.hash.slice(3)) } catch { say('分享連結不完整，先放範例。', true) }
    if (shared && typeof shared.x === 'string') { $('mc-title').value = String(shared.t ?? '').slice(0, 60); $('mc-in').value = shared.x.slice(0, 4000); S.pick = shared.k && typeof shared.k === 'object' ? shared.k : {}; await make(false) } else await load('gym', false)
  } catch (e) { say(e.message, true) }
  readyDone()
})()
window.__mc = { S, get studio() { return studio }, get live() { return live }, VERSION }
}
