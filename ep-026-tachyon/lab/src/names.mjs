// 「這是不是它的完整名字？」一張只有 32 位元指紋的表：每筆＝fnv1a(整理過的名字 + 編號)。誤認機率約萬分之一。
export const norm = s => s.normalize('NFKD').replace(/\p{M}/gu, '').toLowerCase().replace(/臺/g, '台').replace(/[^\p{L}\p{N}]+/gu, '');
export const mark = (s, id) => { const t = norm(s) + '|' + id; let h = 0x811c9dc5; for (let i = 0; i < t.length; i++) { h ^= t.charCodeAt(i); h = Math.imul(h, 0x01000193); } return h >>> 0; };
export function table(buf) { const T = new Uint32Array(buf); return (s, id) => { const k = mark(s, id); let a = 0, b = T.length - 1; while (a <= b) { const m = (a + b) >> 1; if (T[m] === k) return true; if (T[m] < k) a = m + 1; else b = m - 1; } return false; }; }
