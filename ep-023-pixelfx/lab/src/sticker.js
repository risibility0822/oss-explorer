// 表情貼機核心：瀏覽器和 Node 共用。特效全部由 pixelfx 原始碼繪製，這裡只做三件事：
// 1. 把任何圖變成 pixelfx 的「角色」（遮罩＋每一格的顏色） 2. 逐格畫出來 3. 壓成符合平台上限的 GIF
import { createFrame, clearFrame, createFx, composite, painterFor, actorAlphaOf } from "pixelfx";
import { GIFEncoder, quantize, applyPalette } from "gifenc/dist/gifenc.esm.js";

export const FRAME = 64;                 // 畫布 64×64 格，放大兩倍就是 128×128
export const LIMITS = {
  slack: { name: "Slack", bytes: 128 * 1000, frames: 50 },
  discord: { name: "Discord", bytes: 256 * 1000, frames: 400 },   // Discord 沒有公開的格數規定，400 是我們自己設的
};

/** RGBA → pixelfx 的角色。只有 alpha 過半的格子算身體，四周的空白會先裁掉。 */
export function makeActor({ w, h, data }) {
  let x0 = w, y0 = h, x1 = -1, y1 = -1;
  for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) if (data[(y * w + x) * 4 + 3] > 127) {
    if (x < x0) x0 = x; if (x > x1) x1 = x; if (y < y0) y0 = y; if (y > y1) y1 = y;
  }
  if (x1 < 0) return null;
  const W = x1 - x0 + 1, H = y1 - y0 + 1, mask = { w: W, h: H, data: new Uint8Array(W * H) }, pixels = new Uint32Array(W * H);
  for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) {
    const s = ((y + y0) * w + x + x0) * 4;
    if (data[s + 3] <= 127) continue;
    mask.data[y * W + x] = 1;
    pixels[y * W + x] = ((255 << 24) | (data[s + 2] << 16) | (data[s + 1] << 8) | data[s]) >>> 0;
  }
  return { mask, pixels, x: -Math.floor(W / 2), y: -H, w: W, h: H, k: 2, head: [0, -H], chest: [0, -Math.round(H * 0.66)], eyes: [[Math.round(W * 0.36), Math.round(H * 0.42)], [Math.round(W * 0.64), Math.round(H * 0.42)]] };
}

function drawBody(p, a, alpha) {
  if (alpha <= 0) return;
  for (let y = 0; y < a.h; y++) for (let x = 0; x < a.w; x++) {
    const c = a.pixels[y * a.w + x];
    if (c) alpha >= 1 ? p.px(a.x + x, a.y + y, c) : p.dot(a.x + x, a.y + y, c, alpha);
  }
}

/** 光暈碰到畫布邊會出現直線切口，最外 6 格漸弱（做法同 pixelfx 的 edgeFade）。 */
function edgeFade(f, E = 6) {
  const { w, h, light: L } = f;
  for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) {
    const e = Math.min(x, y, w - 1 - x, h - 1 - y), i = y * w + x, l = L[i];
    if (e >= E || !(l & 0xffffff)) continue;
    const u = (e + 0.5) / E, k = u * u * (3 - 2 * u);
    L[i] = Math.round((l & 255) * k) | (Math.round(((l >>> 8) & 255) * k) << 8) | (Math.round(((l >>> 16) & 255) * k) << 16);
  }
}

/** 畫出每一格。one-shot 前面加 hold 秒靜止的本人，讓人先看清楚是誰。 */
export function renderFrames(mod, actor, { fps = 20, size = FRAME, ground = 60, seconds, hold = 0.5, palette, seed, bg = null } = {}) {
  const meta = mod.meta, D = meta.duration, len = Math.min(seconds ?? D, D);
  const n = Math.max(2, Math.round(len * fps)), pre = meta.loop ? 0 : Math.round(hold * fps);
  const fx = createFx(mod, { x: size / 2, y: ground, actor, ...(palette ? { palette } : {}), ...(seed ? { seed } : {}) });
  const f = createFrame(size, size), frames = [];
  const shot = (still) => {
    clearFrame(f);
    if (!still) fx.draw(f, "back");
    const t = meta.loop ? fx.t % D : Math.min(fx.t, D);
    drawBody(painterFor(f).place(size / 2, ground), actor, still ? 1 : actorAlphaOf(mod, t, fx.options));
    if (!still) { fx.draw(f, "front"); edgeFade(f); }
    frames.push(composite(f, new Uint8ClampedArray(size * size * 4), bg));
  };
  for (let i = 0; i < pre; i++) shot(true);
  // 取樣率用整除迴圈長度的間隔，迴圈首尾才接得起來
  const dt = len / n;
  for (let i = 0; i < n; i++) { if (i) fx.update(dt); shot(false); }
  return { size, frames, delay: dt, fps: 1 / dt };
}

