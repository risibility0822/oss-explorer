import { detect, suggest } from './detect.js';
import { openVideo, scan, originalAudio, schedule, startOf, mix, exportVideo, wav, RATE } from './engine.js';
const $ = (s) => document.getElementById('sx-' + s);
const BASE = new URL('../', import.meta.url);
let kit, byId = {}, actx = null, bufs = new Map();
let v = null, cues = [], frames = [], orig = null, sel = -1, run = 0, url = null, name = '', playing = [], busy = false, uid = 0, fresh = false;
const SAMPLE = '範例影片.mp4', vid = $('video'), cv = $('line');
const put = (id, m, k) => { $(id).textContent = m; $(id).dataset.kind = k; };
const say = (m, k = '') => put('status', m, k), tell = (m, k = '') => put('done', m, k);   // tell：下載的進度與結果，顯示在下載鈕正下方
const fmt = (t) => `${Math.floor(t / 60)}:${(t % 60).toFixed(2).padStart(5, '0')}`;
const vol = (d) => (d ? `${d > 0 ? '+' : '−'}${Math.abs(d)} 分貝` : '原音量');
const count = () => say(cues.length ? `目前有 ${cues.length} 個音效。` : '時間軸上沒有音效了；調高靈敏度會重新找，或自己加。');
const opt = () => ({ align: $('align').checked, voice: $('voice').checked });
const probe = document.createElement('i'); probe.hidden = true; $('app').append(probe);
const css = (n) => { probe.style.color = `var(${n})`; return getComputedStyle(probe).color; };   // light-dark() 要經過 color 才會變成真的顏色
const audio = () => (actx ||= new AudioContext({ sampleRate: RATE }));
async function buf(id) {
  if (!bufs.has(id)) bufs.set(id, (async () => {
    const r = await fetch(new URL(`sfx/${id}.flac`, BASE)); if (!r.ok) throw new Error(`音效 ${id} 下載失敗，請檢查網路後再試`);
    return new OfflineAudioContext(2, 1, RATE).decodeAudioData(await r.arrayBuffer());
  })().catch((e) => { bufs.delete(id); throw e; }));
  return bufs.get(id);
}
const KIND = { cut: '整個畫面換掉', appear: '有東西突然出現或變色', move: '有東西在移動', grow: '小範圍持續變化', manual: '你自己加的' };

async function load(blob, fname) {
  const my = ++run; stop(); tell(''); name = fname.replace(/\.[^.]+$/, '');
  v = null; cues = []; frames = []; orig = null; sel = -1; $('work').hidden = true; busy = true; setBusy();
  say('讀取影片…');
  try {
    if (blob.size > 400 * 2 ** 20) throw new Error('檔案超過 400 MB，瀏覽器記憶體可能不夠；請先剪短再試');
    let nv; try { nv = await openVideo(blob); } catch (e) { throw new Error(/沒有影片/.test(e.message) ? e.message : '看不懂這個檔案；請用 MP4、MOV 或 WebM 影片'); }
    if (nv.dur > 300) throw new Error('影片超過 5 分鐘；這個原型只處理 5 分鐘以內');
    if (my !== run) return;
    if (url) URL.revokeObjectURL(url); url = URL.createObjectURL(blob); vid.src = url;
    v = nv; $('work').hidden = false; draw();
    if (v.canDecode) {
      const fr = await scan(v, (p) => my === run && say(`找畫面變化的時刻… ${Math.round(p * 100)}%`), () => my !== run);
      if (my !== run) return;
      frames = fr; cues = suggest(detect(fr, +$('sens').value), v.dur).map(mk);
    }
    orig = await originalAudio(v).catch(() => null); if (my !== run) return;
    $('voice').checked = false; $('voicebox').hidden = !orig;
    await Promise.all(cues.map((c) => buf(c.sound)));
    if (my !== run) return;
    say(!v.canDecode ? '這台瀏覽器解不開這支影片的畫面，不能自動找時刻；可以自己在時間軸上加音效。' : cues.length ? `找到 ${cues.length} 個時刻，已經各配一個建議音效。按「播放」聽聽看。` : '畫面幾乎沒有變化，沒找到時刻；把靈敏度調高，或自己加音效。', cues.length ? 'ok' : '');
    // 先選「提早最多」的那個，畫面也停在那裡；第一次按播放仍從頭開始
    const lead = cues.reduce((b, c, i) => (b < 0 || byId[c.sound].at > byId[cues[b].sound].at ? i : b), -1);
    select(lead); if (lead >= 0) { const seen = new Promise((r) => { vid.addEventListener('seeked', r, { once: true }); setTimeout(r, 2000); }); vid.currentTime = fname === SAMPLE ? 7.5 : cues[lead].t; await seen; } fresh = true;
  } catch (e) { if (my === run && e.message !== 'stopped') say(e.message, 'err'); }
  finally { if (my === run) { busy = false; setBusy(); } }
}
const mk = (e) => ({ id: ++uid, db: 0, ...e });
const setBusy = () => { for (const b of ['mp4', 'wav', 'csv', 'play', 'add', 'sens']) $(b).disabled = busy || !v; if (!busy) for (const b of ['mp4', 'wav', 'csv']) $(b).disabled = !v || !cues.length; };

