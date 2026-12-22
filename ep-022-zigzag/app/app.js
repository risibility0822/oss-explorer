import { cmap, zip, cloth, paintCloth, sew } from "./lib.js";
const $ = (id) => document.getElementById(id);
const SAMPLE = ["林小美", "陳冠宇", "鄭雅婷", "Emma", "詹子晴", "王大明", "Leo", "歐陽菲菲"];
const MAX = 100, TOP = 40;
// 線色取自引擎內建的 Brother 線號表
const THREADS = [["208", "橘", "#feba35"], ["001", "白", "#f0f0f0"], ["800", "紅", "#ed171f"], ["007", "深藍", "#0e1f7c"], ["507", "綠", "#00673e"], ["900", "黑", "#000000"]];

// ---- 背景引擎 ----
const worker = new Worker(new URL("./worker.js", import.meta.url), { type: "module" }), waits = new Map(); let seq = 0;
worker.onmessage = ({ data: { id, ok, err } }) => { const w = waits.get(id); waits.delete(id); err ? w[1](new Error(err)) : w[0](ok); };
const dead = (e) => { for (const w of waits.values()) w[1](new Error(e?.message || "刺繡引擎載入失敗")); waits.clear(); };
worker.onerror = dead;
const call = (op, arg) => new Promise((a, b) => { waits.set(++seq, [a, b]); worker.postMessage({ id: seq, op, arg }); });

const S = { rows: [], sel: 0, font: "", fonts: [], color: THREADS[0][2], gen: 0, busy: true, note: "" }, cache = new Map();
window.NM = S;
const size = () => +$("nm-size").value, hoop = () => $("nm-hoop").value.split("x").map(Number);
const opts = (text) => ({ text, font: S.font, size: size(), fabric: $("nm-fabric").value, hoop: hoop(), color: S.color });
const key = (o) => JSON.stringify([o.text, o.font, o.size, o.fabric]);
const fmt = (n, d = 0) => n.toLocaleString("en-US", { maximumFractionDigits: d, minimumFractionDigits: d });

// ---- 名單 → 每列的狀態 ----
const has = (cp) => S.fonts.find((f) => f.id === S.font)?.has(cp) || S.fonts[0].has(cp);
const missing = (t) => [...new Set([...t].filter((c) => c.trim() && !has(c.codePointAt(0))))];
function why(x) {
  const b = x.brief; let m;
  if ((m = b.match(/Satin only ([\d.]+) mm/))) return `筆畫太細，平均 ${m[1]}\u00a0mm`;
  if ((m = b.match(/(\d+)% of this satin is under/))) return `${m[1]}% 的筆畫太細`;
  if (/Gap/.test(b)) return "筆畫的空隙太小，線會黏在一起";
  if (/fill, not satin/.test(b)) return "有的筆畫太複雜，會改用平針";
  if (/hard to trim/.test(b)) return "有太短的線頭，不好剪";
  return `ZigZag 提醒：${b}`;
}
function judge(r) {
  if (r.miss.length) return ["no", `字型裡沒有「${r.miss.join("")}」`];
  if (r.error) return ["no", r.error];
  if (!r.d) return ["wait", "計算中"];
  const [x0, y0, x1, y1] = r.d.bounds, w = x1 - x0, h = y1 - y0, [hw, hh] = hoop();
  if (w > hw - 6 || h > hh - 6) return ["no", `寬 ${fmt(w)} mm，${hw} mm 的繡框放不下`];
  const bad = r.d.issues.filter((i) => i.shape !== null && i.level !== "note");
  return bad.length ? ["thin", why(bad[0])] : ["ok", "筆畫夠粗"];
}
function names() {
  const all = $("nm-names").value.split(/\r?\n/).map((s) => s.replace(/\s+/g, " ").trim()).filter(Boolean);
  S.cut = Math.max(0, all.length - MAX);
  return all.slice(0, MAX);
}

