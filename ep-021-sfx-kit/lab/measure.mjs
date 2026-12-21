// 真 Chromium 裡跑原型：A、B、C 三支影片的偵測對標準答案；輸出的 MP4 解開量聲音偏移、比對畫面封包。
// 用法（repo 根目錄先開 http 伺服器）：node measure.mjs http://127.0.0.1:8021/ep-021-sfx-kit/ <暫存資料夾> [A B C]
import { createRequire } from 'module'; import { execFileSync as x } from 'child_process'; import fs from 'fs'; import path from 'path'; import { fileURLToPath } from 'url';
const require = createRequire(import.meta.url), { chromium } = require('playwright'), here = path.dirname(fileURLToPath(import.meta.url));
const [,, URL_, tmp, ...ids] = process.argv; fs.mkdirSync(tmp, { recursive: true });
const pcm = (f) => { const b = x('ffmpeg', ['-v','error','-i',f,'-vn','-ac','1','-ar','48000','-f','f32le','-'], { maxBuffer: 1e9 }); return new Float32Array(b.buffer.slice(b.byteOffset, b.byteOffset + b.length)); };
const pkts = (f) => x('ffmpeg', ['-v','error','-i',f,'-map','0:v:0','-c','copy','-bsf:v','h264_mp4toannexb','-f','framemd5','-'], { encoding: 'utf8' }).split('\n').filter((l) => l && l[0] !== '#').map((l) => l.split(',').map((s) => s.trim()).at(-1));
const br = await chromium.launch(); const res = {};
await Promise.all((ids.length ? ids : ['A', 'B', 'C']).map(async (id) => {
  const pg = await br.newPage({ acceptDownloads: true }); pg.on('pageerror', (e) => console.error(id, e.message));
  await pg.goto(URL_); await pg.evaluate(() => window.__qaReady);
  const t0 = Date.now(); await pg.setInputFiles('#sx-file', `${here}/videos/video-${id}.mp4`);
  await pg.waitForFunction((n) => document.getElementById('sx-src').textContent.includes(n) && !window.SX.busy, `video-${id}`, { timeout: 60000 }); const scanMs = Date.now() - t0;
  const cues = await pg.evaluate(() => SX.cues.map(({ t, kind, sound, area, start, end }) => ({ t, kind, sound, area, start, end })));
  const { truth } = JSON.parse(fs.readFileSync(`${here}/videos/truth-${id}.json`)); const used = new Set();
  const rows = truth.map((g) => { let b = -1; cues.forEach((c, i) => { const d = Math.abs(c.t - g.t); if (!used.has(i) && d <= 0.1 && (b < 0 || d < Math.abs(cues[b].t - g.t))) b = i; }); if (b >= 0) used.add(b); return { ...g, found: b >= 0 ? +cues[b].t.toFixed(3) : null, foundKind: b >= 0 ? cues[b].kind : null, sound: b >= 0 ? cues[b].sound : null, offMs: b >= 0 ? Math.round((cues[b].t - g.t) * 1000) : null }; });
  const extra = cues.filter((_, i) => !used.has(i)).map((c) => ({ t: +c.t.toFixed(3), kind: c.kind, area: +c.area.toFixed(4) }));
  const get = async (b, f) => { const [d] = await Promise.all([pg.waitForEvent('download', { timeout: 60000 }), pg.click(b)]); await d.saveAs(`${tmp}/${f}`); await pg.waitForFunction(() => !SX.busy); return `${tmp}/${f}`; };
  const wav = await get('#sx-wav', `${id}.wav`), mp4 = await get('#sx-mp4', `${id}.mp4`), last = await pg.evaluate(() => window.__sxLast);
  // 聲音偏移：MP4 解出來的音軌跟混音原檔做互相關，±60 毫秒內找最像的位移
  const a = pcm(wav), b = pcm(mp4); let best = [-1e9, 0]; for (let lag = -2880; lag <= 2880; lag++) { let s = 0; for (let i = 3000; i < Math.min(a.length, b.length) - 3000; i += 3) s += a[i] * b[i + lag]; if (s > best[0]) best = [s, lag]; }
  const p0 = pkts(`${here}/videos/video-${id}.mp4`), p1 = pkts(mp4);
  res[id] = { scanMs, found: used.size, total: truth.length, extra, maxOffMs: Math.max(...rows.filter((r) => r.found !== null).map((r) => Math.abs(r.offMs))), rows, export: { ...last, ms: Math.round(last.ms) }, audioLagMs: +(best[1] / 48).toFixed(2), videoPackets: p0.length, identicalPackets: p0.filter((h, i) => h === p1[i]).length };
  await pg.close();
}));
await br.close();
fs.writeFileSync(`${here}/out/measure.json`, JSON.stringify(res, null, 1));
for (const id of Object.keys(res).sort()) { const r = res[id]; console.log(id, `${r.found}/${r.total}`, 'extra', JSON.stringify(r.extra), 'maxOff', r.maxOffMs, 'lag', r.audioLagMs, 'pk', r.identicalPackets + '/' + r.videoPackets, 'scan', r.scanMs, JSON.stringify(r.export)); for (const q of r.rows) console.log('   ', q.t, q.kind, '→', q.found, q.foundKind, q.sound); }
