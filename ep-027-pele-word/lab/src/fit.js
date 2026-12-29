// 排版判斷：把一張 Mermaid 圖放進「真的紙」裡，字還剩幾 pt？太小就換排法。
// 1 pt＝1/72 吋；CSS 1 px＝1/96 吋，所以 16 px 的字印出來是 12 pt。
export const GOOD = 9, TINY = 7;            // 9 pt 以上直接採用；低於 7 pt 提醒「印出來太小」
export const FONT = '"PingFang TC","Microsoft JhengHei","Noto Sans CJK TC","WenQuanYi Zen Hei",sans-serif';
const holder = () => { let h = document.getElementById('fit-holder'); if (!h) { h = document.createElement('div'); h.id = 'fit-holder'; h.setAttribute('aria-hidden', 'true'); h.style.cssText = 'position:absolute;left:0;top:0;width:0;height:0;overflow:hidden;visibility:hidden'; document.body.append(h) } return h };
/** 圖上文字的中位數字級（px，未縮放） */
export function textPx(svg, w) {
  const h = holder(); h.innerHTML = svg; const s = h.querySelector('svg'); s.style.maxWidth = 'none'; s.style.width = w + 'px'; s.style.height = 'auto';
  const a = [];
  for (const e of s.querySelectorAll('text')) { if (!e.textContent.trim()) continue; const m = e.getScreenCTM() || { a: 1, b: 0 }; a.push(parseFloat(getComputedStyle(e.querySelector('tspan') || e).fontSize) * Math.hypot(m.a, m.b)) }
  h.textContent = ''; a.sort((x, y) => x - y); return a.length ? a[a.length >> 1] : 16;
}
/** page＝{w,h}：直式紙張扣掉邊界後的寬高（px）；land 同理是橫放。mode＝auto｜port｜land */
export function fit(render, src, page, land, mode = 'auto', opt = {}) {
  const tryOne = (o, box, name) => { const r = render(src, { images: false, links: false, fontFamily: FONT, ...opt, ...o }); const k = Math.min(1, box.w / r.width, box.h / r.height); return { svg: r.svg, type: r.type, w: r.width, h: r.height, k, pt: textPx(r.svg, r.width) * k * .75, name, land: box === land } };
  const port = [() => tryOne({ autoDirection: false }, page, '照原樣'), () => tryOne({ autoDirection: false, maxWidth: page.w }, page, '重新排過'), () => tryOne({ maxWidth: page.w, directionBreakpoint: page.w + 40 }, page, '改成由上往下')];
  const side = [() => tryOne({ autoDirection: false }, land, '橫放'), () => tryOne({ autoDirection: false, maxWidth: land.w }, land, '橫放')];
  const list = mode === 'land' ? side : mode === 'port' ? port : [...port, ...side]; let best = null;
  for (const f of list) { const c = f(); if (!best || c.pt > best.pt + (c.land && !best.land ? 1.5 : .3)) best = c; if (best.pt >= GOOD) break }
  // 還是太小：由上往下的寬流程圖（例如組織圖），轉成由左往右再試一次
  const turned = src.replace(/^(\s*(?:graph|flowchart)[ \t]+)(TD|TB)\b/m, '$1LR');
  if (best.pt < TINY && turned !== src && mode !== 'land') { const keep = src; src = turned; const c = tryOne({ autoDirection: false }, page, '改成由左往右'); src = keep; if (c.pt > best.pt + .5) best = c }
  // 直式的圖太高會獨占一頁：字還夠大時，縮到大約六成頁高
  if (!best.land && best.h * best.k > page.h * .6) { const k = Math.max(best.k * Math.min(1, GOOD / best.pt), page.h * .6 / best.h); if (k < best.k) { best.pt *= k / best.k; best.k = k } }
  return best;
}
/** 把 Pele 的 SVG 變成 PNG：CSS 變數先在瀏覽器裡算好，Word 不必懂 */
export async function raster(svg, w, h, px, vars = '') {
  const s = svg.replace(/ width="[\d.]+" height="[\d.]+"/, ` width="${px}" height="${Math.round(px * h / w)}"`).replace(' style="', ` style="${vars}`);
  const u = URL.createObjectURL(new Blob([s], { type: 'image/svg+xml' })), i = new Image();
  try { await new Promise((ok, no) => { i.onload = ok; i.onerror = () => no(new Error('這張圖轉不成圖片')); i.src = u }) } finally { URL.revokeObjectURL(u) }
  const c = document.createElement('canvas'); c.width = px; c.height = Math.round(px * h / w); const g = c.getContext('2d'); g.fillStyle = '#fff'; g.fillRect(0, 0, c.width, c.height); g.drawImage(i, 0, 0, c.width, c.height);
  return new Promise((ok, no) => c.toBlob(b => b ? ok(b) : no(new Error('這張圖太大，轉不成圖片')), 'image/png'));
}
