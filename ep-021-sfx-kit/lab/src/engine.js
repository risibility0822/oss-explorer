// 讀影片、混音、輸出。影片本身不重新壓縮：畫面封包原樣搬過去，只加一條音軌。
import { Input, ALL_FORMATS, BlobSource, CanvasSink, EncodedPacketSink, AudioBufferSink, Output, BufferTarget,
  Mp4OutputFormat, WebMOutputFormat, EncodedVideoPacketSource, AudioBufferSource, canEncodeAudio } from 'mediabunny';
import { diffGray } from './detect.js';
export const RATE = 48000;

export async function openVideo(blob) {
  const input = new Input({ source: new BlobSource(blob), formats: ALL_FORMATS });
  const video = await input.getPrimaryVideoTrack();
  if (!video) throw new Error('這個檔案裡沒有影片畫面');
  const audio = await input.getPrimaryAudioTrack();
  const t0 = await video.getFirstTimestamp(), end = await video.computeDuration();
  return { input, video, audio, t0, dur: end - t0, canDecode: await video.canDecode() };
}
export async function scan(v, onProgress = () => {}, shouldStop = () => false) {
  const w = 192, sink = new CanvasSink(v.video, { width: w, poolSize: 2 });
  const fr = []; let prev = null, n = 0;
  for await (const { canvas, timestamp } of sink.canvases()) {
    if (shouldStop()) throw new Error('stopped');
    const g = canvas.getContext('2d', { willReadFrequently: true }), d = g.getImageData(0, 0, canvas.width, canvas.height).data;
    const cur = new Uint8Array(canvas.width * canvas.height);
    for (let i = 0, j = 0; j < cur.length; i += 4, j++) cur[j] = (d[i] * 77 + d[i + 1] * 150 + d[i + 2] * 29) >> 8;
    const r = prev ? diffGray(prev, cur) : { area: 0, mean: 0 };
    fr.push({ t: timestamp - v.t0, ...r }); prev = cur;
    if (++n % 15 === 0) { onProgress((timestamp - v.t0) / v.dur); await new Promise((r) => setTimeout(r)); }
  }
  return fr;
}
export async function originalAudio(v) {      // 原本的聲音（有的話）解成一段 AudioBuffer，跟畫面同一條時間軸
  if (!v.audio || !(await v.audio.canDecode())) return null;
  const n = Math.ceil(v.dur * RATE), out = new AudioBuffer({ length: n, sampleRate: RATE, numberOfChannels: 2 });
  const ctx = new OfflineAudioContext(2, n, RATE);
  for await (const { buffer, timestamp } of new AudioBufferSink(v.audio).buffers()) {
    const s = ctx.createBufferSource(); s.buffer = buffer; s.connect(ctx.destination);
    const at = timestamp - v.t0; at >= 0 ? s.start(at) : s.start(0, -at);
  }
  const r = await ctx.startRendering();
  for (const c of [0, 1]) out.copyToChannel(r.getChannelData(c), c);
  return out;
}
// sfx-kit 的規則：開始時間＝要對準的時刻 − sync.at；小於 0 就從頭切掉
export const startOf = (cue, snd, align) => cue.t - (align ? snd.at : 0);
export function schedule(ctx, dest, cue, snd, buf, { align = true, voice = false, offset = 0, base = 0 }) {
  const s = ctx.createBufferSource(), g = ctx.createGain();
  s.buffer = buf; g.gain.value = 10 ** (((cue.db || 0) + (voice ? snd.vo : 0)) / 20);
  s.connect(g).connect(dest);
  const at = startOf(cue, snd, align) - offset;
  if (at + buf.duration <= 0) return null;
  at >= 0 ? s.start(base + at) : s.start(base, -at);
  return s;
}
export async function mix(v, cues, getSnd, getBuf, orig, opt) {
  const ctx = new OfflineAudioContext(2, Math.ceil(v.dur * RATE), RATE);
  if (orig) { const s = ctx.createBufferSource(); s.buffer = orig; s.connect(ctx.destination); s.start(0); }
  for (const c of cues) schedule(ctx, ctx.destination, c, getSnd(c.sound), await getBuf(c.sound), opt);
  const b = await ctx.startRendering();
  let pk = 0; for (const c of [0, 1]) for (const x of b.getChannelData(c)) if (Math.abs(x) > pk) pk = Math.abs(x);
  const k = pk > 0.97 ? 0.97 / pk : 1;       // 疊太大聲時整軌等比例降，不會破音
  if (k < 1) for (const c of [0, 1]) { const d = b.getChannelData(c); for (let i = 0; i < d.length; i++) d[i] *= k; }
  return { buffer: b, peak: pk, scaled: k };
}
export async function exportVideo(v, buffer, onProgress = () => {}) {
  const codec = await v.video.getCodec?.() ?? v.video.codec;
  const mp4 = new Mp4OutputFormat({ fastStart: 'in-memory' });
  const useMp4 = mp4.getSupportedVideoCodecs().includes(codec) && codec !== 'vp8';
  const format = useMp4 ? mp4 : new WebMOutputFormat();
  let acodec = useMp4 ? 'aac' : 'opus', encoder = '瀏覽器內建';
  if (useMp4 && !(await canEncodeAudio('aac', { sampleRate: RATE, numberOfChannels: 2, bitrate: 192000 }))) {
    const { registerAacEncoder } = await import('@mediabunny/aac-encoder'); registerAacEncoder(); encoder = 'FFmpeg AAC（WASM）';
  }
  const out = new Output({ format, target: new BufferTarget() });
  const vs = new EncodedVideoPacketSource(codec), as = new AudioBufferSource({ codec: acodec, bitrate: 192000 });
  out.addVideoTrack(vs, { rotation: await v.video.getRotation() }); out.addAudioTrack(as);
  await out.start();
  const cfg = await v.video.getDecoderConfig(); let first = true, n = 0;
  // 聲音跟畫面交錯著送，檔案才能邊載邊播
  const audio = (async () => { await as.add(buffer); as.close(); })();
  for await (const p of new EncodedPacketSink(v.video).packets()) {
    await vs.add(p.clone({ timestamp: Math.max(0, p.timestamp - v.t0) }), first ? { decoderConfig: cfg } : undefined);
    first = false; if (++n % 30 === 0) onProgress(Math.min(1, (p.timestamp - v.t0) / v.dur));
  }
  vs.close(); await audio; await out.finalize();
  return { blob: new Blob([out.target.buffer], { type: useMp4 ? 'video/mp4' : 'video/webm' }), ext: useMp4 ? 'mp4' : 'webm', acodec, encoder, packets: n };
}
export function wav(b) {
  const n = b.length, dv = new DataView(new ArrayBuffer(44 + n * 4)), s = (o, t) => [...t].forEach((c, i) => dv.setUint8(o + i, c.charCodeAt(0)));
  s(0, 'RIFF'); dv.setUint32(4, 36 + n * 4, true); s(8, 'WAVEfmt '); dv.setUint32(16, 16, true); dv.setUint16(20, 1, true); dv.setUint16(22, 2, true);
  dv.setUint32(24, RATE, true); dv.setUint32(28, RATE * 4, true); dv.setUint16(32, 4, true); dv.setUint16(34, 16, true); s(36, 'data'); dv.setUint32(40, n * 4, true);
  const L = b.getChannelData(0), R = b.getChannelData(1);
  for (let i = 0; i < n; i++) { dv.setInt16(44 + i * 4, Math.max(-1, Math.min(1, L[i])) * 32767, true); dv.setInt16(46 + i * 4, Math.max(-1, Math.min(1, R[i])) * 32767, true); }
  return new Blob([dv.buffer], { type: 'audio/wav' });
}
