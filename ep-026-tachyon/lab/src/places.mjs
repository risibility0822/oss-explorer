// 把一列資料變成一個問題：認出最後一段是不是國家，是的話改用 Tachyon 的國家篩選。
import { fold, junk } from './judge.mjs';
let map;
const EXTRA = { us: ['usa', 'u.s.', 'u.s.a.', 'america', '美國', '美国'], gb: ['uk', 'u.k.', 'great britain', 'england', 'scotland', 'wales', 'northern ireland', '英國', '英国'], kr: ['south korea', 'korea', '韓國', '南韓', '韩国'], ae: ['uae'], cz: ['czech republic', 'czechia'], ru: ['russia', '俄國'], tw: ['taiwan', '台灣', '臺灣', '台湾'], cn: ['china', '中國', '中国', '中國大陸'], ci: ["cote d'ivoire", 'ivory coast'], cd: ['congo (kinshasa)', 'dr congo'], cg: ['congo (brazzaville)'], mm: ['burma', 'myanmar'], mk: ['macedonia'], sz: ['swaziland'], tr: ['turkey', 'türkiye', '土耳其'], va: ['vatican'], hk: ['hong kong', '香港'], mo: ['macau', 'macao', '澳門'], nl: ['netherlands', 'holland', '荷蘭'], ps: ['palestine'], cv: ['cape verde'], tl: ['east timor'] };
export const CODES = 'AF AX AL DZ AS AD AO AI AG AR AM AW AU AT AZ BS BH BD BB BY BE BZ BJ BM BT BO BQ BA BW BR IO VG BN BG BF BI KH CM CA CV KY CF TD CL CN CX CC CO KM CK CR HR CU CW CY CZ CD DK DJ DM DO TL EC EG SV GQ ER EE SZ ET FK FO FJ FI FR GF PF GA GM GE DE GH GI GR GL GD GP GU GT GG GN GW GY HT HN HK HU IS IN ID IR IQ IE IM IL IT CI JM JP JE JO KZ KE KI XK KW KG LA LV LB LS LR LY LI LT LU MO MG MW MY MV ML MT MH MQ MR MU YT MX FM MD MC MN ME MS MA MZ MM NA NR NP NL NC NZ NI NE NG NU NF KP MK MP NO OM PK PW PS PA PG PY PE PH PN PL PT PR QA CG RE RO RU RW BL SH KN LC MF PM VC WS SM ST SA SN RS SC SL SG SX SK SI SB SO ZA GS KR SS ES LK SD SR SJ SE CH SY TW TJ TZ TH TG TK TO TT TN TR TM TC TV UM VI UG UA AE GB US UY UZ VU VA VE VN WF EH YE ZM ZW'.split(' ');
export function countryCode(s) {
  if (!map) { map = new Map(); for (const lang of ['en', 'zh-Hant', 'zh-Hans', 'ja', 'ko', 'es', 'fr', 'de']) { const d = new Intl.DisplayNames([lang], { type: 'region' }); for (const c of CODES) { const n = fold(d.of(c)); if (!map.has(n)) map.set(n, c.toLowerCase()); } } for (const [c, a] of Object.entries(EXTRA)) for (const n of a) map.set(fold(n), c); }
  return map.get(fold(s)) || '';
}
const US = 'AL Alabama,AK Alaska,AZ Arizona,AR Arkansas,CA California,CO Colorado,CT Connecticut,DE Delaware,FL Florida,GA Georgia,HI Hawaii,ID Idaho,IL Illinois,IN Indiana,IA Iowa,KS Kansas,KY Kentucky,LA Louisiana,ME Maine,MD Maryland,MA Massachusetts,MI Michigan,MN Minnesota,MS Mississippi,MO Missouri,MT Montana,NE Nebraska,NV Nevada,NH New Hampshire,NJ New Jersey,NM New Mexico,NY New York,NC North Carolina,ND North Dakota,OH Ohio,OK Oklahoma,OR Oregon,PA Pennsylvania,RI Rhode Island,SC South Carolina,SD South Dakota,TN Tennessee,TX Texas,UT Utah,VT Vermont,VA Virginia,WA Washington,WV West Virginia,WI Wisconsin,WY Wyoming,DC District of Columbia';
const CA = 'AB Alberta,BC British Columbia,MB Manitoba,NB New Brunswick,NL Newfoundland and Labrador,NS Nova Scotia,ON Ontario,PE Prince Edward Island,QC Quebec,SK Saskatchewan';
const STATE = new Map([[US, 'us'], [CA, 'ca']].flatMap(([t, cc]) => t.split(',').map(x => [x.slice(0, 2), { name: x.slice(3), cc }])));
/** 一列 → 依序要試的問法 [{q, cc}]。home＝整份清單的預設國家。 */
export function asks(place, country = '', home = '') {
  if (junk(place)) return [{ q: place, cc: '', junk: true }];
  const L = base(place, country, home), out = [...L], tw = place.trim().match(/^(?:台灣|臺灣)?(.{2}[市縣])(.{1,3}?[區鄉鎮市])(.*)$/u);
  // 「台中市大安區」：兩段都要對上；門牌查不到就說只查到區；再不行退到縣市
  if (tw && /\p{sc=Han}/u.test(tw[2])) { const c = tw[1].replace(/臺/g, '台'); out.length = 0; out.push({ q: `${tw[2]}, ${c}`, cc: 'tw', ...(tw[3].trim() ? { note: `只查到${tw[2]}，沒查門牌` } : {}) }); out.push({ q: c, cc: 'tw', note: `只查到${tw[1]}，沒查到${tw[2]}` }); return out; }
  // 「Taipei City」「高雄市」：去掉尾巴再查一次（Kansas City 這種本來就叫 City 的，第一次就對上了）
  for (const t of L) { const [h, ...r] = t.q.split(','), k = h.replace(/\s+city$/i, '').replace(/^city of\s+/i, '').replace(/^(.{2,})[市]$/u, '$1'); if (k !== h) out.push({ ...t, q: [k, ...r].join(','), cut: true }); }
  return out;
}
function base(place, country, home) {
  const clean = place.replace(/，/g, ',').replace(/臺/g, '台').replace(/\s+/g, ' ').trim(), c = country.trim(), out = [];
  const iso = x => /^[A-Z]{2}$/.test(x) && CODES.includes(x) ? x.toLowerCase() : '';
  const split = s => { const i = s.lastIndexOf(','); return i > 0 ? [s.slice(0, i).trim(), s.slice(i + 1).trim()] : [s, '']; };
  const state = (s, cc) => { const [h, t] = split(s), st = STATE.get(t); return st && (!cc || cc === st.cc) ? { q: h + ', ' + st.name, cc: st.cc } : null; };
  if (c) { const cc = countryCode(c) || iso(c.toUpperCase()); if (!cc) return [{ q: clean + ', ' + c, cc: '' }]; const s = state(clean, cc); if (s) out.push(s); out.push({ q: clean, cc }); return out; }
  const [h, t] = split(clean);
  if (t) { const s = state(clean), cc = countryCode(t); if (s) out.push(s); if (cc) { const s2 = state(h, cc); if (s2) out.push(s2); out.push({ q: h, cc }); const f = [...STATE.values()].find(x => fold(x.name) === fold(t)); if (f) out.push({ q: clean, cc: f.cc }); } else if (iso(t)) out.push({ q: h, cc: iso(t) }); }
  if (t && !out.length) { const f = [...STATE.values()].find(x => fold(x.name) === fold(t)); if (f) out.push({ q: clean, cc: f.cc }); }
  if (!out.length) { if (home) out.push({ q: clean, cc: home }); else out.push({ q: clean, cc: '' }); }
  return out;
}
