import Papa from "papaparse";
import { unzipSync } from "fflate";
import { cutPath, bridge, mask, nest, shelf } from "./engine.js";
import { pdf, svg, dpi, zip, CREDIT } from "./export.js";
const $ = id => document.getElementById(id), BASE = new URL("./", document.currentScript.src).href;
const MARGIN = 10, GAP = 1.5, PAPER = { a4: [210, 297], letter: [215.9, 279.4], a5: [148, 210] };
const S = { list: new Map(), own: new Map(), sel: null, page: 0, layout: null, art: new Map(), run: 0, miss: [], busy: true, ready: false };
window.SM = S;
let DB, LANG, byKey, others;

// ── 名字比對 ──
const norm = s => s.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase().replace(/[’'`´]/g, "").replace(/[-‐–]/g, " ").replace(/臺/g, "台").replace(/\s+/g, " ").trim();
const clean = s => s.replace(/^\s*(?:[-*•‧]|\d+[.)、])\s*/, "").replace(/^\s*\d+\s*[x×*]\s*/i, "").replace(/\s*[x×*]\s*\d+\s*$/i, "").replace(/\s*[(（[].*?[)）\]]\s*$/, "").trim();
async function load() {
  const j = await (await grab(BASE + "birds.json")).json(); LANG = j.langs; DB = new Map(); byKey = new Map();
  for (const [id, w, h, names, alt] of j.birds) DB.set(id, { id, w, h, names, alt, sci: id.replace(/_/g, " ") });
  const put = (k, id) => { for (const q of [norm(k), norm(clean(k))]) if (q && !byKey.has(q)) byKey.set(q, id); };
  for (const b of DB.values()) { put(b.sci, b.id); put(b.names[1], b.id); put(b.names[0], b.id); }
  for (const b of DB.values()) b.names.forEach(n => put(n, b.id));
  for (const b of DB.values()) b.alt.forEach(n => put(n, b.id));
}
const WHY = { open: "有貼紙，只是這次沒收進來", ncnd: "參考照片禁止商用或改作，沒收錄", reserved: "參考照片保留所有權利，沒收錄", unrecorded: "參考照片沒記授權，沒收錄", mixed: "參考照片有些授權不公開，沒收錄", none: "沒有參考照片，只照文字畫，沒收錄", other: "參考照片授權較特殊，沒收錄" };
async function why(names) {
  if (!names.length) return [];
  if (!others) { const m = new Map(); for (const r of await (await grab(BASE + "others.json")).json()) for (const n of [r[0], r[1], ...r[2].split("|"), r[3]]) if (n && !m.has(norm(n))) m.set(norm(n), r); others = m; }
  const cand = [...DB.values()];
  return names.map(n => {
    const k = norm(n), o = others.get(k); if (o) return { n, why: WHY[o[4]] };
    if (/\bsp\.?$|\/|\bhybrid\b| x /i.test(n)) return { n, why: "不是單一種鳥" };
    const cjk = /[\u3040-\u9fff]/.test(k); let best = [];
    if (k.length >= (cjk ? 2 : 4)) {
      best = cand.filter(b => (cjk ? [b.names[0], ...b.alt] : [b.names[1]]).some(x => x && norm(x).includes(k)));
      if (!best.length) best = cand.map(b => [Math.min(dist(k, norm(b.names[1])), dist(k, norm(b.names[0] || "＿＿＿＿＿＿"))), b]).filter(([d]) => d <= (cjk ? 1 : 3)).sort((a, b) => a[0] - b[0]).map(x => x[1]);
    }
    return { n, why: "找不到這個名字", hint: best.slice(0, 3).map(b => b.id) };
  });
}
function dist(a, b) { if (Math.abs(a.length - b.length) > 3) return 9; let p = Array.from({ length: b.length + 1 }, (_, i) => i); for (let i = 1; i <= a.length; i++) { const q = [i]; for (let j = 1; j <= b.length; j++) q[j] = Math.min(p[j] + 1, q[j - 1] + 1, p[j - 1] + (a[i - 1] !== b[j - 1])); p = q; } return p[b.length]; }
const qty = s => Math.max(1, Math.min(99, +(s.match(/[x×*]\s*(\d+)\s*$/i)?.[1] || s.match(/^\s*(\d+)\s*[x×*]/i)?.[1] || 1)));
/** 純文字清單（「麻雀 x3」＝印 3 張），或 eBird／Merlin 等匯出的 CSV（有 Scientific Name 或 Common Name 欄） */
export function parse(text) {
  text = text.replace(/^\ufeff/, "");
  if (/^[^\n]*(scientific name|common name)/i.test(text)) {
    const r = Papa.parse(text, { header: true, skipEmptyLines: true, transformHeader: h => h.trim().toLowerCase() }).data;
    return r.map(o => [o["scientific name"], o["common name"]].filter(Boolean).map(clean)).filter(a => a.length);
  }
  return text.split(/[\n,，、;；\t]+/).map(t => Object.assign([clean(t)], { n: qty(t) })).filter(a => a[0]);
}
function match(rows) {
  const ids = [], miss = [], seen = new Set(), num = new Map();
  for (const names of rows) {
    // 學名多一個亞種字時，退回兩個字再找一次
    const id = names.map(n => byKey.get(norm(n)) || (/^[A-Z][a-z]+ [a-z]+ [a-z]+$/.test(n) && byKey.get(norm(n.split(" ").slice(0, 2).join(" "))))).find(Boolean);
    if (id) { if (!seen.has(id)) { seen.add(id); ids.push(id); num.set(id, names.n || 1); } } else { const n = names.at(-1); if (!seen.has(n)) { seen.add(n); miss.push(n); } }
  }
  return { ids, miss, num };
}

// ── 一張貼紙：圖＋名牌 → 外形 ──
const pics = new Map();
const wait = ms => new Promise(r => setTimeout(r, ms)), packs = new Map();
async function grab(url) { // 主機忙的時候（503）等一下再試，最多 5 次
  for (let i = 0; ; i++) { try { const r = await fetch(url); if (r.ok) return r; if (r.status === 404) i = 9; } catch { /* 斷線也重試 */ } if (i >= 4) throw new Error("下載失敗：" + url); await wait(300 * 2 ** i); }
}
const usePack = async k => { try { for (const [n, v] of Object.entries(unzipSync(new Uint8Array(await (await grab(`${BASE}set-${k}.zip`)).arrayBuffer())))) packs.set(n.replace(".webp", ""), new Blob([v], { type: "image/webp" })); } catch { /* 整包拿不到就一張一張抓 */ } };
const pic = id => { if (!pics.has(id)) { const p = (async () => { const i = new Image(); i.src = S.own.has(id) ? S.own.get(id).url : URL.createObjectURL(packs.get(id) || await (await grab(`${BASE}birds/${encodeURIComponent(id)}.webp`)).blob()); await i.decode(); return i; })(); p.catch(() => pics.delete(id)); pics.set(id, p); } return pics.get(id); };
const canvas = (w, h) => Object.assign(document.createElement("canvas"), { width: Math.ceil(w), height: Math.ceil(h) });
const FONT = '"Noto Sans TC","Noto Sans SC","Noto Sans JP",system-ui,sans-serif';
export const nameOf = (id, lang = $("sm-lang").value) => { if (S.own.has(id)) return S.own.get(id).name; const b = DB.get(id); if (lang === "sci") return b.sci; return b.names[LANG.indexOf(lang === "none" ? "zh-Hant" : lang)] || b.names[1]; };
function wrap(c, t, max) {
  if (c.measureText(t).width <= max) return [t];
  const tok = /[\u3040-\u9fff]/.test(t) ? [...t] : t.split(/(?<=[ -])/); let best = [t], bw = Infinity;
  for (let i = 1; i < tok.length; i++) { const L = [tok.slice(0, i).join("").trim(), tok.slice(i).join("").trim()], w = Math.max(...L.map(x => c.measureText(x).width)); if (w < bw) { bw = w; best = L; } }
  return best;
}
// 尺寸一律 mm，畫的時候乘 ppm
async function build(id, o) {
  const im = await pic(id), long = Math.max(im.width, im.height), w = o.size * im.width / long, h = o.size * im.height / long, pad = o.border + 1.5 + 1;
  const label = o.lang === "none" ? "" : nameOf(id, o.lang), mc = canvas(1, 1).getContext("2d"); let fs = Math.max(2.3, Math.min(3.4, o.size * .075)), lines = [], lw = 0, lh = 0;
  if (label) { mc.font = `700 ${fs * 20}px ${FONT}`; lines = wrap(mc, label, Math.max(o.size * .8, 20) * 20); lw = Math.max(...lines.map(l => mc.measureText(l).width)) / 20 + 2; lh = lines.length * fs * 1.22 + .9; }
  const W = Math.max(w, lw) + 2 * pad, ppm = Math.min(8, 340 / o.size), ix = (W - w) / 2, iy = pad, lx = (W - lw) / 2;
  let ly = pad + h - .4, on, H, gw, gh, up = 0;
  for (; ; up += .8) { // 名牌要跟圖連成一塊；碰不到就往上移
    H = Math.max(iy + h, label ? ly - up + lh : 0) + pad; gw = Math.ceil(W * ppm); gh = Math.ceil(H * ppm);
    const c = canvas(gw, gh), x = c.getContext("2d", { willReadFrequently: true }); x.drawImage(im, ix * ppm, iy * ppm, w * ppm, h * ppm); if (label) x.fillRect(lx * ppm, (ly - up) * ppm, lw * ppm, lh * ppm);
    const d = x.getImageData(0, 0, gw, gh).data; on = new Uint8Array(gw * gh); let any = 0; for (let i = 0; i < on.length; i++) if (d[i * 4 + 3] > 100) { on[i] = 1; any++; }
    if (!any) throw new Error("全透明");
    if (!label || up > h * .8) break;
    const t = new Uint8Array(on.length); // 只看名牌正上方有沒有圖
    let touch = 0; const y0 = Math.max(0, Math.floor((ly - up - o.border) * ppm)), im2 = canvas(gw, gh).getContext("2d", { willReadFrequently: true }); im2.drawImage(im, ix * ppm, iy * ppm, w * ppm, h * ppm);
    const e = im2.getImageData(Math.floor(lx * ppm), y0, Math.ceil(lw * ppm), Math.ceil((o.border + 1) * ppm)).data; for (let i = 3; i < e.length; i += 4) if (e[i] > 100) touch++;
    if (touch > ppm * ppm * .8) break;
  }
  let p = cutPath(on, gw, gh, ppm, o.border); if (p.pieces > 1) p = cutPath(bridge(on, gw, gh, ppm), gw, gh, ppm, o.border);
  const paint = (dppm, bg) => { const c = canvas(W * dppm, H * dppm), x = c.getContext("2d"); x.imageSmoothingQuality = "high"; const line = () => { x.beginPath(); p.ring.forEach(([a, q], i) => x[i ? "lineTo" : "moveTo"](a * dppm, q * dppm)); x.closePath(); };
    x.fillStyle = "#fff"; if (bg) x.fillRect(0, 0, c.width, c.height); line(); x.fill(); x.save(); line(); x.clip(); x.drawImage(im, ix * dppm, iy * dppm, w * dppm, h * dppm);
    if (label) { const r = 1.1 * dppm, X = lx * dppm, Y = (ly - up) * dppm; x.fillStyle = "#fff"; x.beginPath(); x.roundRect(X, Y, lw * dppm, lh * dppm, r); x.fill(); x.fillStyle = "#16181b"; x.font = `700 ${fs * dppm}px ${FONT}`; x.textAlign = "center"; x.textBaseline = "middle"; lines.forEach((l, i) => x.fillText(l, W / 2 * dppm, Y + (.55 + fs * .6 + i * fs * 1.22) * dppm)); }
    x.restore(); return c; };
  const xs = p.ring.map(q => q[0]), ys = p.ring.map(q => q[1]), box = [Math.min(...xs), Math.min(...ys)]; box.push(Math.max(...xs) - box[0], Math.max(...ys) - box[1]);
  return { at: [ix, iy, w, h], ring: p.ring, area: p.area, pieces: p.pieces, W, H, box, w: box[2], h: box[3], paint, view: paint(5), mask: mask(p.ring, GAP), dpi: Math.round(long / o.size * 25.4) };
}

// ── 排版與預覽 ──
const opt = () => ({ size: +$("sm-size").value, lang: $("sm-lang").value, border: +$("sm-border").value, paper: $("sm-paper").value, copies: +$("sm-copies").value, fill: $("sm-fill").checked });
const say = (t, k = "") => { $("sm-say").textContent = t; $("sm-say").dataset.k = k; };
const tick = () => new Promise(r => setTimeout(r));
const count = id => S.list.get(id) * opt().copies;
async function make() {
  const run = ++S.run, o = opt(), ids = [...S.list.keys()].filter(i => S.list.get(i) > 0); S.busy = true; lock();
  if (!ids.length) { S.layout = null; S.busy = false; say(S.miss.length ? "一隻都沒對上。看下面的說明，或先試一個範例。" : "先貼上鳥單，或按一個範例。", S.miss.length ? "bad" : ""); $("sm-facts").textContent = ""; $("sm-pages").hidden = true; draw(); lock(); return; }
  const bad = []; let done = 0; const q = [...ids];
  const work = async () => { while (q.length && run === S.run) { const id = q.shift(), k = [id, o.size, o.lang, o.border].join("|"); if (S.art.get(id)?.k !== k) try { const a = await build(id, o); if (run !== S.run) return; a.k = k; S.art.set(id, a); } catch (e) { bad.push(id); } if (++done % 6 === 0) { say(`正在描外形：${done}／${ids.length}`); await tick(); } } };
  say(`正在描外形：0／${ids.length}`); await Promise.all([work(), work(), work(), work()]); if (run !== S.run) return;
  say("正在排版…"); await tick();
  const [PW, PH] = PAPER[o.paper], W = PW - 2 * MARGIN, H = PH - 2 * MARGIN, items = ids.filter(i => !bad.includes(i)).map(i => ({ key: i, n: S.list.get(i) * o.copies, ...pickArt(i) }));
  const t = performance.now(), r = nest(items, W, H, { fill: o.fill }); r.ms = performance.now() - t; r.shelf = shelf(items, W, H, GAP); r.items = items;
  for (const b of bad) if (S.own.has(b)) S.list.delete(b);
  S.layout = { ...r, W: PW, H: PH, credit: items.some(i => !S.own.has(i.key) && !r.tooBig.includes(i.key)) }; S.page = Math.min(S.page, Math.max(0, r.pages.length - 1)); S.busy = false;
  const total = r.pages.reduce((a, p) => a + p.length, 0);
  if (!r.pages.length) say("貼紙比紙還大，把尺寸調小一點。", "bad"); else say(`${total} 張貼紙，${r.pages.length} 頁`, "ok");
  const low = Math.min(...items.map(i => S.art.get(i.key).dpi)), planned = items.reduce((a, i) => a + i.n, 0);
  $("sm-facts").textContent = [o.fill || planned < 6 ? "" : r.shelf.pages > r.pages.length ? `用長方形框排，要 ${r.shelf.pages} 頁` : "", r.extra ? `補滿多印 ${r.extra} 張` : "", r.tooBig.length ? `${r.tooBig.length} 種太大放不下` : "", r.left.length ? `最多 40 頁，還有 ${r.left.length} 張沒排進去` : "", bad.length ? `${bad.length} 張圖下載失敗或讀不出來，改一下鳥單會再試` : "", low < 200 ? `圖只有 ${low} dpi（每英寸的點數，200 以上才清楚），近看會糊` : ""].filter(Boolean).join("；");
  if (S.sel && !S.list.has(S.sel)) S.sel = null; draw(); lock(); info();
}
const pickArt = i => { const a = S.art.get(i); return { mask: a.mask, area: a.area, w: a.w, h: a.h }; };
function lock() { const off = S.busy || !S.layout?.pages.length; ["sm-pdf", "sm-zip"].forEach(i => $(i).disabled = off); $("sm-paperbox").toggleAttribute("data-wait", S.busy); }
function outline(x, ring, k, dx, dy) { x.beginPath(); ring.forEach(([a, b], i) => x[i ? "lineTo" : "moveTo"]((a + dx) * k, (b + dy) * k)); x.closePath(); }
function ruler(PW, k, r) { // 紙上面那把公分尺，刻度跟預覽同比例
  const c = $("sm-ruler"); c.width = Math.round(PW * k); c.height = 22 * r; const x = c.getContext("2d"); x.fillStyle = x.strokeStyle = "#fff"; x.lineWidth = r; x.font = `600 ${12 * r}px ${FONT}`; x.textBaseline = "top";
  for (let m = 0; m <= PW; m += 10) { const X = Math.min(c.width - r, m * k + r / 2), five = m % 50 === 0; x.beginPath(); x.moveTo(X, c.height); x.lineTo(X, c.height - (five ? 9 : 5) * r); x.stroke(); if (five && m + 12 < PW) x.fillText(m ? m / 10 : "0 公分", X + 3 * r, 2 * r); }
}
const CUT = { print: "橘線是切線，PDF 裡印成灰色。", spot: "橘線是切線，PDF 裡是洋紅色，印刷廠的機器認得。", none: "PDF 裡不會有切線，虛線只給你看位置。" };
function draw() {
  const c = $("sm-sheet"), L = S.layout, [PW, PH] = PAPER[opt().paper], cw = $("sm-paperbox").clientWidth, r = Math.min(2, devicePixelRatio || 1), k = cw * r / PW; if (!cw) return;
  ruler(PW, k, r); c.width = Math.round(PW * k); c.height = Math.round(PH * k); const x = c.getContext("2d"); x.fillStyle = "#fff"; x.fillRect(0, 0, c.width, c.height);
  if (!L || !L.pages.length) { c.setAttribute("aria-label", "空白的紙"); $("sm-pages").hidden = true; return; }
  x.imageSmoothingQuality = "high";
  for (const it of L.pages[S.page]) { const a = S.art.get(it.key), dx = MARGIN + it.x, dy = MARGIN + it.y; x.save(); outline(x, a.ring, k, dx, dy); x.clip(); x.drawImage(a.view, dx * k, dy * k, a.W * k, a.H * k); x.restore(); outline(x, a.ring, k, dx, dy); x.lineWidth = it.key === S.sel ? 3.2 * r : 1 * r; x.strokeStyle = it.key === S.sel ? S.colSel : S.colCut; x.setLineDash($("sm-line").value === "none" ? [4 * r, 4 * r] : []); x.stroke(); } x.setLineDash([]);
  if (L.credit) { x.fillStyle = "#666"; x.font = `${2.1 * k}px sans-serif`; x.fillText(CREDIT, MARGIN * k, (PH - 4) * k); }
  c.setAttribute("aria-label", `第 ${S.page + 1} 頁：` + L.pages[S.page].map(i => nameOf(i.key)).join("、"));
  $("sm-pages").hidden = L.pages.length < 2; $("sm-pno").textContent = `${S.page + 1}／${L.pages.length} 頁`; $("sm-prev").disabled = !S.page; $("sm-next").disabled = S.page >= L.pages.length - 1;
}
function info() {
  const id = S.sel, b = id && DB.get(id); $("sm-tip").hidden = !!id; $("sm-one").hidden = !id; if (!id) return;
  $("sm-name").textContent = b ? `${nameOf(id, "zh-Hant")}　${b.names[1]}` : nameOf(id); $("sm-n").textContent = S.list.get(id) || 0; $("sm-less").disabled = !S.list.get(id);
}
function inside(ring, x, y) { let o = false; for (let i = 0, j = ring.length - 1; i < ring.length; j = i++) if ((ring[i][1] > y) !== (ring[j][1] > y) && x < ring[i][0] + (y - ring[i][1]) / (ring[j][1] - ring[i][1]) * (ring[j][0] - ring[i][0])) o = !o; return o; }

// ── 清單 ──
async function read(keepOwn = true) {
  const text = $("sm-list").value, r = match(parse(text)), was = S.list; S.list = new Map([...(keepOwn ? S.own.keys() : [])].map(i => [i, was.get(i) ?? 1])); if (!keepOwn) S.own.clear();
  r.ids.forEach(i => S.list.set(i, r.num.get(i))); S.page = 0; S.sel = null; S.miss = r.miss; const token = S.miss; info();
  why(r.miss.slice(0, 200)).then(m => { if (token === S.miss) showMiss(m, r.miss.length); }).catch(() => { }); await make();
}
function showMiss(m, n) {
  const box = $("sm-miss"); box.hidden = !n; if (!n) box.open = false; $("sm-misst").textContent = `${n} 個名字沒印出來，看原因`; $("sm-missl").replaceChildren(...m.map(x => {
    const li = document.createElement("li"), b = document.createElement("b"); b.textContent = x.n; li.append(b, "：" + x.why);
    if (x.hint?.length) { li.append("。是不是："); x.hint.forEach(id => { const k = document.createElement("button"); k.type = "button"; k.textContent = nameOf(id, "zh-Hant"); k.addEventListener("click", () => { const L = $("sm-list"); if (/^[^\n]*(scientific name|common name)/i.test(L.value)) { S.list.set(id, 1); li.remove(); make(); } else { L.value = L.value.split(/(\n|[,，、;；\t])/).map(p => clean(p) === x.n ? nameOf(id, "zh-Hant") + (qty(p) > 1 ? ` x${qty(p)}` : "") : p).join(""); read(); } }); li.append(k); }); }
    return li; }));
}
const SETS = {
  tw: "綠繡眼\n白頭翁\n麻雀\n喜鵲\n樹鵲\n大卷尾\n家燕\n珠頸斑鳩\n紅鳩\n夜鷺\n小白鷺\n黑面琵鷺\n翠鳥\n八色鳥\n帝雉\n大冠鷲\n紅冠水雞\n紅嘴黑鵯\n白鶺鴒\n磯鷸",
  us: "Northern Cardinal\nBlue Jay\nBlack-capped Chickadee\nAmerican Goldfinch\nMourning Dove\nDowny Woodpecker\nRuby-throated Hummingbird\nBald Eagle\nRed-tailed Hawk\nCanada Goose\nHouse Finch\nEastern Bluebird\nCedar Waxwing\nBaltimore Oriole\nMallard\nGreat Horned Owl\nBarred Owl\nWhite-breasted Nuthatch\nDark-eyed Junco\nRed-winged Blackbird",
  world: "北極海鸚\n皇帝企鵝\n鴛鴦\n鞭笞鵎鵼\n笑翠鳥\n戴勝\n鯨頭鸛\n角鵰\n華麗琴鳥\n鳳尾綠咬鵑\n雙垂鶴鴕\n蛇鷲\n大紅鸛\n翠鳥\n康多兀鷲\n啄羊鸚鵡\n白頭海鵰\n主紅雀\n冠藍鴉\n紅玉喉北蜂鳥\n大鵰鴞\n維多利亞鳳冠鳩\n白鸛\n歐亞藍山雀\n黑面琵鷺\n八色鳥\n麝雉\n普通潛鳥\n黃連雀\n燕尾佛法僧\n藍腳鰹鳥\n帝雉" };
let own = 0;
async function addFiles(files) {
  const csv = [], pic = []; for (const f of files) (/\.(csv|txt|tsv)$/i.test(f.name) || /^text\//.test(f.type) ? csv : pic).push(f);
  if (files.some(f => /\.zip$/i.test(f.name))) return say("這是壓縮檔。先解開，再選裡面的 CSV。", "bad");
  if (csv.length) { $("sm-list").value = (await csv[0].text()).replace(/^\ufeff/, ""); if (!match(parse($("sm-list").value)).ids.length && !pic.length) { await read(); return; } }
  let bad = 0; for (const f of pic) { const url = URL.createObjectURL(f), ok = await new Promise(r => { const i = new Image(); i.onload = () => r(i.width > 0); i.onerror = () => r(false); i.src = url; }); if (!ok) { bad++; continue; } const id = "own-" + ++own; S.own.set(id, { url, name: f.name.replace(/\.[^.]+$/, "").slice(0, 40) }); S.list.set(id, 1); }
  if (csv.length) await read(); else if (pic.length > bad) await make(); if (bad) say(`${bad} 個檔案不是圖片或 CSV，跳過了。`, "bad");
}

// ── 帶走 ──
const save = (data, name, type) => { const a = document.createElement("a"); a.href = URL.createObjectURL(new Blob([data], { type })); a.download = name; a.click(); setTimeout(() => URL.revokeObjectURL(a.href), 30000); };
const blob = (c, type, q) => new Promise(r => c.toBlob(async b => r(new Uint8Array(await b.arrayBuffer())), type, q));
const sheet = () => ({ W: S.layout.W, H: S.layout.H, m: MARGIN, pages: S.layout.pages, credit: S.layout.credit, line: $("sm-line").value, art: S.art });
async function busy(f) { const was = [$("sm-say").textContent, $("sm-say").dataset.k]; S.busy = true; lock(); try { await f(); say(...was); } catch (e) { console.warn(e); say("檔案做不出來：記憶體可能不夠。把張數減少再試。", "bad"); } S.busy = false; lock(); }
const dpiOut = 300 / 25.4;
const outPdf = () => busy(async () => {
  const s = sheet(), used = [...new Set(s.pages.flat().map(p => p.key))], art = new Map(); let n = 0;
  for (const id of used) { const a = S.art.get(id); art.set(id, { ring: a.ring, jpg: await blob(a.paint(dpiOut, true), "image/jpeg", .92), box: [0, 0, a.W, a.H] }); if (++n % 8 === 0) { say(`正在做 PDF：${n}／${used.length}`); await tick(); } }
  save(await pdf({ ...s, art }), "sticker-sheet.pdf", "application/pdf");
});
const outZip = () => busy(async () => {
  const s = sheet(), files = {};
  for (let i = 0; i < s.pages.length; i++) {
    say(`正在做第 ${i + 1}／${s.pages.length} 頁`); await tick(); const c = canvas(s.W * dpiOut, s.H * dpiOut), x = c.getContext("2d");
    for (const it of s.pages[i]) { const a = S.art.get(it.key); x.drawImage(a.paint(dpiOut), (s.m + it.x) * dpiOut, (s.m + it.y) * dpiOut, a.W * dpiOut, a.H * dpiOut); }
    files[`page-${i + 1}-print.png`] = dpi(await blob(c, "image/png"), 11811); files[`page-${i + 1}-cut.svg`] = svg(s, i); c.width = c.height = 0;
  }
  if (s.credit) files["CREDIT.txt"] = CREDIT + "\nhttps://creativecommons.org/licenses/by/4.0/\n";
  save(zip(files), "sticker-cutter.zip", "application/zip");
});

// ── 啟動 ──
const colors = () => { const p = $("sm-colors"); S.colCut = getComputedStyle(p).color; S.colSel = getComputedStyle(p.firstElementChild).color; };
let timer; const later = (f, ms = 250) => { clearTimeout(timer); timer = setTimeout(f, ms); };
window.__qaReady = (async () => {
  colors(); $("sm-list").value = SETS.world;
  try { await Promise.all([load(), usePack("world"), document.fonts.load(`700 20px "Noto Sans TC"`, "綠繡眼鳥").catch(() => { })]); } catch (e) { S.busy = false; return say("鳥的資料載入失敗。檢查網路，再重新整理。", "bad"); }
  const L = $("sm-list"); let ime = false; L.addEventListener("compositionstart", () => ime = true); L.addEventListener("compositionend", () => { ime = false; later(read, 500); }); L.addEventListener("input", () => { if (!ime) later(read, 500); });
  document.querySelectorAll("[data-set]").forEach(b => b.addEventListener("click", async () => { S.busy = true; lock(); await usePack(b.dataset.set); L.value = SETS[b.dataset.set]; if (b.dataset.lang) $("sm-lang").value = b.dataset.lang; read(false); }));
  ["sm-lang", "sm-paper", "sm-border", "sm-copies", "sm-fill"].forEach(i => $(i).addEventListener("change", make)); $("sm-size").addEventListener("input", () => { $("sm-sizev").textContent = ($("sm-size").value / 10).toFixed(1) + " 公分"; later(make); });
  $("sm-file").addEventListener("change", async e => { const f = [...e.target.files]; e.target.value = ""; await addFiles(f); });
  const box = $("demo"); box.addEventListener("dragover", e => { e.preventDefault(); box.dataset.drop = 1; }); box.addEventListener("dragleave", () => delete box.dataset.drop); box.addEventListener("drop", e => { e.preventDefault(); delete box.dataset.drop; addFiles([...e.dataTransfer.files]); });
  $("sm-prev").addEventListener("click", () => { S.page--; draw(); }); $("sm-next").addEventListener("click", () => { S.page++; draw(); });
  $("sm-sheet").addEventListener("click", e => { if (!S.layout || S.busy) return; const r = e.target.getBoundingClientRect(), k = S.layout.W / r.width, x = (e.clientX - r.left) * k - MARGIN, y = (e.clientY - r.top) * k - MARGIN, h = S.layout.pages[S.page]?.find(i => inside(S.art.get(i.key).ring, x - i.x, y - i.y)); S.sel = h?.key || null; info(); draw(); });
  const bump = d => { if (!S.sel) return; S.list.set(S.sel, Math.max(0, Math.min(99, (S.list.get(S.sel) || 0) + d))); info(); make(); }; $("sm-less").addEventListener("click", () => bump(-1)); $("sm-more").addEventListener("click", () => bump(1));
  $("sm-line").addEventListener("change", () => { $("sm-cut").textContent = CUT[$("sm-line").value]; draw(); });
  $("sm-pdf").addEventListener("click", outPdf); $("sm-zip").addEventListener("click", outZip);
  let w = 0; new ResizeObserver(() => { const n = $("sm-paperbox").clientWidth; if (n !== w) { w = n; draw(); } }).observe($("sm-paperbox")); matchMedia("(prefers-color-scheme:dark)").addEventListener("change", () => { colors(); draw(); });
  await read(); S.ready = true;
})();
Object.assign(S, { cutPath, bridge, mask, nest, shelf, parse, match, build, SETS, make, read, opt, DB: () => DB });