const BAYER = [0, 8, 2, 10, 12, 4, 14, 6, 3, 11, 1, 9, 15, 7, 13, 5];
/** GIF 每一格只有「有」或「沒有」，半透明的光用網點取捨。 */
export function hardAlpha(rgba, size) {
  const out = new Uint8ClampedArray(rgba);
  for (let y = 0; y < size; y++) for (let x = 0; x < size; x++) {
    const i = (y * size + x) * 4, a = out[i + 3] / 255;
    const on = a >= 0.3 + 0.55 * ((BAYER[((y & 3) << 2) | (x & 3)] + 0.5) / 16);
    if (on) out[i + 3] = 255; else out[i] = out[i + 1] = out[i + 2] = out[i + 3] = 0;
  }
  return out;
}

const up = (idx, s, k) => {
  if (k === 1) return idx;
  const o = new Uint8Array(s * k * s * k);
  for (let y = 0; y < s * k; y++) for (let x = 0; x < s * k; x++) o[y * s * k + x] = idx[((y / k) | 0) * s + ((x / k) | 0)];
  return o;
};

/** 一次編碼：全部格子共用一張色表，第 0 色留給透明。 */
export function encode(r, { colors = 256, scale = 2 } = {}) {
  const { size, frames } = r, hard = frames.map((f) => hardAlpha(f, size));
  let n = 0; for (const f of hard) for (let i = 3; i < f.length; i += 4) if (f[i]) n++;
  const all = new Uint8ClampedArray(Math.max(1, n) * 4); let j = 0;
  for (const f of hard) for (let i = 0; i < f.length; i += 4) if (f[i + 3]) { all[j++] = f[i]; all[j++] = f[i + 1]; all[j++] = f[i + 2]; all[j++] = 255; }
  const pal = quantize(all, colors - 1, { format: "rgb565" }), table = [[0, 0, 0], ...pal], gif = GIFEncoder();
  hard.forEach((f, i) => {
    const idx = applyPalette(f, pal, "rgb565");
    for (let p = 0; p < idx.length; p++) idx[p] = f[p * 4 + 3] ? idx[p] + 1 : 0;
    // GIF 的時間單位是 1/100 秒：累計後取差，避免愈播愈慢
    const cs = Math.max(2, Math.round((i + 1) * r.delay * 100) - Math.round(i * r.delay * 100));
    gif.writeFrame(up(idx, size, scale), size * scale, size * scale, { ...(i ? {} : { palette: table, repeat: 0 }), delay: cs * 10, transparent: true, transparentIndex: 0, dispose: 2 });
  });
  gif.finish();
  return { bytes: gif.bytes(), frames: hard.length, colors: table.length };
}

// 由好到省：每個流暢度都從 256 色往下試，減到 64 色（很慢時到 16 色）還放不下，才少播幾格
export const LADDER = [20, 15, 12, 10, 8, 6, 5].flatMap((fps) => [256, 128, 64, ...(fps <= 10 ? [32] : []), ...(fps <= 8 ? [16] : [])].map((c) => [fps, c]));

/** 一格一格往下試，第一個同時符合檔案大小和格數上限的就用。 */
export function fit(mod, actor, limit, opts = {}) {
  let tries = 0, last = null, cache = {};
  for (const [fps, colors] of LADDER) {
    const r = (cache[fps] ??= renderFrames(mod, actor, { ...opts, fps }));
    if (r.frames.length > limit.frames) continue;
    tries++;
    const g = encode(r, { colors });
    last = { ...g, fps, maxColors: colors, tries, ok: g.bytes.length <= limit.bytes, seconds: r.frames.length * r.delay };
    if (last.ok) return last;
  }
  return last ?? { ok: false, tries };
}
