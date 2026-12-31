/* 一個 Worker＝一個聽音的人：收 8 秒聲音（16 kHz），回傳每 20 毫秒、88 個琴鍵的機率。
   前處理照 dettato 的 transcriber/frontend.py 重寫；模型是原權重（存成 8 位元，載入時還原成浮點）。 */
importScripts('../../vendor/onnxruntime-web-1.31.1/ort.wasm.min.js');
ort.env.wasm.wasmPaths = new URL('../../vendor/onnxruntime-web-1.31.1/', location.href).href;
ort.env.wasm.numThreads = 1;
let sess, F;

function fftPlan(n) {
  const cos = new Float64Array(n / 2), sin = new Float64Array(n / 2), rev = new Uint32Array(n), bits = Math.log2(n);
  for (let i = 0; i < n / 2; i++) { cos[i] = Math.cos(2 * Math.PI * i / n); sin[i] = Math.sin(2 * Math.PI * i / n); }
  for (let i = 0; i < n; i++) { let r = 0; for (let b = 0; b < bits; b++) if (i >> b & 1) r |= 1 << (bits - 1 - b); rev[i] = r; }
  const win = new Float64Array(n); for (let i = 0; i < n; i++) win[i] = 0.5 - 0.5 * Math.cos(2 * Math.PI * i / n);
  return { n, cos, sin, rev, win, re: new Float64Array(n), im: new Float64Array(n) };
}
function fft(p) {
  const { n, cos, sin, re, im } = p;
  for (let s = 2; s <= n; s <<= 1) {
    const h = s >> 1, st = n / s;
    for (let i = 0; i < n; i += s) for (let j = 0, k = 0; j < h; j++, k += st) {
      const a = i + j, b = a + h, tr = re[b] * cos[k] + im[b] * sin[k], ti = im[b] * cos[k] - re[b] * sin[k];
      re[b] = re[a] - tr; im[b] = im[a] - ti; re[a] += tr; im[a] += ti;
    }
  }
}
function logSpec(x, plan, fb, T) {            // → 每格時間、每個濾波器的 log 能量
  const { n, rev, win, re, im } = plan, R = fb.length, out = new Float32Array(T * R), pw = new Float64Array(n / 2 + 1);
  for (let t = 0; t < T; t++) {
    const s = t * 160 - n / 2;
    for (let i = 0; i < n; i++) { const k = s + i; re[rev[i]] = k >= 0 && k < x.length ? x[k] * win[i] : 0; }
    im.fill(0); fft(plan);
    for (let i = 0; i <= n / 2; i++) pw[i] = re[i] * re[i] + im[i] * im[i];
    for (let r = 0; r < R; r++) { const a = fb[r][0], w = fb[r][1]; let v = 0; for (let i = 0; i < w.length; i++) v += w[i] * pw[a + i]; out[t * R + r] = Math.log(v + F.eps); }
  }
  return out;
}
let P1, P2;
function features(x) {
  const T = 800, N = F.n_bins, C = F.shifts.length + 1, f = new Float32Array(C * T * N), pad = Math.log(F.eps);
  const A = logSpec(x, P1, F.fb, T), B = logSpec(x, P2, F.fbx, T), R = F.fb.length;
  F.shifts.forEach((s, c) => { const a = s - F.lo; for (let t = 0; t < T; t++) for (let k = 0; k < N; k++) f[(c * T + t) * N + k] = a + k < R ? A[t * R + a + k] : pad; });
  f.set(B, (C - 1) * T * N);
  return f;
}
onmessage = async ({ data: m }) => {
  try {
    if (m.init) {
      F = m.front; P1 = fftPlan(F.n_fft); P2 = fftPlan(F.extra[0]);
      sess = await ort.InferenceSession.create(m.model, { executionProviders: ['wasm'], graphOptimizationLevel: 'all' });
      postMessage({ ready: true });
    } else {
      const o = await sess.run({ feat: new ort.Tensor('float32', features(m.x), [1, F.shifts.length + 1, 800, F.n_bins]), one: new ort.Tensor('float32', [1], [1]) });
      const d = o.maps.data; postMessage({ i: m.i, maps: d }, [d.buffer]);
    }
  } catch (e) { postMessage({ error: String(e && e.message || e), i: m.i }); }
};
