import Papa from 'papaparse'; import { fold } from './judge.mjs';
const PLACE = ['城市', '地名', '地點', '城鎮', '縣市', '都市', 'city', 'place', 'town', 'location', 'address', 'name', '地址', '名稱', 'ville', 'stadt', 'ciudad'], COUNTRY = ['國家', '国家', '國別', 'country', 'nation', 'country_code', 'countrycode', 'land', 'pais', '国'];
const isHead = c => { const f = fold(String(c)); return PLACE.includes(f) || COUNTRY.includes(f); };
/** 文字 → {head, rows, place, country}。看不出是表格時，一行就是一個地名（「Paris, France」不會被拆開）。 */
export function read(text, asFile = false) {
  text = text.replace(/^\uFEFF/, '').replace(/\r\n?/g, '\n'); const first = text.split('\n').find(l => l.trim()) || '';
  const cells = Papa.parse(first).data[0] || [], tab = first.includes('\t'), headed = cells.length > 1 && cells.some(isHead);
  if (!(tab || headed || (asFile && cells.length > 1))) {
    const L = text.split('\n').map(l => l.trim()).filter(Boolean).map(l => /^".*"$/.test(l) ? l.slice(1, -1).replace(/""/g, '"') : l), h = L.length > 1 && isHead(L[0]);
    return { head: [h ? L[0] : '地名'], rows: (h ? L.slice(1) : L).map(l => [l]), place: 0, country: -1, list: true };
  }
  const data = Papa.parse(text.trim(), { skipEmptyLines: 'greedy', delimiter: tab ? '\t' : '' }).data, h = data[0].some(isHead) || (asFile && data.length > 1 && !data[0].some(c => /^-?\d+(\.\d+)?$/.test(c)));
  const n = Math.max(...data.map(r => r.length)), head = [...Array(n)].map((_, i) => (h && data[0][i]) || `第 ${i + 1} 欄`), find = L => head.findIndex(x => L.includes(fold(x)));
  let country = find(COUNTRY); const place = PLACE.map(p => head.findIndex(x => fold(x) === p)).find(i => i >= 0) ?? (country === 0 && n > 1 ? 1 : 0); if (country === place) country = -1;
  return { head, rows: (h ? data.slice(1) : data).map(r => head.map((_, i) => r[i] ?? '')), place, country, list: false };
}
const cell = (v, d) => { v = String(v ?? ''); return v.includes(d) || /["\n\r]/.test(v) ? '"' + v.replace(/"/g, '""') + '"' : v; };
export const csv = rows => '\uFEFF' + rows.map(r => r.map(v => cell(v, ',')).join(',')).join('\r\n') + '\r\n';