async function refresh() {
  const gen = ++S.gen; S.busy = true; S.note = "";
  const list = names(); if (S.sel >= list.length) S.sel = 0;
  S.rows = list.map((text) => ({ text, miss: missing(text), d: cache.get(key(opts(text))) || null }));
  build(); draw(false);
  for (const [i, r] of S.rows.entries()) {
    if (r.d || r.miss.length) continue;
    const o = opts(r.text);
    try { const d = await call("plan", o); cache.set(key(o), d); if (gen === S.gen) r.d = d; } catch (e) { r.error = e.message; }
    if (gen !== S.gen) return;
    paintRow(i); summary(); if (i === S.sel) draw(true);
  }
  S.busy = false; summary();
  if (cache.size > 600) cache.clear();
}

function build() {
  $("nm-list").replaceChildren(...S.rows.map((r, i) => {
    const b = document.createElement("button"); b.type = "button"; b.dataset.i = i;
    const c = document.createElement("canvas"), t = document.createElement("span"), n = document.createElement("b"), s = document.createElement("small");
    n.textContent = r.text; t.append(n, s); b.append(c, t);
    b.addEventListener("click", () => { S.sel = i; mark(); summary(); draw(true); }); return b;
  }));
  S.rows.forEach((_, i) => paintRow(i)); mark(); summary();
}
const mark = () => [...$("nm-list").children].forEach((b, i) => b.setAttribute("aria-pressed", i === S.sel));
function setup(c, w, h) { const k = Math.min(devicePixelRatio || 1, 2); c.width = Math.round(w * k); c.height = Math.round(h * k); const x = c.getContext("2d"); x.scale(k, k); return x; }
function paintRow(i) {
  const r = S.rows[i], b = $("nm-list").children[i]; if (!b) return;
  const [st, msg] = judge(r); b.dataset.st = st; b.querySelector("small").textContent = msg;
  const c = b.querySelector("canvas"), w = c.clientWidth || 160, h = c.clientHeight || 60, x = setup(c, w, h);
  const span = Math.max(40, ...S.rows.filter((q) => q.d).map((q) => q.d.bounds[2] - q.d.bounds[0])), mm = Math.min((w - 12) / Math.max(30, r.d ? r.d.bounds[2] - r.d.bounds[0] : span), (h - 10) / Math.max(10, r.d ? r.d.bounds[3] - r.d.bounds[1] : 10));
  paintCloth(x, w, h, cloth(S.color), 3);
  if (r.d && !r.miss.length) place(x, r.d, w, h, mm, 0, 1e9, false);
}
function place(x, d, w, h, mm, a, b, rich) { const [x0, y0, x1, y1] = d.bounds; sew(x, d, S.color, mm, w / 2 - ((x0 + x1) / 2) * mm, h / 2 - ((y0 + y1) / 2) * mm, a, b, rich); }

