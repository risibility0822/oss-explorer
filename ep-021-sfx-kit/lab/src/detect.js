// 畫面變化 → 時刻。輸入：每格的 {t, area, mean}（跟前一格比：變動像素比例、平均亮度差）。純函式，Node 與瀏覽器共用。
export const PIX = 14;            // 一個像素亮度差超過這個值才算「變了」
export function diffGray(a, b) {
  let n = 0, s = 0;
  for (let i = 0; i < a.length; i++) { const d = Math.abs(a[i] - b[i]); if (d > PIX) n++; s += d; }
  return { area: n / a.length, mean: s / a.length };
}
const median = (v) => { const s = [...v].sort((x, y) => x - y); return s.length ? s[s.length >> 1] : 0; };
export function detect(fr, sens = 1) {
  if (fr.length < 2) return [];
  const base = median(fr.map((f) => f.area));
  const thr = Math.max(0.0016 / sens, base * 2.5 + 0.0008);   // 雜訊多的影片自動提高門檻
  const low = Math.max(0.0001, base * 1.5 + 0.0001);
  const dt = median(fr.slice(1).map((f, i) => f.t - fr[i].t)) || 1 / 30;
  const out = [];
  let i = 0;
  const push = (a, b) => {                                     // a..b（含）是一段連續變化
    // 段落裡突然跳高的一格＝瞬間事件，先切出來
    let start = a;
    for (let k = a; k <= b; k++) {
      const near = []; for (let j = Math.max(a, k - 4); j <= Math.min(b, k + 4); j++) if (j !== k) near.push(fr[j].area);
      const spike = fr[k].area > 0.01 && b - a >= 4 && fr[k].area > 4 * Math.max(median(near), thr) ;
      if (spike) { if (k - 1 >= start) seg(start, k - 1); one(k, k); start = k + 1; }
    }
    if (start <= b) seg(start, b);
  };
  const one = (a, b) => {
    const pk = Math.max(...fr.slice(a, b + 1).map((f) => f.area));
    out.push({ t: fr[a].t, start: fr[a].t, end: fr[b].t, area: pk, kind: pk > 0.45 ? 'cut' : 'appear' });
  };
  const seg = (a, b) => {
    const len = fr[b].t - fr[a].t + dt;
    if (len <= 0.11) return one(a, b);
    const part = fr.slice(a, b + 1), pk = Math.max(...part.map((f) => f.area));
    const w = part.reduce((s, f) => s + f.mean, 0);
    const mid = part.reduce((s, f) => s + f.mean * f.t, 0) / w; // 變化的重心＝動得最快的地方
    out.push({ t: pk > 0.05 ? mid : fr[a].t, start: fr[a].t, end: fr[b].t, area: pk, kind: pk > 0.05 ? 'move' : 'grow' });
  };
  while (i < fr.length) {
    if (fr[i].area <= thr) { i++; continue; }
    let j = i, gap = 0, last = i;
    while (j + 1 < fr.length && gap <= 2) { j++; if (fr[j].area > thr) { last = j; gap = 0; } else gap++; }
    // 慢慢開始的動作：往前找到真正開始動的那一格（用低一點的門檻）
    let a = i; while (a > 1 && last - i > 3 && fr[a - 1].area > low && !(out.length && fr[a - 1].t <= out[out.length - 1].end)) a--;
    push(a, last); i = last + 1;
  }
  // 太近的（0.12 秒內）只留變化大的
  const r = [];
  for (const e of out.sort((x, y) => x.t - y.t)) {
    const p = r[r.length - 1];
    if (p && e.t - p.t < 0.12) { if (e.area > p.area) r[r.length - 1] = e; } else r.push(e);
  }
  return r;
}
// 時刻 → 建議音效（依 sfx-kit 的 GUIDE.md 對照表）
export function suggest(ev, dur) {
  const out = ev.map((e) => ({ ...e }));
  const small = out.filter((e) => e.kind === 'appear');
  // 連續出現的一串（間隔 0.6 秒內、至少 3 個、大小接近）用一階一階往上的音
  for (let i = 0; i < small.length;) {
    let j = i; while (j + 1 < small.length && small[j + 1].t - small[j].t <= 0.6 && Math.max(small[j + 1].area, small[j].area) < 3 * Math.min(small[j + 1].area, small[j].area)) j++;
    if (j - i >= 2) for (let k = i; k <= Math.min(j, i + 4); k++) small[k].sound = `tone-step-${k - i + 1}`;
    i = j + 1;
  }
  const lastCut = [...out].reverse().find((e) => e.kind === 'cut');
  for (const e of out) {
    if (e.sound) continue;
    const len = e.end - e.start;
    if (e.kind === 'cut') e.sound = e === lastCut && dur - e.t < 3 && dur - e.t > 0.7 ? 'sting-warm-short' : e.t >= 0.679 ? 'reverse-whoosh-medium-soft' : 'whoosh-fast-medium';
    else if (e.kind === 'move') e.sound = len <= 0.4 ? 'whoosh-fast-soft' : len <= 0.8 ? 'whoosh-medium-soft' : 'whoosh-slow-soft';
    else if (e.kind === 'grow') e.sound = len < 0.75 ? 'data-countup-short' : len < 1.5 ? 'data-countup-medium' : 'data-countup-long';
    else e.sound = e.area > 0.12 ? 'pop-large-in' : e.area > 0.02 ? 'pop-medium-in' : 'click-button-medium';
  }
  return out;
}
