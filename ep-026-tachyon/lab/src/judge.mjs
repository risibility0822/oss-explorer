// 判斷一列「可以直接用」還是「要你看一眼」。Tachyon 只給候選和比對細節，這段是本集加的。
import { norm } from './names.mjs';
export const fold = s => s.normalize('NFKD').replace(/\p{M}/gu, '').toLowerCase().trim();
export const RATIO = 10;
const JUNK = new Set(['na', 'nan', 'null', 'none', 'nil', 'test', 'testing', 'unknown', 'tbd', 'todo', 'other', 'others', 'xxx', 'asdf', 'online', 'remote', '無', '不明', '未知', '其他', '測試', '線上', '待定', '沒有']);
export const junk = q => { const n = norm(q); return n.length < 2 && !/\p{sc=Han}/u.test(n) || JUNK.has(n) || /^\d+$/.test(n); };
const rank = h => h.properties.type === 'country' ? 0 : h.properties.type === 'state' ? 1 : 2;
// Tachyon 把人口折進 importance（0.05 + 0.015·ln(人口+1)，封頂 0.29），反推回來比大小
const pop = h => Math.exp(((h.properties.debug?.importance ?? 0.05) - 0.05) / 0.015);
const km = (p, r) => { const k = Math.PI / 180, [o, l] = p.geometry.coordinates, [u, v] = r.geometry.coordinates; return 12742 * Math.asin(Math.sqrt(Math.sin((v - l) * k / 2) ** 2 + Math.cos(l * k) * Math.cos(v * k) * Math.sin((u - o) * k / 2) ** 2)); };
/** full(名字, 編號)：這是不是那個地方的完整名字（names.mjs）。回傳 {s, why, hits}，hits 可能重排。 */
export function judge(q, hits, full) {
  if (!hits.length) return { s: 'none', why: '資料裡沒有這個地方', hits };
  const parts = q.split(/[,，]/).map(x => x.trim()).filter(Boolean), isFull = h => full(parts[0] || q, h.properties.osm_id) || full(q, h.properties.osm_id);
  // 找同名時放寬：「大同」和「大同市」「大同區」算同一個名字
  const loose = h => isFull(h) || /\p{sc=Han}$/u.test(parts[0] || '') && [...'市區区縣县鎮镇鄉乡'].some(x => full(parts[0].replace(/(.{2,})[市區区縣县鎮镇鄉乡]$/u, '$1') + x, h.properties.osm_id));
  const complete = h => !(h.properties.debug?.words || []).some(w => w.match === 'none'), F = hits.filter(h => isFull(h) && complete(h));
  // 使用者寫了州或縣市，就先選那一州的（Kansas City, Kansas）
  if (F.length > 1 && parts[1]) { const st = h => [h.properties.state].some(x => x && norm(x) === norm(parts[1])); F.sort((x, y) => st(y) - st(x)); }
  if (F.length) { if (F[0] !== hits[0]) hits = [...F, ...hits.filter(h => !F.includes(h))]; }
  const a = hits[0], d = a.properties.debug || {}, miss = (d.words || []).filter(w => w.match === 'none').map(w => w.word);
  if (!F.length) {
    if (d.match === 'partial' || miss.length) return { s: 'bad', why: miss.length ? `沒對上「${miss.join('、')}」` : '只對上一部分', hits };
    if (parts.length > 1 && rank(a) === 0) return { s: 'bad', why: '只找到國家，沒找到城市', hits };
    const w = (d.words || []).find(w => w.match === 'typo');
    return { s: 'look', why: w ? `「${w.word}」當成「${w.matched}」` : '名字不完全一樣', hits };
  }
  if (parts.length > 1 && rank(a) === 0) return { s: 'bad', why: '只找到國家，沒找到城市', hits };
  const nation = h => h.properties.countrycode, apart = h => km(a, h) > 50 || (km(a, h) > 12 && nation(h) === nation(a) && h.properties.state && a.properties.state && h.properties.state !== a.properties.state);
  const all = hits.filter(h => h !== a && complete(h) && loose(h) && apart(h) && !(nation(h) === nation(a) && rank(h) !== rank(a)));
  // 人口不明（資料是 0）又在同一國，沒辦法比大小，也要提醒
  const big = all.filter(h => pop(h) * RATIO >= pop(a) || (pop(h) < 1.5 && nation(h) === nation(a) && pop(a) < 1e6));
  if (big.length) { const o = big.find(h => fold(h.properties.name) !== fold(a.properties.name)), g = big.reduce((x, h) => pop(h) > pop(x) ? h : x); return { s: 'look', why: pop(g) > pop(a) * 5 ? `也可能是大得多的 ${g.properties.name}` : o && big.length === 1 ? `也可能是 ${o.properties.name}` : `還有 ${all.length}${all.length >= 9 ? ' 個以上' : ' 個'}同名`, hits }; }
  return { s: 'ok', why: all.length ? '同名的都小很多' : '', hits };
}
/** 依序試幾種問法：有圓點就用圓點，其次第一個「請看一眼」，再其次「可能不對」。 */
export function solve(tries, search, full) {
  let look = null, bad = null, last = null;
  for (const t of tries) {
    const r = { ...(t.junk ? { s: 'none', why: '不像地名', hits: [] } : judge(t.q, search(t.q, t.cc), full)), t };
    if (r.s === 'ok' && t.cut && pop(r.hits[0]) < 1e5) { r.s = 'look'; r.why = `去掉「City／市」才對上 ${r.hits[0].properties.name}`; } // Gotham City 不該安靜地變成英國的 Gotham 村
    if (r.s === 'ok' && t.note) { r.s = 'look'; r.why = t.note; } if (r.s === 'ok') return r; if (r.s === 'look') look ??= r; else if (r.s === 'bad') bad ??= r; last ??= r;
  }
  return look || bad || last;
}