/* 播放：影片自己播，音效照時刻排進 Web Audio */
async function play() {
  if (!vid.paused) return stop();
  const a = audio(); await a.resume();
  if (fresh || vid.currentTime >= v.dur - 0.05) vid.currentTime = 0; fresh = false;
  await Promise.all(cues.map((c) => buf(c.sound)));
  await vid.play();
}
function stop() { vid.pause(); quiet(); }
function quiet() { for (const s of playing) { try { s.stop(); } catch {} } playing = []; }
async function resched() {
  quiet(); if (vid.paused || !v) return;
  const a = audio(), bs = await Promise.all(cues.map((c) => buf(c.sound))); if (vid.paused) return;
  quiet(); const now = vid.currentTime, base = a.currentTime + 0.02;
  playing = cues.map((c, i) => schedule(a, a.destination, c, byId[c.sound], bs[i], { ...opt(), offset: now + 0.02, base })).filter(Boolean);
}
vid.addEventListener('playing', () => { resched(); tick(); $('play').textContent = '停止'; });
for (const e of ['pause', 'ended']) vid.addEventListener(e, () => { quiet(); $('play').textContent = '播放'; draw(); });
vid.addEventListener('seeked', () => { resched(); draw(); });
const tick = () => { draw(); if (!vid.paused) requestAnimationFrame(tick); };
async function listen(id) { try { const a = audio(); await a.resume(); const s = a.createBufferSource(); s.buffer = await buf(id); s.connect(a.destination); s.start(); } catch (e) { say(e.message, 'err'); } }

