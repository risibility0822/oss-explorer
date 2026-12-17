// PDFium (WASM, @embedpdf/pdfium) → per-character data that pdfctx's page_words() reads through pypdfium2.
// Mirrors what pypdfium2 does: FPDFText_GetUnicode, FPDFText_GetLooseCharBox, FPDFText_GetFontWeight,
// FPDFText_GetFontInfo, page width/height, bookmarks (level, title, page index) and the Title metadata.
let lib = null;
export async function initPdfium(init, wasmBinary) {
  if (lib) return lib;
  lib = await init({ wasmBinary });
  lib.PDFiumExt_Init();
  return lib;
}

function utf16(m, fn) {           // call fn(buf, len) twice: once for the size, once for the text
  const need = fn(0, 0);
  if (need <= 2) return '';
  const p = m.pdfium.wasmExports.malloc(need);
  try { fn(p, need); return m.pdfium.UTF16ToString(p); } finally { m.pdfium.wasmExports.free(p); }
}

export async function extractPdf(m, bytes, onPage) {
  const P = m.pdfium, mal = P.wasmExports.malloc, fre = P.wasmExports.free;
  const buf = mal(bytes.length);
  P.HEAPU8.set(bytes, buf);
  const doc = m.FPDF_LoadMemDocument(buf, bytes.length, '');
  if (!doc) { const e = m.FPDF_GetLastError(); fre(buf); return { error: e }; }
  const out = { pages: [], toc: [], title: '' };
  try {
    const n = m.FPDF_GetPageCount(doc);
    const rect = mal(16), nameBuf = mal(256), flags = mal(4);
    for (let i = 0; i < n; i++) {
      const page = m.FPDF_LoadPage(doc, i);
      const tp = m.FPDFText_LoadPage(page);
      const cnt = m.FPDFText_CountChars(tp);
      const pg = { w: m.FPDF_GetPageWidthF(page), h: m.FPDF_GetPageHeightF(page),
        code: new Int32Array(cnt), box: new Float32Array(cnt * 4), weight: new Int32Array(cnt), font: new Int32Array(cnt), fonts: [] };
      const fontIdx = new Map();
      for (let c = 0; c < cnt; c++) {
        const code = m.FPDFText_GetUnicode(tp, c);
        pg.code[c] = code;
        if (!code || code < 32) { pg.font[c] = -1; continue; }   // page_words skips these before asking for a box
        const ok = m.FPDFText_GetLooseCharBox(tp, c, rect);
        const f = new Float32Array(P.HEAPU8.buffer, rect, 4);    // FS_RECTF: left, top, right, bottom
        if (ok) pg.box.set([f[0], f[3], f[2], f[1]], c * 4);      // stored as pypdfium2 returns it: l, b, r, t
        else pg.box.set([NaN, NaN, NaN, NaN], c * 4);
        pg.weight[c] = m.FPDFText_GetFontWeight(tp, c);
        const len = m.FPDFText_GetFontInfo(tp, c, nameBuf, 256, flags);
        const name = len > 0 && len <= 256 ? P.UTF8ToString(nameBuf) : '';
        let k = fontIdx.get(name);
        if (k === undefined) { k = pg.fonts.length; pg.fonts.push(name); fontIdx.set(name, k); }
        pg.font[c] = k;
      }
      m.FPDFText_ClosePage(tp);
      m.FPDF_ClosePage(page);
      out.pages.push(pg);
      if (onPage) await onPage(i + 1, n);
    }
    fre(rect); fre(nameBuf); fre(flags);
    // bookmarks, depth-first like pypdfium2.get_toc (max_depth 15)
    const seen = new Set();
    const walk = (parent, level) => {
      let bm = m.FPDFBookmark_GetFirstChild(doc, parent);
      while (bm) {
        if (seen.has(bm)) break;
        seen.add(bm);
        const title = utf16(m, (p, l) => m.FPDFBookmark_GetTitle(bm, p, l));
        const dest = m.FPDFBookmark_GetDest(doc, bm);
        const idx = dest ? m.FPDFDest_GetDestPageIndex(doc, dest) : -1;
        out.toc.push([level, title, idx]);
        if (level < 14) walk(bm, level + 1);
        bm = m.FPDFBookmark_GetNextSibling(doc, bm);
      }
    };
    walk(0, 0);
    out.title = utf16(m, (p, l) => m.FPDF_GetMetaText(doc, 'Title', p, l));
  } finally {
    m.FPDF_CloseDocument(doc);
    fre(buf);
  }
  return out;
}

// Keep a document open for page previews (rendered by the same PDFium).
export function openForRender(m, bytes) {
  const P = m.pdfium, buf = P.wasmExports.malloc(bytes.length);
  P.HEAPU8.set(bytes, buf);
  const doc = m.FPDF_LoadMemDocument(buf, bytes.length, '');
  if (!doc) { P.wasmExports.free(buf); return null; }
  return { doc, buf };
}
export function closeRender(m, h) { if (!h) return; m.FPDF_CloseDocument(h.doc); m.pdfium.wasmExports.free(h.buf); }
export function renderPage(m, h, index, cssWidth) {
  const page = m.FPDF_LoadPage(h.doc, index);
  const pw = m.FPDF_GetPageWidthF(page), ph = m.FPDF_GetPageHeightF(page);
  const scale = cssWidth / pw;
  const w = Math.max(1, Math.round(pw * scale)), hh = Math.max(1, Math.round(ph * scale));
  const bmp = m.FPDFBitmap_Create(w, hh, 0);
  m.FPDFBitmap_FillRect(bmp, 0, 0, w, hh, 0xFFFFFFFF);
  m.FPDF_RenderPageBitmap(bmp, page, 0, 0, w, hh, 0, 0x01);
  const ptr = m.FPDFBitmap_GetBuffer(bmp), stride = m.FPDFBitmap_GetStride(bmp);
  const src = m.pdfium.HEAPU8, img = new ImageData(w, hh), d = img.data;
  for (let y = 0; y < hh; y++) {
    let s = ptr + y * stride, t = y * w * 4;
    for (let x = 0; x < w; x++, s += 4, t += 4) { d[t] = src[s + 2]; d[t + 1] = src[s + 1]; d[t + 2] = src[s]; d[t + 3] = 255; }
  }
  m.FPDFBitmap_Destroy(bmp);
  m.FPDF_ClosePage(page);
  return { img, scale, pw, ph };
}
