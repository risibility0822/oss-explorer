/* 慢慢彈：錄音 → 會落下的琴鍵。所有計算都在瀏覽器裡，錄音不會離開這台裝置。 */
{
  const $ = s => document.querySelector(s), cv = $('#sp-roll'), ov = $('#sp-over'), g = cv.getContext('2d'), o = ov.getContext('2d'), au = $('#sp-audio');
  const EG = { satie: { f: 'satie-piano', n: '薩提〈吉諾佩第 1 號〉鋼琴', c: 'Robin Alciatore 演奏，公有領域' }, rag: { f: 'entertainer', n: '喬普林〈The Entertainer〉鋼琴', c: 'Gnissah 演奏，CC BY-SA 3.0' }, guitar: { f: 'satie-guitar', n: '同一首薩提，吉他版', c: 'Michael Laucke 演奏，CC BY-SA 4.0' } };
  const NAME = ['C', 'C♯', 'D', 'D♯', 'E', 'F', 'F♯', 'G', 'G♯', 'A', 'A♯', 'B'], nm = p => NAME[p % 12] + (Math.floor(p / 12) - 1), black = p => [1, 3, 6, 8, 10].includes(p % 12);
  const S = { src: null, x: null, sr: 0, name: '', maps: null, notes: [], split: 60, hand: 'both', speed: 1, mode: 'rec', loop: null, dur: 0, busy: null, trash: [] };
  let ac = null, lastT = 0, C = {}, raf = 0, recd = null;
  const say = (t, bad) => { $('#sp-say').textContent = t; $('#sp-say').dataset.k = bad ? 'bad' : ''; };
  const ctx = () => { ac = ac || new AudioContext(); if (ac.state === 'suspended') ac.resume(); return ac; };
  const fmt = s => `${Math.floor(s / 60)}:${String(Math.floor(s % 60)).padStart(2, '0')}`;

  /* ── 音符的聲音：幾個正弦波疊成的簡單琴聲 ── */
  function tone(p, dur, vol = .5) {
    const a = ctx(), t = a.currentTime, f = 440 * 2 ** ((p - 69) / 12), out = a.createGain(), end = t + Math.max(.15, Math.min(dur, 4));
    out.gain.setValueAtTime(0, t); out.gain.linearRampToValueAtTime(.22 * vol, t + .006); out.gain.exponentialRampToValueAtTime(.05 * vol, end); out.gain.linearRampToValueAtTime(0, end + .12); out.connect(a.destination);
    [1, .45, .22, .1].forEach((v, i) => { if (f * (i + 1) > 9000) return; const q = a.createOscillator(), w = a.createGain(); q.frequency.value = f * (i + 1); w.gain.value = v; q.connect(w); w.connect(out); q.start(t); q.stop(end + .15); });
  }

  /* ── 錄音讀進來 ── */
  async function decode(buf) {
    const c = new OfflineAudioContext(1, 1, 44100); let b;
    try { b = await c.decodeAudioData(buf); } catch (e) { throw new Error('讀不懂這個檔案的聲音。請換成 MP3、WAV 或 M4A'); }
    const x = new Float32Array(b.length); for (let h = 0; h < b.numberOfChannels; h++) { const d = b.getChannelData(h); for (let i = 0; i < x.length; i++) x[i] += d[i] / b.numberOfChannels; } return { x, sr: b.sampleRate };
  }
  function wav(x, sr) {
    const v = new DataView(new ArrayBuffer(44 + x.length * 2)), w = (p, s) => [...s].forEach((c, i) => v.setUint8(p + i, c.charCodeAt(0)));
    w(0, 'RIFF'); v.setUint32(4, 36 + x.length * 2, true); w(8, 'WAVEfmt '); v.setUint32(16, 16, true); v.setUint16(20, 1, true); v.setUint16(22, 1, true); v.setUint32(24, sr, true); v.setUint32(28, sr * 2, true); v.setUint16(32, 2, true); v.setUint16(34, 16, true); w(36, 'data'); v.setUint32(40, x.length * 2, true);
    for (let i = 0; i < x.length; i++) v.setInt16(44 + i * 2, Math.max(-1, Math.min(1, x[i])) * 32767, true); return new Blob([v], { type: 'audio/wav' });
  }
  function setClip(x, sr, name) {
    pause(); S.x = x; S.sr = sr; S.name = name; S.dur = x.length / sr; S.maps = null; S.notes = []; S.loop = null; S.trash = [];
    if (au.src) URL.revokeObjectURL(au.src); au.src = URL.createObjectURL(wav(x, sr)); au.playbackRate = S.speed; $('#sp-seek').max = S.dur; $('#sp-seek').value = 0; $('#sp-title').textContent = name; sync();
  }
  function gotMaps(m, first) {
    S.maps = m; S.notes = Engine.decode(m);
    if (first) { let best = 60, few = 1e9; for (const s of [60, 59, 61, 58, 62, 57, 63, 56, 64, 55, 65]) { const n = S.notes.filter(q => Math.abs(q.p + .5 - s) < 2).length; if (n < few) { few = n; best = s; } } S.split = best; $('#sp-split').value = best; }
    sync();
  }

  async function example(id) {
    if (S.busy) return; const e = EG[id]; document.querySelectorAll('[data-eg]').forEach(b => b.setAttribute('aria-pressed', b.dataset.eg === id)); say('正在打開範例');
    $('#sp-trim').hidden = true; S.src = null;
    try {
      const [mp3, gz] = await Promise.all([fetch(`data/${e.f}.mp3`).then(r => { if (!r.ok) throw 0; return r.arrayBuffer(); }), fetch(`data/${e.f}.maps.bin`).then(r => { if (!r.ok) throw 0; return r.blob(); })]);
      const { x, sr } = await decode(mp3), raw = new DataView(await new Response(gz.stream().pipeThrough(new DecompressionStream('gzip'))).arrayBuffer()), T = raw.getUint32(0, true), r = raw.getFloat32(4, true), d = new Float32Array(6 * T * 88);
      for (let i = 0; i < d.length; i++) d[i] = raw.getUint16(8 + i * 2, true) / 65535;
      setClip(x, sr, e.n); $('#sp-title').textContent = `${e.n}，${e.c}`; gotMaps({ T, r, data: d }, true); say(`${S.notes.length} 個音已經算好，按「播放」`);
    } catch (err) { say('範例下載失敗，請檢查網路後再點一次', true); }
  }

  async function open(buf, name) {
    if (S.busy) return; say('正在讀錄音');
    try {
      const d = await decode(buf); if (d.x.length / d.sr < .5) throw new Error('這段錄音太短，至少要半秒'); S.src = { ...d, name };
      document.querySelectorAll('[data-eg]').forEach(b => b.setAttribute('aria-pressed', false)); const L = d.x.length / d.sr; $('#sp-trim').hidden = false; $('#sp-from').max = Math.max(0, Math.floor(L - 1)); $('#sp-from').value = 0; $('#sp-fromrow').hidden = $('#sp-lenrow').hidden = L <= 12; cut();
      let pk = 0; for (const v of d.x) if (Math.abs(v) > pk) pk = Math.abs(v); say(pk < .005 ? '這段錄音幾乎沒有聲音，請確認麥克風或換一個檔案' : `讀到 ${fmt(L)} 的錄音。${L <= 12 ? '' : '選好要練的那一段，再'}按「開始聽」`, pk < .005);
    } catch (e) { say(e.message, true); }
  }
  function cut() {
    const { x, sr, name } = S.src, a = +$('#sp-from').value, n = +$('#sp-len').value, L = x.length / sr, seg = x.slice(Math.floor(a * sr), Math.floor(Math.min(L, a + n) * sr)); setClip(seg, sr, name);
    const win = Math.ceil((seg.length / sr + 4) / 4), est = Math.ceil(win / Engine.size()) * (Engine.size() > 1 ? 24 : 18);
    $('#sp-fromv').textContent = `從 ${fmt(a)} 到 ${fmt(Math.min(L, a + n))}`; $('#sp-est').textContent = `M2 筆電約 ${est} 秒，手機會更久。第一次要先下載 17 MB。`;
  }
  async function listen() {
    if (!S.src || S.busy) return; pause(); S.maps = null; S.notes = []; S.trash = []; const ctl = S.busy = new AbortController(), t0 = performance.now(); let first = true; sync(); $('#sp-bar').value = 0; say('正在下載 Dettato 0%');
    try {
      const m = await Engine.listen(S.x, S.sr, { signal: ctl.signal, onLoad: p => { if (S.busy === ctl) { $('#sp-bar').value = p < 1 ? p : 0; say(p < 1 ? `正在下載 Dettato ${Math.round(p * 100)}%` : '下載好了，正在準備'); } }, onPart: (mp, d, n) => { if (ctl.signal.aborted) return; gotMaps(mp, first); first = false; $('#sp-bar').value = d / n; say(`正在聽：${n} 小段完成 ${d} 段，目前抓到 ${S.notes.length} 個音`); } });
      S.busy = null; gotMaps(m, true); const s = Math.round((performance.now() - t0) / 1000);
      say(S.notes.length ? `聽完了：${S.notes.length} 個音，花了 ${s} 秒。${Math.abs(m.cents) >= 10 ? `這段錄音比標準音${m.cents > 0 ? '高' : '低'}約 ${Math.round(Math.abs(m.cents))} 分（一個半音是 100 分），已自動校正。` : ''}` : '沒有聽到清楚的音高。換一段只有樂器、聲音大一點的錄音試試', !S.notes.length);
    } catch (e) { S.busy = null; say(e.name === 'AbortError' ? '已停止' : `算到一半停住了：${e.message}。關掉其他分頁，或把長度改短再試`, e.name !== 'AbortError'); }
    S.busy = null; sync();
  }

  /* ── 播放 ── */
  const playing = () => !au.paused;
  function play() { if (!S.notes.length) return; ctx(); if (au.currentTime >= S.dur - .05) au.currentTime = 0; au.muted = S.mode === 'syn'; au.playbackRate = S.speed; lastT = au.currentTime - .001; au.play().then(() => { sync(); loop(); }).catch(() => say('瀏覽器沒讓聲音播出來，請再按一次', true)); }
  function pause() { au.pause(); cancelAnimationFrame(raf); draw(); sync(); }
  function loop() {
    const t = au.currentTime; if (S.loop && (t >= S.loop[1] || t < S.loop[0] - .3)) { au.currentTime = S.loop[0]; lastT = S.loop[0] - .001; }
    else { if (S.mode === 'syn' && t > lastT) for (const n of S.notes) if (n.on > lastT && n.on <= t && mine(n)) tone(n.p, (n.off - n.on) / S.speed, .35 + .5 * n.c); lastT = t; }
    draw(); if (playing()) raf = requestAnimationFrame(loop);
  }
  au.addEventListener('ended', () => { if (S.loop) { au.currentTime = S.loop[0]; play(); } else pause(); });
  const mine = n => S.hand === 'both' || (S.hand === 'R') === (n.p >= S.split);

  /* ── 畫面 ── */
  function colors() { for (const k of ['ink', 'mute', 'bg', 'line', 'r', 'l', 'felt', 'lane']) C[k] = getComputedStyle($(`#sp-c [data-c=${k}]`)).color; }
  function fit(c) { const w = c.clientWidth, h = c.clientHeight, d = devicePixelRatio || 1; if (c.width !== Math.round(w * d) || c.height !== Math.round(h * d)) { c.width = Math.round(w * d); c.height = Math.round(h * d); } c.getContext('2d').setTransform(d, 0, 0, d, 0, 0); return [w, h]; }
  let HIT = [], KEYS = {}, LO = 48, HI = 83;
  function range() { let a = 60, b = 72; if (S.notes.length) { a = Math.min(...S.notes.map(n => n.p)); b = Math.max(...S.notes.map(n => n.p)); } a -= a % 12; b += 11 - b % 12; while (b - a < 35) { if (a > 24) a -= 12; else b += 12; } LO = Math.max(21, a); HI = Math.min(108, b); }
  /* 畫面要露出哪一段鍵盤（單位：白鍵）。窄螢幕只露出接下來幾秒用到的音，播放時慢慢移過去，鍵才不會太細 */
  const WI = p => Math.floor(p / 12) * 7 + [0, 0, 1, 1, 2, 3, 3, 4, 4, 5, 5, 6][p % 12]; let V = null;
  function view(w, t) {
    let a = WI(LO), b = WI(HI) + 1;
    if (w < 600) { const ns = S.notes.filter(n => n.off > t - .1 && n.on < t + 3.4).map(n => n.p); if (!ns.length && V) return V; if (ns.length) { a = WI(Math.min(...ns)) - 1; b = WI(Math.max(...ns)) + 2; } const m = 17 - (b - a); if (m > 0) { a -= Math.floor(m / 2); b = a + 17; } if (a < WI(21)) { b += WI(21) - a; a = WI(21); } if (b > WI(108) + 1) { a -= b - WI(108) - 1; b = WI(108) + 1; } }
    if (w < 600 && V && playing() && (S.loop || a >= V[0] - .05 && b <= V[1] + .05 && b - a > (V[1] - V[0]) * .7)) return V;   // 裝得下就不動，手才找得到位置
    return V = w < 600 && V && playing() ? [V[0] + (a - V[0]) * .07, V[1] + (b - V[1]) * .07] : [a, b];
  }
  function draw() {
    const [w, h] = fit(cv); if (!w) return; const t = au.currentTime || 0, kh = Math.min(112, h * .27), top = h - kh, AH = 3.2, [va, vb] = view(w, t), ww = w / (vb - va), wh = [], bl = []; KEYS = {}; for (let p = 21; p <= 108; p++) { const x = (WI(p) - va) * ww, k = black(p) ? [x + ww * .68, ww * .64] : [x, ww]; if (k[0] + k[1] > .5 && k[0] < w - .5) { KEYS[p] = k; (black(p) ? bl : wh).push(p); } }
    g.fillStyle = C.bg; g.fillRect(0, 0, w, h); g.fillStyle = C.lane; for (const p of bl) g.fillRect(KEYS[p][0], 0, KEYS[p][1], top);
    g.fillStyle = C.line; for (const p of wh) if (p % 12 === 0) g.fillRect(KEYS[p][0], 0, 1, top);
    if (KEYS[S.split]) { g.strokeStyle = C.mute; g.lineWidth = 1; g.setLineDash([5, 5]); g.beginPath(); g.moveTo(KEYS[S.split][0], 0); g.lineTo(KEYS[S.split][0], top); g.stroke(); g.setLineDash([]); }
    HIT = []; const down = {}, fs = Math.max(11, Math.min(15, ww * .62)); g.textAlign = 'center';
    for (const n of S.notes) {
      if (n.off < t - .02 || n.on > t + AH || !KEYS[n.p]) continue; const y1 = top - (n.on - t) / AH * top, y0 = Math.max(-20, top - (n.off - t) / AH * top), [x, q] = KEYS[n.p], R = n.p >= S.split, on = n.on <= t && n.off > t;
      if (on && mine(n)) down[n.p] = R ? 'r' : 'l'; g.globalAlpha = mine(n) ? 1 : .18; g.fillStyle = R ? C.r : C.l; g.beginPath(); g.roundRect(x + 1, y0, q - 2, Math.max(5, Math.min(y1, top) - y0 - 2), 4); g.fill(); HIT.push([x, y0, x + q, Math.min(y1, top), n]);
      if (Math.min(y1, top) - y0 > fs + 6 && q > fs * 1.15) { g.fillStyle = C.bg; g.font = `700 ${fs}px "Bricolage Grotesque",sans-serif`; g.fillText(NAME[n.p % 12], x + q / 2, Math.min(y1, top) - 7); } g.globalAlpha = 1;
    }
    g.fillStyle = C.felt; g.fillRect(0, top - 4, w, 5);
    for (const p of wh) { const [x] = KEYS[p]; g.fillStyle = down[p] ? C[down[p]] : '#fff'; g.fillRect(x + .5, top + 1, ww - 1, kh - 1); g.strokeStyle = '#8a8f98'; g.lineWidth = 1; g.strokeRect(x + .5, top + 1, ww - 1, kh - 1.5); }
    g.font = '600 12px "Bricolage Grotesque",sans-serif'; for (const p of wh) if (p % 12 === 0) { const [x] = KEYS[p], tight = ww < 20; g.textAlign = tight ? 'left' : 'center'; g.fillStyle = '#444a55'; if (tight) { g.fillStyle = '#fff'; g.fillRect(x + 1, h - 20, 17, 16); g.fillStyle = '#444a55'; } else if (down[p]) g.fillStyle = C.bg; g.fillText('C' + (p / 12 - 1), tight ? x + 2 : x + ww / 2, h - 8); }
    for (const p of bl) { const [x, q] = KEYS[p]; g.fillStyle = down[p] ? C[down[p]] : '#20242c'; g.beginPath(); g.roundRect(x, top + 1, q, kh * .62, [0, 0, 3, 3]); g.fill(); if (down[p]) { g.strokeStyle = '#20242c'; g.stroke(); } }
    if (S.busy && !S.notes.length) { g.fillStyle = C.mute; g.font = '600 16px "Noto Sans TC",sans-serif'; g.textAlign = 'center'; g.fillText('聽到的音會從這裡落下來', w / 2, top / 2); }
    const [W, H] = fit(ov), X = s => s / (S.dur || 1) * W; o.fillStyle = C.bg; o.fillRect(0, 0, W, H); if (S.loop) { o.fillStyle = C.lane; o.fillRect(X(S.loop[0]), 0, X(S.loop[1] - S.loop[0]), H); }
    for (const n of S.notes) { o.globalAlpha = mine(n) ? 1 : .2; o.fillStyle = n.p >= S.split ? C.r : C.l; o.fillRect(X(n.on), H - 4 - (n.p - LO) / (HI - LO) * (H - 8), Math.max(2, X(n.off - n.on)), 3); } o.globalAlpha = 1; o.fillStyle = C.ink; o.fillRect(Math.min(W - 2, X(t)), 0, 2, H);
    $('#sp-seek').value = t; $('#sp-time').textContent = `${fmt(t)} / ${fmt(S.dur)}`; $('#sp-seek').setAttribute('aria-valuetext', `第 ${Math.round(t)} 秒`);
  }
  /* 給看不懂譜的人：這個鍵離中央 C 幾個白鍵 */
  const where = p => { const d = WI(p) - WI(60), k = d ? `中央 C（C4）${d > 0 ? '右' : '左'}邊第 ${Math.abs(d)} 個白鍵` : '中央 C'; return black(p) ? `${k}右上的黑鍵` : k; };
  function sync() {
    range(); const has = S.notes.length > 0, b = !!S.busy; $('#sp-play').disabled = !has; $('#sp-play').textContent = playing() ? '暫停' : '播放'; $('#sp-midi').disabled = !has || b; $('#sp-again').disabled = !has; $('#sp-again').setAttribute('aria-pressed', !!S.loop); $('#sp-again').textContent = S.loop ? '停止重複' : '重複前 4 秒';
    $('#sp-go').hidden = b; $('#sp-stop').hidden = !b; $('#sp-bar').hidden = !b; for (const e of document.querySelectorAll('[data-eg],#sp-from,#sp-len,#sp-file,#sp-rec')) e.disabled = b; $('.sp-filebtn').classList.toggle('off', b); $('#sp-go').textContent = has ? '重新聽' : '開始聽'; $('#sp-go').classList.toggle('go', !has); $('#sp-splitv').textContent = nm(S.split); $('#sp-splith').textContent = `${where(S.split)}，畫面上的虛線。這個鍵和右邊的都算右手`; $('#sp-undo').disabled = !S.trash.length || b; $('#sp-undo').hidden = !S.trash.length; $('#sp-count').textContent = has ? `${S.notes.length} 個音` : '還沒有音'; draw();
  }

  /* ── 操作 ── */
  const press = (sel, fn) => document.querySelectorAll(sel).forEach(b => b.addEventListener('click', () => { document.querySelectorAll(sel).forEach(q => q.setAttribute('aria-pressed', q === b)); fn(b); }));
  document.querySelectorAll('[data-eg]').forEach(b => b.addEventListener('click', () => example(b.dataset.eg)));
  press('[data-speed]', b => { S.speed = +b.dataset.speed; au.playbackRate = S.speed; }); press('[data-hand]', b => { S.hand = b.dataset.hand; draw(); });
  press('[data-mode]', b => { S.mode = b.dataset.mode; au.muted = S.mode === 'syn'; lastT = au.currentTime; });
  $('#sp-play').onclick = () => playing() ? pause() : play(); $('#sp-go').onclick = listen; $('#sp-stop').onclick = () => S.busy?.abort() || say('正在停下來，等手上這一小段算完');
  $('#sp-again').onclick = () => { if (S.loop) S.loop = null; else { const e = Math.max(Math.min(4, S.dur), au.currentTime); S.loop = [Math.max(0, e - 4), e]; } sync(); };
  $('#sp-seek').oninput = e => { au.currentTime = +e.target.value; lastT = au.currentTime; if (S.loop && (au.currentTime < S.loop[0] || au.currentTime > S.loop[1])) { S.loop = null; sync(); } draw(); };
  $('#sp-undo').onclick = () => { const n = S.trash.pop(); if (n) { S.notes.push(n); S.notes.sort((a, b) => a.on - b.on || a.p - b.p); say(`放回 ${nm(n.p)}`); sync(); } }; $('#sp-split').oninput = e => { S.split = +e.target.value; sync(); };
  $('#sp-from').oninput = $('#sp-len').onchange = cut; $('#sp-file').onchange = async e => { const f = e.target.files[0]; if (f) await open(await f.arrayBuffer(), f.name.replace(/\.\w+$/, '')); e.target.value = ''; };
  const box = $('.demo-box'); box.addEventListener('dragover', e => { e.preventDefault(); box.classList.add('drop'); }); box.addEventListener('dragleave', () => box.classList.remove('drop')); box.addEventListener('drop', async e => { e.preventDefault(); box.classList.remove('drop'); const f = e.dataTransfer.files[0]; if (f) open(await f.arrayBuffer(), f.name.replace(/\.\w+$/, '')); });
  $('#sp-rec').onclick = async () => {
    if (recd) return recd.stop();
    try {
      const st = await navigator.mediaDevices.getUserMedia({ audio: { echoCancellation: false, noiseSuppression: false, autoGainControl: false } }), parts = [], r = recd = new MediaRecorder(st), t0 = Date.now(); pause();
      const tick = setInterval(() => { const s = (Date.now() - t0) / 1000; say(`錄音中 ${fmt(s)}，彈完按「停止錄音」`); if (s > 60) r.stop(); }, 250); $('#sp-rec').textContent = '停止錄音';
      r.ondataavailable = e => parts.push(e.data); r.onstop = async () => { clearInterval(tick); recd = null; $('#sp-rec').textContent = '用麥克風錄'; st.getTracks().forEach(t => t.stop()); open(await new Blob(parts).arrayBuffer(), '我的錄音'); }; r.start();
    } catch (e) { recd = null; say('沒有拿到麥克風。請在瀏覽器允許使用麥克風，或改用上傳檔案', true); }
  };
  $('#sp-midi').onclick = () => { const a = document.createElement('a'); a.href = URL.createObjectURL(new Blob([Engine.midi(S.notes, S.split)], { type: 'audio/midi' })); a.download = `慢慢彈-${S.name.replace(/[\\/:*?"<>|]/g, '')}.mid`; a.click(); setTimeout(() => URL.revokeObjectURL(a.href), 4e3); say(`已下載 MIDI：${S.notes.length} 個音，右手、左手各一軌`); };
  let drag = null; cv.addEventListener('pointerdown', e => { const r = cv.getBoundingClientRect(), x = e.clientX - r.left, y = e.clientY - r.top, kh = Math.min(112, r.height * .27), top = r.height - kh; cv.setPointerCapture(e.pointerId);
    if (y > top) { const hit = Object.keys(KEYS).map(Number).filter(p => x >= KEYS[p][0] && x < KEYS[p][0] + KEYS[p][1]).sort((a, b) => black(b) - black(a)), p = hit.find(p => !black(p) || y < top + kh * .62); if (p) { tone(p, .7, .9); $('#sp-key').textContent = nm(p); } } else drag = [y, au.currentTime, top, x, false]; });   // 觸控上下滑留給網頁捲動，換時間用下面的總覽條
  cv.addEventListener('pointermove', e => { if (!drag) return; const y = e.clientY - cv.getBoundingClientRect().top; if (e.pointerType === 'touch') { if (Math.abs(y - drag[0]) > 8) drag = null; return; } if (!drag[4] && Math.abs(y - drag[0]) < 5) return; drag[4] = true; au.currentTime = Math.max(0, Math.min(S.dur - .01, drag[1] + (y - drag[0]) / drag[2] * 3.2)); lastT = au.currentTime; draw(); }); cv.addEventListener('pointercancel', () => drag = null);
  cv.addEventListener('pointerup', () => { const d = drag; drag = null; if (!d || d[4] || S.busy) return; const near = HIT.map(([a, b, c, e, n]) => [Math.max(a - d[3], d[3] - c, 0) + Math.max(b - d[0], d[0] - e, 0), n]).sort((a, b) => a[0] - b[0])[0];
    if (near && near[0] < 8) { S.notes = S.notes.filter(n => n !== near[1]); S.trash.push(near[1]); say(`已刪掉第 ${near[1].on.toFixed(1)} 秒的 ${nm(near[1].p)}`); sync(); } });
  au.addEventListener('seeked', () => { if (!playing()) draw(); }); new ResizeObserver(() => draw()).observe(cv); matchMedia('(prefers-color-scheme:dark)').addEventListener('change', () => { colors(); draw(); });
  colors(); window.__sp = { S, Engine, open, hit: () => { const h = HIT.find(q => q[1] > 30) || HIT[0]; return h && [(h[0] + h[2]) / 2, (h[1] + h[3]) / 2]; }, get au() { return au; } }; window.__qaReady = example('satie'); document.fonts?.ready.then(() => draw());
}