/* 時間軸：上面是畫面變化量，下面是每個音效的波形；直線＝要對準的時刻 */
let geo = { boxes: [] };
function lanes() {
  const ends = [], L = new Map();
  for (const c of [...cues].sort((a, b) => a.t - b.t)) { const s = byId[c.sound], a = startOf(c, s, opt().align), e = a + Math.max(s.dur, v.dur * 0.02); let k = ends.findIndex((x) => x <= Math.min(a, c.t)); if (k < 0) k = ends.length < 3 ? ends.push(0) - 1 : ends.indexOf(Math.min(...ends)); ends[k] = Math.max(e, c.t); L.set(c.id, k); }
  return L;
}
function draw() {
  if (!v || $('work').hidden) return;
  const W = cv.clientWidth, H = cv.clientHeight, r = devicePixelRatio || 1; if (!W) return;
  if (cv.width !== Math.round(W * r)) { cv.width = Math.round(W * r); } if (cv.height !== Math.round(H * r)) cv.height = Math.round(H * r);
  const g = cv.getContext('2d'); g.setTransform(r, 0, 0, r, 0, 0); g.clearRect(0, 0, W, H);
  const L = lanes(), nL = Math.max(1, ...[...L.values()].map((k) => k + 1));
  const X = (t) => 8 + (t / v.dur) * (W - 16), top = 56, laneH = (H - top - 28) / Math.max(2, nL);
  geo = { X, T: (x) => Math.min(v.dur, Math.max(0, ((x - 8) / (W - 16)) * v.dur)), boxes: [] };
  const ink = css('--mk-ink'), mute = css('--mk-mute'), hot = css('--mk-hot'), wave = css('--mk-wave'), lead = css('--mk-lead'), soft = css('--mk-soft');
  g.fillStyle = mute; g.font = '13px "Noto Sans TC",sans-serif';
  const step = [1, 2, 5, 10, 30, 60].find((s) => X(s) - X(0) > 44) || 120;
  for (let t = 0; t <= v.dur; t += step) { g.globalAlpha = .35; g.fillRect(X(t), H - 22, 1, 5); g.globalAlpha = 1; g.textAlign = t ? 'center' : 'left'; if (X(t) < W - 14) g.fillText(`${t}秒`, X(t), H - 4); }
  g.fillStyle = mute; g.beginPath(); g.moveTo(X(0), top - 4);
  for (const f of frames) g.lineTo(X(f.t), top - 4 - Math.sqrt(f.area) * (top - 10)); g.lineTo(X(v.dur), top - 4); g.globalAlpha = .55; g.fill(); g.globalAlpha = 1;
  cues.forEach((c, i) => {
    const s = byId[c.sound], y = top + 4 + L.get(c.id) * laneH, h = laneH - 6, a = startOf(c, s, opt().align), x0 = X(a), w = Math.max(6, X(a + s.dur) - x0), on = i === sel;
    if (on) { g.fillStyle = soft; g.fillRect(x0 - 3, y - 2, w + 6, h + 4); }
    const n = s.w.length, bw = w / n;
    s.w.forEach((q, k) => { const bh = Math.max(2, (q / 9) * h); g.fillStyle = x0 + (k + 1) * bw <= X(c.t) + .5 ? lead : wave; g.fillRect(x0 + k * bw, y + (h - bh) / 2, Math.max(.8, bw - (bw > 3 ? 1 : 0)), bh); });
    g.globalAlpha = 1; g.fillStyle = on ? hot : ink; g.fillRect(X(c.t) - (on ? 1.25 : .75), 2, on ? 2.5 : 1.5, y + h - 2); g.beginPath(); g.arc(X(c.t), 6, on ? 6 : 4.5, 0, 7); g.fill();
    geo.boxes.push({ i, x: X(c.t), x0, x1: x0 + w, y, h });
  });
  g.fillStyle = ink; g.globalAlpha = .9; g.fillRect(X(vid.currentTime) - .5, 0, 1, H - 24); g.globalAlpha = 1;
}
let drag = null;
const hit = (e) => { const b = cv.getBoundingClientRect(), x = e.clientX - b.left, y = e.clientY - b.top; const near = geo.boxes.map((q) => ({ q, d: Math.abs(q.x - x) })).filter((o) => o.d < 14).sort((a, c) => a.d - c.d)[0]; const box = geo.boxes.find((q) => x >= q.x0 - 2 && x <= q.x1 + 2 && y >= q.y - 2 && y <= q.y + q.h + 2); return { x, i: box ? box.i : near ? near.q.i : -1 }; };
cv.addEventListener('pointerdown', (e) => { if (!v || busy) return; const h = hit(e); if (h.i >= 0) { select(h.i); drag = { x: h.x, t: cues[h.i].t, id: cues[h.i].id }; cv.setPointerCapture(e.pointerId); } else { fresh = false; vid.currentTime = geo.T(h.x); } });
cv.addEventListener('pointermove', (e) => { if (!drag) { cv.style.cursor = v && hit(e).i >= 0 ? 'ew-resize' : 'pointer'; return; } const c = cues.find((q) => q.id === drag.id), x = e.clientX - cv.getBoundingClientRect().left; if (Math.abs(x - drag.x) > 2 || drag.on) { drag.on = c.edited = true; c.t = Math.min(v.dur, Math.max(0, drag.t + geo.T(x) - geo.T(drag.x))); draw(); $('when').textContent = fmt(c.t); } });
for (const n of ['pointerup', 'pointercancel']) cv.addEventListener(n, () => { if (drag?.on) sortCues(drag.id); drag = null; });
addEventListener('resize', draw); matchMedia('(prefers-color-scheme:dark)').addEventListener('change', draw);

