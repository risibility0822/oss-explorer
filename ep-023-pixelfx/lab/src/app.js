import { zipSync } from "fflate";
const $ = (id) => document.getElementById(id), KB = (b) => (b / 1000).toFixed(b < 10000 ? 1 : 0) + " KB";
const BLANK = "app/blank.gif";
const LIMIT = { slack: ["Slack", 128000], discord: ["Discord", 256000] }, N = 42;
const KEYS = [...document.querySelectorAll("#em-wall button")].map((b) => b.dataset.key);
const zh = (k) => document.querySelector(`#em-wall [data-key="${k}"] b`).textContent;
const EM = (window.EM = { run: 0, busy: true, out: {}, sel: "burning", src: null, mode: "image", shape: "circle", zoom: 1, dx: 0, dy: 0, ramps: {}, target: "slack", paused: matchMedia("(prefers-reduced-motion: reduce)").matches });
const worker = new Worker(new URL("worker.js", document.currentScript.src));
let readyOk; window.__qaReady = new Promise((r) => (readyOk = r));

// ── 圖 → 42×42 ──
const mk = (w, h) => Object.assign(document.createElement("canvas"), { width: w, height: h });
function drawText(size) {
  const c = mk(size, size), g = c.getContext("2d"), t = [...new Intl.Segmenter().segment($("em-text").value.trim())].map((s) => s.segment).slice(0, 4);
  if (!t.length) return null;
  g.fillStyle = $("em-color").value; g.beginPath(); g.roundRect(0, 0, size, size, size * 0.16); g.fill();
  const v = parseInt($("em-color").value.slice(1), 16), dark = (v >> 16) * 0.299 + ((v >> 8) & 255) * 0.587 + (v & 255) * 0.114 < 150;
  g.fillStyle = dark ? "#fff" : "#16181b"; g.textAlign = "center"; g.textBaseline = "alphabetic";
  const wide = t.some((x) => /[\u2e80-\uffef]/.test(x)), rows = wide && t.length > 2 ? [t.slice(0, 2).join(""), t.slice(2).join("")] : [t.join("")], box = size * 0.88;
  const font = (px) => (g.font = `900 ${px}px "Noto Sans TC","PingFang TC","Microsoft JhengHei",system-ui,sans-serif`);
  font(100); const w = Math.max(...rows.map((r) => g.measureText(r).width)), px = Math.min((100 * box) / w, box / rows.length / (wide ? 0.98 : 0.8)); font(px);
  rows.forEach((r, i) => { const m = g.measureText(r), cy = size / 2 + (i - (rows.length - 1) / 2) * px * 1.0; g.fillText(r, size / 2, cy + (m.actualBoundingBoxAscent - m.actualBoundingBoxDescent) / 2); });
  return c;
}
function drawImage(size) {
  if (!EM.src) return null;
  const c = mk(size, size), g = c.getContext("2d"), { width: w, height: h } = EM.src, cut = EM.shape === "cut";
  const k = (cut ? size / Math.max(w, h) : size / Math.min(w, h)) * EM.zoom, W = w * k, H = h * k;
  const mx = Math.max(0, (W - size) / 2), my = Math.max(0, (H - size) / 2);
  EM.dx = Math.max(-mx / size, Math.min(mx / size, EM.dx)); EM.dy = Math.max(-my / size, Math.min(my / size, EM.dy));
  if (!cut) { g.beginPath(); EM.shape === "circle" ? g.arc(size / 2, size / 2, size / 2, 0, 7) : g.roundRect(0, 0, size, size, size * 0.12); g.clip(); }
  g.imageSmoothingQuality = "high"; g.drawImage(EM.src, (size - W) / 2 + EM.dx * size, (size - H) / 2 + EM.dy * size, W, H);
  return c;
}
const master = (s) => (EM.mode === "text" ? drawText(s) : drawImage(s));
function small() {
  // 每次縮一半，小圖才不會有鋸齒
  let c = master(N * 8); if (!c) return null;
  for (let s = N * 4; s >= N; s /= 2) { const d = mk(s, s), g = d.getContext("2d"); g.imageSmoothingQuality = "high"; g.drawImage(c, 0, 0, s, s); c = d; }
  const im = c.getContext("2d").getImageData(0, 0, N, N); return { w: N, h: N, data: im.data };
}
function crop() {
  const v = $("em-crop"), g = v.getContext("2d"), m = master(v.width); g.clearRect(0, 0, v.width, v.height); if (m) g.drawImage(m, 0, 0);
  const room = EM.mode === "image" && EM.src && (EM.zoom > 1 || (EM.shape !== "cut" && EM.src.width !== EM.src.height));
  v.style.cursor = room ? "grab" : "default"; $("em-hint").textContent = room ? "拖曳圖片，可以調整露出的範圍。" : EM.mode === "text" ? "文字不會上傳，都在你的瀏覽器裡做。" : "圖片不會上傳，都在你的瀏覽器裡做。";
  v.tabIndex = room ? 0 : -1;
}