function summary() {
  const J = S.rows.map(judge), n = (k) => J.filter((j) => j[0] === k).length, el = $("nm-verdict"), left = n("wait");
  $("nm-count").textContent = S.rows.length ? `${S.rows.length} 個名字${S.rows.length > 4 && innerWidth <= 760 && !S.cut ? "，名牌可以往下捲" : ""}${S.cut ? `（一次最多 ${MAX} 個，後面 ${S.cut} 個沒算）` : ""}` : "一行一個，最多 100 個";
  let k = "ok", m = "";
  if (!S.rows.length) { k = ""; m = "先在名單裡打字，一行一個名字，或按「載入範例」。"; }
  else if (left) { k = ""; m = `計算針跡 ${S.rows.length - left}／${S.rows.length}`; }
  else {
    const parts = []; if (n("thin")) parts.push(`${n("thin")} 個名字的筆畫太細，容易繡糊`); if (n("no")) parts.push(`${n("no")} 個不能繡`);
    k = parts.length ? "bad" : "ok"; m = parts.length ? parts.join("，") + "。" : `${S.rows.length} 個名字的筆畫都夠粗。下載前看一眼，有沒有黏在一起。`;
    if (S.note) m += S.note;
  }
  el.dataset.k = k; el.textContent = m; $("nm-fix").hidden = !!left || !n("thin");
  const good = S.rows.filter((r, i) => r.d && J[i][0] !== "no"), st = good.reduce((s, r) => s + r.d.stitches, 0), th = good.reduce((s, r) => s + r.d.thread, 0), sp = +$("nm-speed").value;
  $("nm-total").textContent = good.length && !left ? `全部共 ${fmt(st)} 針，面線約 ${fmt(th, 1)} 公尺，下針約 ${fmt(st / sp)} 分鐘（每分鐘 ${sp} 針，不含換布和剪線）` : "";
  const ext = $("nm-fmt").value.toUpperCase(); $("nm-zip").textContent = good.length ? `下載 ${good.length} 個 ${ext} 檔（ZIP）` : "下載繡花檔（ZIP）";
  const cur = S.rows[S.sel], okc = cur && cur.d && J[S.sel][0] !== "no";
  $("nm-zip").disabled = !good.length || !!left; $("nm-one").disabled = !okc; $("nm-one").textContent = okc ? `只下載「${cur.text}」` : "只下載這一個"; $("nm-play").disabled = !cur?.d;
  $("nm-sizev").textContent = `中文約 ${fmt(size() * 1.29)} mm，英文大寫約 ${fmt(size(), size() % 1 ? 1 : 0)} mm`;
}

// ---- 大圖：一針一針繡出來 ----
let raf = 0;
function draw(play) {
  cancelAnimationFrame(raf);
  const c = $("nm-stage"), w = c.clientWidth, h = c.clientHeight, x = setup(c, w, h), r = S.rows[S.sel], info = $("nm-info");
  paintCloth(x, w, h, cloth(S.color), 5);
  if (!r) { x.fillStyle = "#ffffff"; x.font = "700 18px 'Noto Sans TC',sans-serif"; x.textAlign = "center"; x.fillText("在名單裡打字，一行一個名字", w / 2, h / 2); info.textContent = "這裡會看到名字一針一針繡出來。"; return; }
  if (!r.d || r.miss.length) { info.textContent = r.miss.length ? `「${r.text}」：${judge(r)[1]}，會繡成空框，所以不放進下載。換字型，或改寫這個字。` : r.error || `計算「${r.text}」的針跡…`; return; }
  const d = r.d, [x0, y0, x1, y1] = d.bounds, W = x1 - x0, H = y1 - y0, mm = Math.min((w - 44) / W, (h - 64) / H, 14), total = d.pts.length / 2;
  // 比例尺：10 mm
  x.fillStyle = x.strokeStyle = cloth(S.color) === "#2a5769" ? "#ffffff" : "#16181b"; x.lineWidth = 2; x.beginPath(); x.moveTo(14, h - 14); x.lineTo(14 + 10 * mm, h - 14); x.moveTo(14, h - 19); x.lineTo(14, h - 9); x.moveTo(14 + 10 * mm, h - 19); x.lineTo(14 + 10 * mm, h - 9); x.stroke();
  x.font = "600 13px 'Noto Sans TC',sans-serif"; x.fillText("10 mm", 22 + 10 * mm, h - 9);
  info.textContent = `${r.text}：寬 ${fmt(W)}、高 ${fmt(H)} mm，${fmt(d.stitches)} 針，中途剪線 ${d.trims} 次。${judge(r)[1]}${judge(r)[0] === "thin" ? "（不到 1\u00a0mm 粗）" : ""}。`;
  if (!play || matchMedia("(prefers-reduced-motion:reduce)").matches) { place(x, d, w, h, mm, 0, 1e9, true); S.drawn = total; return; }
  const t0 = performance.now(), ms = Math.min(4500, 1200 + total); let at = 0;
  const step = (t) => { const to = Math.min(total, Math.ceil(((t - t0) / ms) * total)); if (to > at) { place(x, d, w, h, mm, at, to, true); at = to; S.drawn = at; } if (at < total) raf = requestAnimationFrame(step); };
  raf = requestAnimationFrame(step);
}