function sortCues(id) { cues.sort((a, b) => a.t - b.t); select(cues.findIndex((c) => c.id === id)); resched(); }
function select(i) {
  sel = i; const c = cues[i]; $('edit').hidden = !c; $('none').hidden = !!c;
  $('list').replaceChildren(...cues.map((q, k) => { const b = document.createElement('button'); b.type = 'button'; b.setAttribute('aria-pressed', k === sel); const t = document.createElement('b'); t.textContent = q.t.toFixed(2); b.append(t, byId[q.sound].zh); b.onclick = () => { select(k); $('list').children[k]?.scrollIntoView({ block: 'nearest', inline: 'center' }); fresh = false; vid.currentTime = Math.max(0, cues[k].t); }; return b; }));
  if (c) {
    $('when').textContent = fmt(c.t);
    $('why').textContent = KIND[c.kind] + (c.area ? `（畫面 ${c.area >= .01 ? Math.round(c.area * 100) : '不到 1'}% 同時變了）` : '');
    const s = byId[c.sound]; if ($('cat').value !== s.cat || !$('sound').options.length) { $('cat').value = s.cat; fill(s.cat); } $('sound').value = c.sound;
    $('db').value = c.db; $('dbv').textContent = vol(c.db);
    $('lead').textContent = !opt().align ? (s.at > 1 / 30 ? `現在從開頭直接放，該響的那一刻會晚 ${s.at.toFixed(2)} 秒。` : '現在從開頭直接放，這個音差不到一格畫面。') : s.at < 0.0005 ? '這個音從第一格就對準，不用提早。' : `最該對準的點在音檔第 ${s.at.toFixed(2)} 秒，所以提早 ${s.at.toFixed(2)} 秒開始播。`;
  }
  setBusy(); draw();
}
const fill = (cat) => $('sound').replaceChildren(...kit.sounds.filter((s) => s.cat === cat).map((s) => new Option(s.zh, s.id)));
async function setSound(id) { const c = cues[sel]; if (!c) return; c.sound = id; c.edited = true; select(sel); listen(id); }
$('cat').onchange = () => { fill($('cat').value); setSound($('sound').value); };
$('sound').onchange = () => setSound($('sound').value);
$('hear').onclick = () => cues[sel] && listen(cues[sel].sound);
const nudge = (d) => { const c = cues[sel]; if (!c) return; c.edited = true; c.t = Math.min(v.dur, Math.max(0, c.t + d / 30)); vid.currentTime = c.t; sortCues(c.id); };
$('early').onclick = () => nudge(-1); $('late').onclick = () => nudge(1);
$('del').onclick = () => { cues.splice(sel, 1); select(Math.min(sel, cues.length - 1)); count(); resched(); };
$('db').oninput = () => { const c = cues[sel]; if (!c) return; c.db = +$('db').value; c.edited = true; $('dbv').textContent = vol(c.db); };
$('db').onchange = resched;
$('add').onclick = () => { const c = mk({ t: vid.currentTime, kind: 'manual', sound: 'pop-medium-in' }); cues.push(c); sortCues(c.id); count(); listen(c.sound); };
$('play').onclick = () => play().catch((e) => say(e.message, 'err'));
$('align').onchange = $('voice').onchange = () => { select(sel); resched(); };
$('sens').onchange = () => { if (!v || !frames.length) return; const mine = cues.filter((c) => c.kind === 'manual' || c.edited); cues = [...suggest(detect(frames, +$('sens').value), v.dur).filter((e) => !mine.some((c) => Math.abs(c.t - e.t) < 0.12)).map(mk), ...mine].sort((a, b) => a.t - b.t); say(`重新找過：${cues.length} 個時刻${mine.length ? '，你改過的都留著' : ''}。`, 'ok'); select(cues.length ? 0 : -1); resched(); };