// ── 產生 ──
let timer; const later = (ms = 180) => { crop(); clearTimeout(timer); EM.busy = true; lock(); timer = setTimeout(() => go(), ms); };
function say(t, bad) { $("em-say").textContent = t; $("em-say").dataset.k = bad ? "bad" : ""; }
function lock() { $("em-zip").disabled = EM.busy || !KEYS.some((k) => EM.out[k]); $("em-one").disabled = !EM.out[EM.sel]?.bytes || EM.out[EM.sel].run !== EM.run || (EM.busy && EM.pending?.has(EM.sel)); }
function go(keys = KEYS) {
  clearTimeout(timer); const image = small(); EM.busy = true; EM.run++;
  if (!image) { worker.postMessage({ run: -1, image: { w: 1, h: 1, data: new Uint8ClampedArray(4) }, keys: [] }); return empty(EM.mode === "text" ? "先打 1 到 4 個字，表情貼會自動重做。" : "先選一張圖，或按範例的「貓」「火箭」。"); }
  EM.pending = new Set([...(EM.pending ?? []), ...keys]);
  const order = [EM.sel, ...KEYS].filter((k, i, a) => EM.pending.has(k) && a.indexOf(k) === i); lock();
  for (const k of EM.pending) document.querySelector(`#em-wall [data-key="${k}"]`).dataset.wait = "1";
  worker.postMessage({ run: EM.run, image, keys: order, target: EM.target, ramps: EM.ramps });
}
function empty(why) { EM.busy = false; EM.pending = new Set(); EM.out = {}; say(why, true); wall(); lock(); detail(); }
function wall() { for (const b of document.querySelectorAll("#em-wall button")) { const o = EM.out[b.dataset.key], i = b.querySelector("img"); delete b.dataset.wait; if (o) show(i, o); else i.src = BLANK; b.querySelector("small").textContent = o ? KB(o.bytes.length) : "－"; } }
const show = (img, o) => { const s = EM.paused ? o.still : o.url; if (img.getAttribute("src") !== s) img.src = s; };
worker.onmessage = ({ data: m }) => {
  if (m.run !== EM.run) return;
  if (m.empty) return empty(EM.mode === "text" ? "先打 1 到 4 個字，表情貼會自動重做。" : "這張圖幾乎是全透明的，換一張，或把「外形」改成圓形。");
  if (m.done) { EM.busy = false; lock(); const bad = KEYS.filter((k) => !EM.out[k]?.ok); say(bad.length ? `有 ${bad.length} 張壓不進上限：${bad.map(zh).join("、")}` : `16 張都好了，每張都在 ${LIMIT[EM.target][0]} 的 ${LIMIT[EM.target][1] / 1000} KB 以內`, bad.length); return readyOk(true); }
  EM.pending.delete(m.key); if (m.error) return say(`「${zh(m.key)}」畫不出來：${m.error}`, true);
  const old = EM.out[m.key]; if (old) URL.revokeObjectURL(old.url);
  const c = mk(m.size, m.size); c.getContext("2d").putImageData(new ImageData(m.still, m.size), 0, 0); const b = mk(128, 128), g = b.getContext("2d"); g.imageSmoothingEnabled = false; g.drawImage(c, 0, 0, 128, 128);
  const o = (EM.out[m.key] = { ...m, still: b.toDataURL(), url: URL.createObjectURL(new Blob([m.bytes], { type: "image/gif" })) });
  const btn = document.querySelector(`#em-wall [data-key="${m.key}"]`); delete btn.dataset.wait; show(btn.querySelector("img"), o); btn.querySelector("small").textContent = KB(m.bytes.length);
  if (EM.pending.size) say(`重畫中，還有 ${EM.pending.size} 張…`);
  if (m.key === EM.sel) detail(); lock();
};
worker.onerror = () => { EM.busy = false; say("特效引擎沒有載入成功，請重新整理再試一次。", true); readyOk(false); };

