/* 聲音 → 音符。切成 8 秒的窗、分給幾個 Worker 同時算、把重疊的結果平均，再挑出音符。
   照 dettato 2.0.1 的 transcriber/core.py、decode.py、grouper/retune.py 重寫；後三個模型（修音符、分樂器、鼓）沒有搬進來。 */
const Engine = (() => {
  const SR = 16000, W = 8 * SR, STEP = 4 * SR, FW = 400, HOP = 0.02, K = 88;
  let pool = null, assets = null;

  async function fetchModel(url, onP) {
    const r = await fetch(url); if (!r.ok) throw new Error('模型下載失敗（' + r.status + '），請重新整理再試');
    const total = 17083000, rd = r.body.getReader(), parts = []; let n = 0;
    for (;;) { const { done, value } = await rd.read(); if (done) break; parts.push(value); n += value.length; onP(Math.min(1, n / total)); }
    const a = new Uint8Array(n); let o = 0; for (const p of parts) { a.set(p, o); o += p.length; } return a;
  }
  const size = () => { const q = +new URLSearchParams(location.search).get('w'); if (q) return Math.min(8, q); const c = navigator.hardwareConcurrency || 2, phone = matchMedia('(pointer:coarse)').matches; return phone ? Math.min(2, c >> 1 || 1) : Math.max(1, Math.min(4, c >> 1)); };
  async function load(onP) {
    if (pool) return pool;
    assets = assets || await Promise.all([fetchModel('app/dettato-w8.onnx', onP), fetch('app/front.json').then(r => r.json())]);
    const ws = [];
    try {
      await Promise.all(Array.from({ length: size() }, () => new Promise((ok, no) => {
        const w = new Worker('app/worker.js'); ws.push(w); w.onerror = e => no(new Error(e.message || '背景程式開不起來'));
        w.onmessage = ({ data }) => data.ready ? ok() : no(new Error(data.error)); w.postMessage({ init: true, model: assets[0], front: assets[1] });
      })));
    } catch (e) { ws.forEach(w => w.terminate()); throw e; }
    return pool = ws;
  }

  /* 調音：量整段錄音離標準音高多遠（單位：分，100 分＝一個半音） */
  function tuning(y) {
    const n = 8192, hop = 1024; if (y.length < n) return [0, 0];
    const cents = [], f0 = []; for (let c = 1200 * Math.log2(65 / 440); c < 1200 * Math.log2(1000 / 440); c += 5) { cents.push(c); f0.push(440 * 2 ** (c / 1200)); }
    const win = Float64Array.from({ length: n }, (_, i) => 0.5 - 0.5 * Math.cos(2 * Math.PI * i / (n - 1))), bits = 13;
    const rev = new Uint32Array(n); for (let i = 0; i < n; i++) { let r = 0; for (let b = 0; b < bits; b++) if (i >> b & 1) r |= 1 << (bits - 1 - b); rev[i] = r; }
    const co = new Float64Array(n / 2), si = new Float64Array(n / 2); for (let i = 0; i < n / 2; i++) { co[i] = Math.cos(2 * Math.PI * i / n); si[i] = Math.sin(2 * Math.PI * i / n); }
    const re = new Float64Array(n), im = new Float64Array(n), S = new Float64Array(n / 2 + 1), sal = new Float64Array(f0.length); let zr = 0, zi = 0, ws = 0;
    for (let s = 0; s + n <= y.length; s += hop) {
      for (let i = 0; i < n; i++) re[rev[i]] = y[s + i] * win[i]; im.fill(0);
      for (let z = 2; z <= n; z <<= 1) { const h = z >> 1, st = n / z; for (let i = 0; i < n; i += z) for (let j = 0, k = 0; j < h; j++, k += st) { const a = i + j, b = a + h, tr = re[b] * co[k] + im[b] * si[k], ti = im[b] * co[k] - re[b] * si[k]; re[b] = re[a] - tr; im[b] = im[a] - ti; re[a] += tr; im[a] += ti; } }
      for (let i = 0; i <= n / 2; i++) S[i] = Math.sqrt(Math.hypot(re[i], im[i]));
      let mx = 0; for (let j = 0; j < f0.length; j++) { let v = 0; for (let h = 1; h <= 6; h++) { const b = h * f0[j] * n / SR; if (b >= n / 2 - 1) continue; const k = Math.floor(b), w = b - k; v += .85 ** (h - 1) * ((1 - w) * S[k] + w * S[k + 1]); } sal[j] = v; if (v > mx) mx = v; }
      if (mx > 0) for (let j = 1; j < f0.length - 1; j++) { const a = sal[j - 1], b = sal[j], c = sal[j + 1]; if (b > a && b >= c && b > .5 * mx) { const d = Math.max(-1, Math.min(1, .5 * (a - c) / (a - 2 * b + c - 1e-12))), p = 2 * Math.PI * (cents[j] + d * 5) / 100; zr += b * Math.cos(p); zi += b * Math.sin(p); ws += b; } }
    }
    return ws ? [Math.atan2(zi, zr) * 100 / (2 * Math.PI), Math.hypot(zr, zi) / ws] : [0, 0];
  }
  /* 任何取樣率的單聲道 → 16 kHz；rate＞1 代表放快（音高一起變高） */
  async function to16k(x, sr, rate = 1) {
    const c = new OfflineAudioContext(1, Math.max(1, Math.ceil(x.length / sr / rate * SR)), SR), b = c.createBuffer(1, x.length, sr); b.copyToChannel(x, 0);
    const s = c.createBufferSource(); s.buffer = b; s.playbackRate.value = rate; s.connect(c.destination); s.start(); return (await c.startRendering()).getChannelData(0);
  }

  /* onPart(maps, 完成幾窗, 共幾窗)：每算完一窗就回報一次 */
  async function listen(x, sr, { onLoad = () => {}, onPart = () => {}, signal } = {}) {
    let y = await to16k(x, sr); const [cents, strength] = tuning(y); let r = 1;
    if (Math.abs(cents) >= 10 && strength >= .12) { r = 2 ** (-cents / 1200); y = await to16k(x, sr, r); }
    const ws = await load(onLoad); if (signal?.aborted) throw new DOMException('', 'AbortError');
    const pad = W / 2, T = Math.ceil(y.length / SR / HOP), starts = []; for (let s = 0; s < y.length + pad; s += STEP) starts.push(s);
    const sum = new Float32Array(6 * T * K), wt = new Float32Array(T), hann = Float32Array.from({ length: FW }, (_, i) => .5 - .5 * Math.cos(2 * Math.PI * (i + 1) / (FW + 1)));
    const maps = { T, r, cents: r === 1 ? 0 : cents, data: new Float32Array(6 * T * K) }; let next = 0, done = 0;
    const add = (i, d) => {
      const g0 = Math.round(starts[i] / SR / HOP) - pad / SR / HOP, a = Math.max(0, g0), b = Math.min(T, g0 + FW);
      for (let t = a; t < b; t++) { const w = hann[t - g0]; wt[t] += w; for (let h = 0; h < 6; h++) for (let k = 0; k < K; k++) { const q = (h * T + t) * K + k; sum[q] += w * d[(h * FW + t - g0) * K + k]; maps.data[q] = sum[q] / wt[t]; } }
    };
    await Promise.all(ws.map(w => new Promise((ok, no) => {
      const give = () => {
        if (signal?.aborted) return no(new DOMException('', 'AbortError')); if (next >= starts.length) return ok();
        const i = next++, s = starts[i] - pad, seg = new Float32Array(W); const a = Math.max(0, s), b = Math.min(y.length, s + W); if (b > a) seg.set(y.subarray(a, b), a - s); w.postMessage({ i, x: seg }, [seg.buffer]);
      };
      w.onmessage = ({ data }) => { if (data.error) return no(new Error(data.error)); if (signal?.aborted) return no(new DOMException('', 'AbortError')); add(data.i, data.maps); onPart(maps, ++done, starts.length); give(); };
      w.onerror = e => no(new Error(e.message)); give();
    }))).catch(e => { ws.forEach(w => w.terminate()); pool = null; throw e; });
    return maps;
  }

  /* 機率 → 音符（decode.py）。th：越低抓越多音 */
  function decode(m, th = .25) {
    const { T, data, r } = m, notes = [], at = (h, t, k) => data[(h * T + t) * K + k], clip = v => Math.max(-.5, Math.min(.5, v));
    const refine = (h, t, k) => { const C = at(h, t, k), A = t > 0 ? at(h, t - 1, k) : C, B = t + 1 < T ? at(h, t + 1, k) : C, d = 2 * (C - Math.min(A, B)); return d <= 1e-6 ? 0 : clip((B - A) / d); };
    const peak = (h, t, k, z) => { const p = at(h, t, k); return p >= z && p > (t ? at(h, t - 1, k) : -1) && p >= (t + 1 < T ? at(h, t + 1, k) : -1); };
    for (let v = 0; v < 2; v++) for (let k = 0; k < K; k++) {
      const H = v * 3, on = v ? th + .05 : th; let ons = []; for (let t = 0; t < T; t++) if (peak(H, t, k, on)) ons.push(t);
      if (!ons.length) continue;
      const drop = new Set(); for (const o of [...ons].sort((a, b) => at(H, b, k) - at(H, a, k))) if (!drop.has(o)) for (const q of ons) if (q !== o && Math.abs(q - o) <= 3) drop.add(q);
      ons = ons.filter(o => !drop.has(o));
      ons.forEach((t0, i) => {
        const nx = i + 1 < ons.length ? ons[i + 1] : T; let ef = t0 + 1, eo = t0 + 2;
        const low = t => at(H + 1, t, k) < .4 && (t + 1 >= T || at(H + 1, t + 1, k) < .4); while (ef < T && !low(ef)) ef++; while (eo < T && !peak(H + 2, eo, k, .3)) eo++;
        const u0 = t0 + refine(H, t0, k), u1 = eo < T && eo <= Math.min(ef, nx) ? eo + refine(H + 2, eo, k) : ef <= nx ? ef - .5 : nx + (nx < T ? refine(H, nx, k) : 0);
        notes.push({ on: Math.max(0, u0 * HOP * r), off: Math.max(u1 * HOP, u0 * HOP + .03) * r, p: 21 + k, c: at(H, t0, k), v });
      });
    }
    /* 同一個鍵、30 毫秒內的重複音只留一個（鋼琴同一鍵不能同時按兩次） */
    notes.sort((a, b) => a.on - b.on || a.p - b.p); const last = {};
    return notes.filter(n => { const q = last[n.p]; if (q && n.on - q.on < .03) { q.off = Math.max(q.off, n.off); return false; } last[n.p] = n; return true; });
  }

  /* 音符 → 標準 MIDI 檔；兩手各一軌 */
  function midi(notes, split) {
    const TPB = 480, tick = s => Math.round(s * TPB * 2), vl = n => { const b = [n & 127]; while (n >>= 7) b.unshift(n & 127 | 128); return b; }, str = s => [...new TextEncoder().encode(s)];
    const chunk = (id, b) => [...str(id), b.length >>> 24, b.length >> 16 & 255, b.length >> 8 & 255, b.length & 255, ...b];
    const track = (name, ns, ch) => {
      const ev = []; for (const n of ns) { ev.push([tick(n.on), 1, [0x90 | ch, n.p, Math.round(45 + 65 * n.c)]], [Math.max(tick(n.on) + 1, tick(n.off)), 0, [0x80 | ch, n.p, 0]]); }
      ev.sort((a, b) => a[0] - b[0] || a[1] - b[1]); const nm = str(name), out = [0, 255, 3, nm.length, ...nm, 0, 0xC0 | ch, 0]; let t = 0; for (const e of ev) { out.push(...vl(e[0] - t), ...e[2]); t = e[0]; } return chunk('MTrk', [...out, 0, 255, 47, 0]);
    };
    const R = notes.filter(n => n.p >= split), L = notes.filter(n => n.p < split), tr = [chunk('MTrk', [0, 255, 81, 3, 7, 161, 32, 0, 255, 47, 0])]; if (R.length) tr.push(track('Right', R, 0)); if (L.length) tr.push(track('Left', L, 1));
    return new Uint8Array([...chunk('MThd', [0, 1, 0, tr.length, TPB >> 8, TPB & 255]), ...tr.flat()]);
  }
  return { listen, decode, midi, load, size, get workers() { return pool ? pool.length : 0; } };
})();
