// 產生三支無聲測試影片＋標準答案（每個畫面事件的時間寫死在下面）。A 用來調偵測器，B、C 只拿來驗收。
// 用法：node make_videos.mjs <A|B|C> <輸出資料夾>
import { createRequire } from 'module'; import { spawn } from 'child_process'; import fs from 'fs';
const require = createRequire(import.meta.url); const { chromium } = require('playwright');
const [,, which, out] = process.argv; const FPS = 30;
const V = {
 A: { dur: 9.6, truth: [
  [0.6,'appear','標題出現'],[1.8,'cut','切到 App 畫面'],[2.85,'move','側欄滑進來（2.6–3.1）'],[3.8,'appear','按鈕按下、變色'],
  [4.4,'appear','卡片 1'],[4.7,'appear','卡片 2'],[5.0,'appear','卡片 3'],[5.6,'grow','長條長高（5.6–6.8）'],[7.2,'appear','完成打勾'],[8.1,'cut','切到結尾標誌']] },
 B: { dur: 9, truth: [
  [0.9,'cut','切到清單'],[1.85,'move','清單往上捲（1.5–2.2）'],[2.9,'appear','對話框跳出'],[3.7,'appear','按鈕按下'],[4.3,'cut','切到地圖'],
  [5.4,'move','地圖放大（5.0–5.8）'],[6.5,'appear','圖釘出現'],[7.1,'appear','訊息氣泡'],[8.0,'cut','切到結尾']] },
 C: { dur: 9, truth: [
  [0.7,'appear','打字開始後的提示框'],[1.7,'appear','完成徽章'],[2.6,'cut','切到圖表'],[3.4,'grow','折線畫出（3.4–4.6）'],
  [5.2,'appear','數字落定'],[6.05,'move','卡片翻頁滑走（5.8–6.3）'],[7.0,'appear','通知'],[7.9,'cut','切到結尾']] },
}[which];
const draw = (which, t) => {
  const c = document.querySelector('canvas'), g = c.getContext('2d'), W = 1280, H = 720;
  const F = (s, w = 700) => g.font = `${w} ${s}px "WenQuanYi Zen Hei"`;
  const R = (x, y, w, h, r, f) => { g.fillStyle = f; g.beginPath(); g.roundRect(x, y, w, h, r); g.fill(); };
  const T = (s, x, y, size, f, al = 'left') => { F(size); g.fillStyle = f; g.textAlign = al; g.fillText(s, x, y); };
  const e = (a, b) => { const p = Math.min(1, Math.max(0, (t - a) / (b - a))); return p < .5 ? 4 * p ** 3 : 1 - (-2 * p + 2) ** 3 / 2; };
  const cur = (x, y) => { g.fillStyle = '#111'; g.strokeStyle = '#fff'; g.lineWidth = 2; g.beginPath(); g.moveTo(x, y); g.lineTo(x, y + 26); g.lineTo(x + 7, y + 20); g.lineTo(x + 18, y + 19); g.closePath(); g.fill(); g.stroke(); };
  const at = s => t >= s - 1e-6;
  if (which === 'A') {
    if (!at(1.8)) { g.fillStyle = '#efe9f7'; g.fillRect(0, 0, W, H); if (at(.6)) { T('隨手記帳', 640, 350, 96, '#3d2a63', 'center'); T('三秒記一筆', 640, 430, 40, '#6b5a8c', 'center'); } return; }
    if (at(8.1)) { g.fillStyle = '#3d2a63'; g.fillRect(0, 0, W, H); R(580, 220, 120, 120, 28, '#f4c95d'); T('記', 640, 305, 72, '#3d2a63', 'center'); T('隨手記帳', 640, 430, 56, '#fff', 'center'); return; }
    g.fillStyle = '#faf9fc'; g.fillRect(0, 0, W, H); R(0, 0, W, 72, 0, '#fff'); T('十二月', 40, 48, 32, '#2b2140');
    R(40, 110, 560, 540, 20, '#fff'); T('本月花費', 70, 165, 28, '#6b5a8c');
    const gr = e(5.6, 6.8); [['餐飲', 300, '#7c5cc4'], ['交通', 170, '#f4a259'], ['娛樂', 230, '#4aa3a2']].forEach(([n, h, col], i) => { R(110 + i * 160, 590 - h * gr, 90, Math.max(2, h * gr), 8, col); T(n, 155 + i * 160, 630, 24, '#2b2140', 'center'); });
    const sx = 1280 - 600 * e(2.6, 3.1); R(sx, 72, 600, 648, 0, '#eee7fa'); T('新增一筆', sx + 40, 140, 36, '#2b2140');
    ['午餐 120', '捷運 35', '電影 320'].forEach((s, i) => { if (at(4.4 + i * .3)) { R(sx + 40, 280 + i * 110, 520, 90, 16, '#fff'); T(s, sx + 70, 336 + i * 110, 32, '#2b2140'); } });
    R(sx + 40, 180, 240, 70, 35, at(3.8) ? '#3d2a63' : '#7c5cc4'); T('匯入', sx + 160, 227, 32, '#fff', 'center');
    if (at(7.2)) { g.fillStyle = '#2f9e6e'; g.beginPath(); g.arc(500, 155, 34, 0, 7); g.fill(); g.strokeStyle = '#fff'; g.lineWidth = 8; g.beginPath(); g.moveTo(484, 156); g.lineTo(496, 168); g.lineTo(518, 143); g.stroke(); }
    cur(900 - 40 * e(3.2, 3.7), 420 - 200 * e(3.2, 3.7));
  } else if (which === 'B') {
    if (!at(.9)) { g.fillStyle = '#10313b'; g.fillRect(0, 0, W, H); T('旅行清單', 640, 380, 88, '#fff', 'center'); return; }
    if (at(8)) { g.fillStyle = '#f2b134'; g.fillRect(0, 0, W, H); T('出發吧', 640, 390, 100, '#10313b', 'center'); return; }
    if (!at(4.3)) { g.fillStyle = '#18252b'; g.fillRect(0, 0, W, H); const o = -420 * e(1.5, 2.2); for (let i = 0; i < 12; i++) { R(80, 60 + i * 110 + o, 1120, 90, 12, '#24363e'); R(100, 76 + i * 110 + o, 58, 58, 10, ['#f2b134', '#4bb3a5', '#e4664b'][i % 3]); T(['護照', '充電器', '雨傘', '相機'][i % 4] + ' ' + (i + 1), 190, 118 + i * 110 + o, 32, '#e8eef0'); }
      if (at(2.9)) { R(390, 230, 500, 260, 20, '#f7f7f4'); T('全部打包好了？', 640, 320, 38, '#18252b', 'center'); R(520, 380, 240, 70, 14, at(3.7) ? '#1d6f64' : '#4bb3a5'); T('好了', 640, 427, 32, '#fff', 'center'); } return; }
    const z = 1 + .8 * e(5, 5.8); g.save(); g.fillStyle = '#dfe8dc'; g.fillRect(0, 0, W, H); g.translate(640, 360); g.scale(z, z); g.translate(-640, -360); g.strokeStyle = '#fff'; g.lineWidth = 22; for (let i = 0; i < 9; i++) { g.beginPath(); g.moveTo(i * 170 - 60, -50); g.lineTo(i * 170 + 70, 800); g.stroke(); g.beginPath(); g.moveTo(-50, i * 110); g.lineTo(1350, i * 110 - 60); g.stroke(); } R(500, 420, 260, 90, 30, '#9cc9dd'); g.restore();
    if (at(6.5)) { g.fillStyle = '#e4664b'; g.beginPath(); g.arc(640, 300, 30, 0, 7); g.fill(); g.beginPath(); g.moveTo(614, 314); g.lineTo(666, 314); g.lineTo(640, 366); g.fill(); }
    if (at(7.1)) { R(700, 200, 330, 90, 20, '#fff'); T('集合點在這裡', 730, 257, 34, '#18252b'); }
  } else {
    if (at(7.9)) { g.fillStyle = '#1f2a63'; g.fillRect(0, 0, W, H); T('下次見', 640, 390, 96, '#fff', 'center'); }
    else if (!at(2.6)) { g.fillStyle = '#fff'; g.fillRect(0, 0, W, H); R(140, 140, 1000, 90, 16, '#eceff8'); T('怎麼讓報表自己更新'.slice(0, Math.floor(t / .12)), 170, 200, 40, '#1f2a63'); if (at(.7)) { R(140, 250, 1000, 220, 16, '#dfe5fb'); T('試試看：自動更新', 170, 310, 32, '#1f2a63'); } if (at(1.7)) { R(930, 520, 210, 80, 40, '#2f9e6e'); T('已啟用', 1035, 573, 34, '#fff', 'center'); } }
    else { g.fillStyle = '#eef1fb'; g.fillRect(0, 0, W, H); const x = -1300 * e(5.8, 6.3); R(80 + x, 80, 1120, 560, 24, '#fff'); g.strokeStyle = '#4a63d8'; g.lineWidth = 10; g.beginPath(); const p = Math.min(1, Math.max(0, (t - 3.4) / 1.2)); for (let i = 0; i <= 100 * p; i++) { const X = 140 + x + i * 8, Y = 520 - i * 3 - 40 * Math.sin(i / 9); i ? g.lineTo(X, Y) : g.moveTo(X, Y); } g.stroke(); if (at(5.2)) T('+42%', 1130 + x, 180, 72, '#2f9e6e', 'right'); if (at(7)) { R(860, 40, 380, 100, 20, '#1f2a63'); T('報表已更新', 890, 102, 34, '#fff'); } }
    // C 加上每格不同的顆粒雜訊（像手機拍螢幕）
    let s = Math.round(t * 30) * 7919 + 1; const im = g.getImageData(0, 0, W, H), d = im.data; for (let i = 0; i < d.length; i += 4) { s = (s * 1103515245 + 12345) & 0x7fffffff; const n = (s >> 16) % 17 - 8; d[i] += n; d[i + 1] += n; d[i + 2] += n; } g.putImageData(im, 0, 0);
  }
};
const b = await chromium.launch(); const p = await b.newPage(); await p.setContent('<canvas width=1280 height=720></canvas>');
const name = `${out}/video-${which}.mp4`;
const ff = spawn('ffmpeg', ['-v','error','-y','-f','image2pipe','-framerate',String(FPS),'-c:v','mjpeg','-i','-','-c:v','libx264','-threads','1','-preset','medium','-crf','23','-pix_fmt','yuv420p','-movflags','+faststart',name], { stdio: ['pipe','inherit','inherit'] });
await p.evaluate(`window.draw=${draw}`);
for (let i = 0; i < V.dur * FPS; i++) { const u = await p.evaluate(([w, t]) => { draw(w, t); return document.querySelector('canvas').toDataURL('image/jpeg', .95); }, [which, i / FPS]); ff.stdin.write(Buffer.from(u.split(',')[1], 'base64')); }
ff.stdin.end(); await new Promise(r => ff.on('close', r)); await b.close();
fs.writeFileSync(`${out}/truth-${which}.json`, JSON.stringify({ video: `video-${which}.mp4`, fps: FPS, dur: V.dur, truth: V.truth.map(([t, kind, what]) => ({ t, kind, what })) }, null, 1));