// ---- 找最小能繡的字高 ----
async function fix() {
  const gen = ++S.gen; $("nm-fix").disabled = true; let need = size(), who = "", fail = "";
  try {
    // 換大之後，前面過關的名字偶爾又會被警告，所以一直重查到同一個字高全部過關
    for (let again = true, round = 0; again && round < 12; round++) { again = false;
    for (const [i, r] of S.rows.entries()) {
      if (r.miss.length || r.text === fail) continue;
      $("nm-verdict").dataset.k = ""; $("nm-verdict").textContent = `逐一放大試繡 ${i + 1}／${S.rows.length}：${r.text}`;
      const { size: s } = await call("smallest", { ...opts(r.text), hoop: [900, 900], size: need, max: TOP });
      if (gen !== S.gen) return;
      if (s === null) fail = r.text; else if (s > need) { need = s; who = r.text; again = i > 0; }
    } }
    $("nm-size").value = need; await refresh();
    S.note = who ? `字高由「${who}」決定。` : ""; if (fail) S.note += `「${fail}」放到最大還是有問題。`;
    summary();
  } finally { $("nm-fix").disabled = false; }
}

// ---- 帶走 ----
const save = (blob, name) => { const a = document.createElement("a"); a.href = URL.createObjectURL(blob); a.download = name; a.click(); setTimeout(() => URL.revokeObjectURL(a.href), 20000); };
const file = (i) => `${String(i + 1).padStart(2, "0")}${$("nm-plain").checked ? "" : "-" + S.rows[i].text.replace(/[\\/:*?"<>|\x00-\x1f]/g, "_")}.${$("nm-fmt").value}`;
const make = async (i) => (await call("file", { ...opts(S.rows[i].text), hoop: [900, 900], label: `NAME${String(i + 1).padStart(2, "0")}`, ext: $("nm-fmt").value })).bytes;
function done(m, bad) { const e = $("nm-done"); e.textContent = m; e.dataset.k = bad ? "bad" : "ok"; }
async function all() {
  const idx = S.rows.map((r, i) => i).filter((i) => S.rows[i].d && judge(S.rows[i])[0] !== "no"), fs = []; $("nm-zip").disabled = true;
  try {
    for (const [k, i] of idx.entries()) { done(`產生檔案 ${k + 1}／${idx.length}`); fs.push({ name: file(i), bytes: await make(i) }); }
    const q = (s) => `"${String(/^[=+\-@]/.test(s) ? "'" + s : s).replaceAll('"', '""')}"`, th = THREADS.find((t) => t[2] === S.color);
    const rows = S.rows.map((r, i) => { const [k, m] = judge(r), b = r.d?.bounds; return [q(k === "no" ? "" : file(i)), q(r.text), b ? fmt(b[2] - b[0], 1) : "", b ? fmt(b[3] - b[1], 1) : "", r.d?.stitches ?? "", r.d ? r.d.thread.toFixed(2) : "", q(`Brother ${th[0]}`), q(m)].join(); });
    const csv = "\ufeff檔名,名字,寬mm,高mm,針數,面線公尺,線號,狀態\r\n" + rows.join("\r\n") + "\r\n";
    fs.push({ name: "製作單.csv", bytes: new TextEncoder().encode(csv) }); save(zip(fs), `names-${$("nm-fmt").value}.zip`);
    done(`已下載 ${idx.length} 個繡花檔和一份製作單。先用同樣的布試繡一個，再繡整批。`);
  } catch (e) { done(`沒有下載成功：${e.message}`, true); } finally { summary(); }
}
async function one() { try { const i = S.sel, b = await make(i); save(new Blob([b]), file(i)); done(`已下載 ${file(i)}`); } catch (e) { done(`沒有下載成功：${e.message}`, true); } }