// ── 選一張看 ──
const base = () => ($("em-name").value.toLowerCase().replace(/[^a-z0-9_-]+/g, "") || "me");
function detail() {
  const o = EM.out[EM.sel], k = EM.sel;
  for (const b of document.querySelectorAll("#em-wall button")) b.setAttribute("aria-pressed", b.dataset.key === k);
  $("em-title").textContent = zh(k); $("em-code").textContent = `:${base()}-${k}:`;
  for (const i of document.querySelectorAll(".demo-chat img")) o ? show(i, o) : (i.src = BLANK);
  const cap = LIMIT[EM.target][1]; $("em-meter").style.width = o ? Math.min(100, (o.bytes.length / cap) * 100) + "%" : "0";
  $("em-facts").textContent = o ? `${KB(o.bytes.length)}，上限 ${cap / 1000} KB。${o.frames} 張畫面，${o.seconds.toFixed(1)} 秒播一輪。` : "還沒有畫面。";
  for (const b of document.querySelectorAll("#em-ramp button")) b.setAttribute("aria-pressed", b.dataset.r === (EM.ramps[k] ?? "own"));
}
$("em-wall").onclick = (e) => { const b = e.target.closest("button"); if (!b) return; EM.sel = b.dataset.key; detail(); lock(); };
$("em-ramp").onclick = (e) => { const b = e.target.closest("button"); if (!b) return; EM.ramps[EM.sel] = b.dataset.r; detail(); if (EM.src || EM.mode === "text") go([EM.sel]); };

// ── 換來源 ──
function mode(m) { EM.mode = m; for (const b of document.querySelectorAll("#em-mode button")) b.setAttribute("aria-pressed", b.dataset.m === m); $("em-image").hidden = m !== "image"; $("em-words").hidden = m !== "text"; $("em-adjust").hidden = m !== "image";
  // 還沒自己取名時，檔名跟著來源走
  if (m === "text" && ["cat", "rocket"].includes($("em-name").value)) { $("em-name").value = "text"; detail(); } }