const save = (blob, fn) => { const a = document.createElement('a'); a.href = URL.createObjectURL(blob); a.download = fn; a.click(); setTimeout(() => URL.revokeObjectURL(a.href), 60000); };
const mixed = () => mix(v, cues, (id) => byId[id], buf, orig, opt());
async function job(label, fn) { if (busy) return; stop(); busy = true; setBusy(); tell(label); try { await fn(); } catch (e) { tell(`沒有完成：${e.message}`, 'err'); } finally { busy = false; setBusy(); } }
$('mp4').onclick = () => job('混音中…', async () => {
  const t = performance.now(), m = await mixed(), r = await exportVideo(v, m.buffer, (p) => tell(`寫入影片… ${Math.round(p * 100)}%`));
  window.__sxLast = { ms: performance.now() - t, encoder: r.encoder, acodec: r.acodec, packets: r.packets, bytes: r.blob.size };
  save(r.blob, `${name}-配好音效.${r.ext}`);
  tell(`已下載 ${r.ext.toUpperCase()}（${(r.blob.size / 2 ** 20).toFixed(1)} MB，${(window.__sxLast.ms / 1000).toFixed(1)} 秒完成）。畫面原樣搬過去，沒有重新壓縮。`, 'ok');
});
$('wav').onclick = () => job('混音中…', async () => { const m = await mixed(); save(wav(m.buffer), `${name}-音軌.wav`); tell('已下載整條聲音檔（WAV）。放進剪輯軟體，從 0 秒對齊就好。', 'ok'); });
$('csv').onclick = () => { const q = (s) => `"${String(s).replaceAll('"', '""')}"`; save(new Blob(['\ufeff時刻(秒),音檔開始(秒),音效,檔名,音量(dB)\n' + cues.map((c) => [c.t.toFixed(3), startOf(c, byId[c.sound], opt().align).toFixed(3), q(byId[c.sound].zh), c.sound + '.wav', c.db + (opt().voice ? byId[c.sound].vo : 0)].join(',')).join('\n') + '\n'], { type: 'text/csv' }), `${name}-時間表.csv`); tell('已下載時間表（CSV）：每個音效的時刻、開始時間和檔名。', 'ok'); };
$('file').onchange = (e) => { const f = e.target.files[0]; if (f) { $('src').textContent = `你的影片：${f.name}（留在瀏覽器裡，不會上傳）`; load(f, f.name); } e.target.value = ''; };
const drop = $('drop');
for (const n of ['dragover', 'dragleave', 'drop']) drop.addEventListener(n, (e) => { e.preventDefault(); drop.classList.toggle('over', n === 'dragover'); if (n === 'drop') { const f = e.dataTransfer.files[0]; if (f) { $('src').textContent = `你的影片：${f.name}（留在瀏覽器裡，不會上傳）`; load(f, f.name); } } });
const sample = async () => { try { const r = await fetch(new URL('sample-demo.mp4', BASE)); if (!r.ok) throw 0; $('src').textContent = '現在是範例：虛構記帳 App 的 9.6 秒無聲影片'; await load(await r.blob(), SAMPLE); } catch { say('範例載入失敗，請重新整理頁面', 'err'); } };
$('sample').onclick = sample;
window.__qaReady = (async () => {
  kit = await (await fetch(new URL('sounds.json', BASE))).json(); for (const s of kit.sounds) byId[s.id] = s;
  $('cat').replaceChildren(...Object.entries(kit.cats).map(([k, t]) => new Option(t, k)));
  await sample();
})().catch(() => say('音效清單載入失敗，請重新整理頁面', 'err'));
window.SX = { get cues() { return cues; }, get frames() { return frames; }, get v() { return v; }, get busy() { return busy; }, detect, suggest, byId };