// ---- 接線 ----
let timer = 0, ime = false; const later = (ms) => { clearTimeout(timer); timer = setTimeout(refresh, ms); };
const ta = $("nm-names");
ta.addEventListener("compositionstart", () => { ime = true; clearTimeout(timer); });
ta.addEventListener("compositionend", () => { ime = false; later(350); });
ta.addEventListener("input", () => { if (!ime) { S.busy = true; later(350); } });
$("nm-sample").addEventListener("click", () => { ta.value = SAMPLE.join("\n"); $("nm-size").value = 10; S.sel = 0; refresh(); });
$("nm-size").addEventListener("input", () => { S.busy = true; $("nm-sizev").textContent = `中文約 ${fmt(size() * 1.29)} mm，英文大寫約 ${fmt(size(), size() % 1 ? 1 : 0)} mm`; later(250); });
$("nm-fabric").addEventListener("change", refresh);
for (const id of ["nm-hoop", "nm-fmt", "nm-speed"]) $(id).addEventListener("input", () => { $("nm-speedv").textContent = `每分鐘 ${$("nm-speed").value} 針`; S.rows.forEach((_, i) => paintRow(i)); S.note = ""; summary(); draw(false); });
$("nm-font").addEventListener("change", (e) => { S.font = e.target.value; refresh(); });
$("nm-own").addEventListener("change", async (e) => {
  const f = e.target.files[0]; if (!f) return;
  try {
    if (f.size > 30e6) throw new Error("字型檔超過 30 MB，請換小一點的。");
    const b = new Uint8Array(await f.arrayBuffer()), sig = [0x00010000, 0x4f54544f, 0x74727565, 0x74746366];
    if (b.length < 100 || !sig.includes(new DataView(b.buffer).getUint32(0))) throw new Error("這不是 TTF 或 OTF 字型檔。WOFF 要先轉檔。");
    const { name } = await call("font", { bytes: b }); S.fonts.push({ id: name, has: cmap(b) }); S.font = name;
    $("nm-font").add(new Option(`自己的：${name}`, name, true, true)); $("nm-fontmsg").textContent = `已加入 ${name}${S.fonts.at(-1).has(0x6797) ? "" : "。它沒有中文字，中文會改用粉圓"}`; refresh();
  } catch (x) { $("nm-fontmsg").textContent = x.message; } e.target.value = "";
});
$("nm-fix").addEventListener("click", fix); $("nm-play").addEventListener("click", () => draw(true)); $("nm-zip").addEventListener("click", all); $("nm-one").addEventListener("click", one);
$("nm-threads").append(...THREADS.map(([no, n, hex]) => {
  const b = document.createElement("button"); b.type = "button"; b.setAttribute("aria-pressed", hex === S.color); b.dataset.hex = hex;
  const i = document.createElement("i"); i.style.background = hex; b.append(i, n); b.title = `Brother ${no}`;
  b.addEventListener("click", () => { S.color = hex; [...$("nm-threads").children].forEach((o) => o.setAttribute("aria-pressed", o === b)); S.rows.forEach((_, k) => paintRow(k)); draw(true); }); return b;
}));
let rw = innerWidth; addEventListener("resize", () => { if (innerWidth === rw) return; rw = innerWidth; S.rows.forEach((_, i) => paintRow(i)); draw(false); });

window.__qaReady = (async () => {
  try {
    const { fonts, bytes } = await call("init");
    S.fonts = fonts.map((id, i) => ({ id, has: cmap(bytes[i]) })); S.font = fonts[0];
    $("nm-font").replaceChildren(new Option("粉圓（中文、英文）", fonts[0]), new Option("Dancing Script（英文草寫）", fonts[1]));
    ta.value = SAMPLE.join("\n"); document.querySelectorAll("#demo [data-boot]").forEach((e) => (e.disabled = false)); await refresh();
  } catch (e) { $("nm-verdict").dataset.k = "bad"; $("nm-verdict").textContent = `刺繡引擎沒有載入成功：${e.message}。請重新整理，或換新版的瀏覽器。`; }
})();