$("em-mode").onclick = (e) => { const b = e.target.closest("button"); if (b && b.dataset.m !== EM.mode) { mode(b.dataset.m); later(0); } };
async function load(blob, name, shape) {
  let bmp; try { bmp = await createImageBitmap(blob); } catch { EM.busy = !!EM.pending?.size; lock(); return say(`「${name}」不是瀏覽器讀得懂的圖片，請改用 PNG、JPG 或 WebP。`, true); }
  const k = Math.min(1, 1200 / Math.max(bmp.width, bmp.height)), c = mk(Math.max(1, Math.round(bmp.width * k)), Math.max(1, Math.round(bmp.height * k))); const g = c.getContext("2d", { willReadFrequently: true });
  g.imageSmoothingQuality = "high"; g.drawImage(bmp, 0, 0, c.width, c.height);
  // 本來就有透明背景的圖，照它的外形走
  const a = g.getImageData(0, 0, c.width, c.height).data; let clear = 0; for (let i = 3; i < a.length; i += 4) if (a[i] < 128) clear++;
  EM.src = c; EM.shape = shape ?? (clear > a.length / 4 * 0.04 ? "cut" : "circle"); EM.zoom = 1; EM.dx = EM.dy = 0; $("em-zoom").value = 1; $("em-shape").value = EM.shape;
  mode("image"); later(0); return true;
}
const eat = async (f) => { if (!f) return; box.dataset.own = "1"; EM.busy = true; lock(); if (await load(f, f.name)) { const n = f.name.replace(/\.[^.]+$/, "").toLowerCase().replace(/[^a-z0-9_-]+/g, ""); $("em-name").value = n.slice(0, 20) || "me"; detail(); } };
$("em-file").onchange = async (e) => { await eat(e.target.files[0]); e.target.value = ""; };
const box = document.querySelector(".demo-box");
box.addEventListener("dragover", (e) => { e.preventDefault(); box.dataset.drop = "1"; }); box.addEventListener("dragleave", () => delete box.dataset.drop);
box.addEventListener("drop", (e) => { e.preventDefault(); delete box.dataset.drop; eat(e.dataTransfer.files[0]); });
addEventListener("paste", (e) => { const f = [...(e.clipboardData?.files ?? [])].find((x) => x.type.startsWith("image/")); if (f) eat(f); });
const sample = async (n, shape) => { EM.busy = true; lock(); const r = await fetch(new URL(n + ".webp", APP)); $("em-name").value = n; await load(await r.blob(), n, shape); };
const APP = new URL(".", document.currentScript.src);
$("em-cat").onclick = () => sample("cat", "circle"); $("em-rocket").onclick = () => sample("rocket", "cut");
$("em-shape").onchange = (e) => { EM.shape = e.target.value; EM.dx = EM.dy = 0; later(0); };
$("em-zoom").oninput = (e) => { EM.zoom = +e.target.value; later(); };
let ime = false; $("em-text").addEventListener("compositionstart", () => (ime = true)); $("em-text").addEventListener("compositionend", () => { ime = false; later(); });
$("em-text").oninput = () => { if (!ime) later(); }; $("em-color").oninput = () => later();
const cv = $("em-crop"); let at = null;
cv.onpointerdown = (e) => { if (EM.mode !== "image" || !EM.src) return; at = [e.clientX, e.clientY]; cv.setPointerCapture(e.pointerId); };
cv.onpointermove = (e) => { if (!at) return; const r = cv.getBoundingClientRect(); EM.dx += (e.clientX - at[0]) / r.width; EM.dy += (e.clientY - at[1]) / r.height; at = [e.clientX, e.clientY]; later(); };
cv.onpointerup = cv.onpointercancel = () => (at = null);
cv.onkeydown = (e) => { const d = { ArrowLeft: [-1, 0], ArrowRight: [1, 0], ArrowUp: [0, -1], ArrowDown: [0, 1] }[e.key]; if (!d || EM.mode !== "image") return; e.preventDefault(); EM.dx += d[0] * 0.04; EM.dy += d[1] * 0.04; later(); };
document.querySelectorAll("input[name=em-target]").forEach((r) => (r.onchange = () => { EM.target = r.value; later(0); detail(); }));

// ── 帶走 ──
const save = (bytes, name, type) => { const a = document.createElement("a"); a.href = URL.createObjectURL(new Blob([bytes], { type })); a.download = name; a.click(); setTimeout(() => URL.revokeObjectURL(a.href), 5000); };
$("em-one").onclick = () => save(EM.out[EM.sel].bytes, `${base()}-${EM.sel}.gif`, "image/gif");
$("em-zip").onclick = () => save(zipSync(Object.fromEntries(KEYS.filter((k) => EM.out[k]?.ok).map((k) => [`${base()}-${k}.gif`, EM.out[k].bytes])), { level: 0 }), `${base()}-${EM.target}.zip`, "application/zip");
$("em-name").oninput = () => detail();
const pause = () => { $("em-pause").textContent = EM.paused ? "播放動畫" : "暫停動畫"; for (const b of document.querySelectorAll("#em-wall button")) { const o = EM.out[b.dataset.key]; if (o) show(b.querySelector("img"), o); } detail(); };
$("em-pause").onclick = () => { EM.paused = !EM.paused; pause(); };
detail(); pause(); sample("cat", "circle").catch(() => say("範例圖沒有載入，請直接選自己的圖。", true));
