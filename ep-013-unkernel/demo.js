// 第 013 集 Demo：unkernel（Linux 核心編成 WebAssembly）在這個分頁裡開機，畫面用 xterm.js。
{
const $ = (id) => document.getElementById(id);
document.querySelectorAll("[data-copy]").forEach((b) => b.addEventListener("click", async () => {
  const t = document.getElementById(b.dataset.copy); if (!t) return;
  try { await navigator.clipboard.writeText(t.textContent); b.textContent = "已複製"; } catch (e) { b.textContent = "請手動選取"; }
  setTimeout(() => (b.textContent = "複製"), 1600);
}));
const openHash = () => { const d = document.getElementById(location.hash.slice(1)); if (d && d.tagName === "DETAILS") d.open = true; };
addEventListener("hashchange", openHash); openHash();

const V = new URL("../vendor/unkernel-0.3.0-261208/", location.href).href;
const termEl = $("demoTerm"), statusEl = $("demoStatus"), rebootBtn = $("demoReboot");
const cmdBtns = [...document.querySelectorAll("#demo .demo-cmds button")];
const input = $("demoInput"), sendBtn = $("demoSend");
const state = { ready: false, bootMs: null, kernelS: null, text: "", boots: 0, error: null };
window.__demoState = state;

// 終端機顏色：從頁面的配色變數算出實際顏色（亮／暗模式各一套）
const probe = document.createElement("span"); probe.hidden = true; termEl.append(probe);
const col = (expr) => { probe.style.color = expr; return getComputedStyle(probe).color; };
const theme = () => ({
  background: getComputedStyle(termEl).backgroundColor,
  foreground: col("light-dark(var(--pal-5-soft), var(--pal-5))"),
  cursor: col("light-dark(var(--pal-4-mark), var(--pal-4))"),
  selectionBackground: col("light-dark(var(--pal-1-ink), var(--pal-1))"),
  cyan: col("light-dark(var(--pal-1-mark), var(--pal-1-ink))"),
  brightCyan: col("light-dark(var(--pal-1-mark), var(--pal-1-ink))"),
  magenta: col("light-dark(var(--pal-4-mark), var(--pal-3))"),
  brightMagenta: col("light-dark(var(--pal-4-mark), var(--pal-3))"),
  yellow: col("light-dark(var(--pal-4-mark), var(--pal-4))"),
  green: col("light-dark(var(--pal-5-mark), var(--pal-5))"),
});
const small = matchMedia("(max-width: 600px)").matches;
const term = new XTerm.Terminal({
  fontFamily: "ui-monospace, SFMono-Regular, Menlo, Consolas, 'Noto Sans Mono CJK TC', monospace",
  fontSize: small ? 12 : 14, lineHeight: 1.15, cursorBlink: true, scrollback: 3000, theme: theme(),
});
const xtEl = document.createElement("div"); xtEl.className = "demo-xt"; termEl.append(xtEl);
const fit = new XTerm.FitAddon(); term.loadAddon(fit); term.open(xtEl); fit.fit();
matchMedia("(prefers-color-scheme: dark)").addEventListener("change", () => { term.options.theme = theme(); });

let vm = null, U = null;
const dec = new TextDecoder();
const setBusy = (on) => { [...cmdBtns, input, sendBtn].forEach((b) => (b.disabled = on)); };
const send = (s) => { if (vm) vm.write(s); };
term.onData((d) => send(d));
cmdBtns.forEach((b) => b.addEventListener("click", () => send(b.dataset.cmd + "\n")));
input.addEventListener("input", () => { if (state.ready) sendBtn.disabled = !input.value.trim(); });
let composing = false;
input.addEventListener("compositionstart", () => (composing = true));
input.addEventListener("compositionend", () => (composing = false));
input.addEventListener("keydown", (e) => { if (e.key === "Enter" && (e.isComposing || composing)) e.preventDefault(); });
$("demoForm").addEventListener("submit", (e) => {
  e.preventDefault(); if (composing) return;
  const v = input.value; if (!v.trim()) return; send(v + "\n"); input.value = ""; sendBtn.disabled = true;
});
let rz; addEventListener("resize", () => { clearTimeout(rz); rz = setTimeout(() => { fit.fit(); if (vm) vm.resize(term.cols, term.rows); }, 150); });

const fmtS = (ms) => (ms < 10000 ? (ms / 1000).toFixed(2) : (ms / 1000).toFixed(1)) + " 秒";
function bytesNote() {
  let t = 0, e = 0;
  for (const r of performance.getEntriesByType("resource")) if (r.name.includes("unkernel-0.3.0")) { t += r.transferSize || 0; e += r.encodedBodySize || 0; }
  if (!e) return "—";
  if (t < 1024) return `0 MB<small>都從瀏覽器快取來</small>`;
  return t < e * 0.5 ? `${(t / 1048576).toFixed(1)} MB<small>其餘從瀏覽器快取來</small>` : `${(t / 1048576).toFixed(1)} MB`;
}

async function boot() {
  state.ready = false; state.text = ""; state.bootMs = null; state.kernelS = null; state.boots++;
  setBusy(true); rebootBtn.disabled = true;
  statusEl.textContent = "下載並編譯核心中…";
  const t0 = performance.now();
  vm = await U.createKernel({
    // 不預先整包下載映像：GitHub Pages 上預取常被中斷（2026-12-10 線上實測），改成只用分段讀取
    distro: await U.openDistroDisk(V + "alpine.erofs", { prefetch: false }), memoryMiB: 256, consoleSize: { cols: term.cols, rows: term.rows },
    onProgress: (p) => { if (p.stage === "start") statusEl.textContent = "核心開機中…"; },
    onOutput: (b) => {
      term.write(b);
      if (state.text.length < 400000) state.text += dec.decode(b, { stream: true });
      if (state.kernelS == null) { const m = state.text.match(/\[\s*([\d.]+)\] Run \/init/); if (m) { state.kernelS = +m[1]; $("demoKernel").innerHTML = `${state.kernelS.toFixed(2)} 秒<small>核心自己的時鐘；機器忙時會變慢</small>`; } }
      if (!state.ready && state.text.includes("⇒")) {
        state.ready = true; state.bootMs = performance.now() - t0;
        $("demoBoot").innerHTML = `${fmtS(state.bootMs)}<small>從開始下載算起</small>`;
        $("demoBytes").innerHTML = bytesNote();
        statusEl.textContent = small ? "已開機：點按鈕，或點深藍框打字。" : "已開機：試試下面的按鈕，或點深藍框直接打字。";
        setBusy(false); rebootBtn.disabled = false; sendBtn.disabled = !input.value.trim(); readyResolve && readyResolve();
      }
    },
  });
  vm.exited.then(() => { if (state.ready) { statusEl.textContent = "這台 Linux 關機了，按「重新開機」再開一台。"; setBusy(true); rebootBtn.disabled = false; } }).catch(() => {});
}
rebootBtn.addEventListener("click", async () => {
  rebootBtn.disabled = true; try { vm && vm.stop(); } catch (e) {}
  vm = null; term.reset();
  try { await boot(); } catch (e) { fail(e); }
});
function fail(e) {
  state.error = String((e && e.message) || e);
  console.error(e); statusEl.textContent = "開機失敗（細節在瀏覽器主控台）。請重新整理，或改看下面的實測圖。";
  rebootBtn.disabled = false; readyResolve && readyResolve();
}
let readyResolve;
window.__qaReady = new Promise((res) => { readyResolve = res; setTimeout(res, 60000); });
(async () => {
  try {
    U = await import(V + "web.mjs");
    const sup = await U.checkSupport();
    if (!sup.ok) {
      state.error = "unsupported";
      statusEl.textContent = `你的瀏覽器還開不了這台 Linux（缺：${sup.problems.join("、")}）。請改用新版 Chrome、Edge、Firefox 或 Safari。`;
      readyResolve(); return;
    }
    await boot();
  } catch (e) { fail(e); }
})();
}
