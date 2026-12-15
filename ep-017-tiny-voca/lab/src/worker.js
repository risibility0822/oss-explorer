// 臨時對白配音包：在 Web Worker 裡跑 tiny-voca（原專案 js/ 的純 JavaScript 版本，未修改）。
// 跟原專案 js/say.mjs 一樣：一句一段、第 n 段用 seed = n，接起來後用 limited() 壓到 0.99 以下。
import { readGGUF, TinyVoca } from "./tv/tiny-voca.js";
import { fromGGUF } from "./tv/dizione/engine.js";
import { utterancesOf, limited } from "./tv/text.js";

let voca, phonemizer;
async function load(url) {
  const t0 = performance.now();
  const res = await fetch(url);
  if (!res.ok) throw new Error(`模型檔下載失敗（HTTP ${res.status}）`);
  const total = +res.headers.get("content-length") || 0;
  const reader = res.body.getReader();
  const parts = []; let got = 0;
  for (;;) {
    const { done, value } = await reader.read();
    if (done) break;
    parts.push(value); got += value.length;
    postMessage({ type: "progress", got, total });
  }
  const buf = new Uint8Array(got); let at = 0;
  for (const p of parts) { buf.set(p, at); at += p.length; }
  const t1 = performance.now();
  const file = readGGUF(buf.buffer);
  voca = new TinyVoca(file);
  phonemizer = await fromGGUF(file);
  postMessage({ type: "ready", bytes: got, downloadMs: t1 - t0, readyMs: performance.now() - t1, voices: voca.voices, rate: voca.config.sample_rate });
}

function speak({ key, text, voice, speed, pitch }) {
  const t0 = performance.now();
  const parts = utterancesOf(text, phonemizer, voca.config.max_tokens - 12);
  if (!parts.length) return { key, empty: true, ms: performance.now() - t0 };
  const chunks = parts.map(({ ids, stress }, seed) => voca.synthesize(ids, stress, { voice, speed, pitchShift: pitch || 0, seed }).audio);
  const whole = new Float32Array(chunks.reduce((s, c) => s + c.length, 0));
  chunks.reduce((at, c) => (whole.set(c, at), at + c.length), 0);
  const audio = limited(whole);
  return { key, audio, phonemes: parts.map((p) => p.phonemes), ms: performance.now() - t0 };
}

onmessage = async ({ data }) => {
  try {
    if (data.type === "load") await load(data.url);
    else if (data.type === "speak") {
      const r = speak(data);
      postMessage({ type: "spoken", ...r }, r.audio ? [r.audio.buffer] : []);
    }
  } catch (e) {
    postMessage({ type: "error", key: data.key, message: String(e && e.message || e) });
  }
};
