// 帶走：PDF（切線是向量）、切割機用的 PNG＋SVG
import { PDFDocument, PDFName, PDFOperator, PDFNumber, pushGraphicsState, popGraphicsState, moveTo, lineTo, closePath, clip, endPath, stroke, setLineWidth, concatTransformationMatrix, StandardFonts, rgb } from "pdf-lib";
import { zipSync, strToU8 } from "fflate";
const MM = 72 / 25.4, f2 = n => +n.toFixed(2);
export const CREDIT = "Bird stickers: huashu-bird-sticker by Huashu (AI-generated illustrations), CC BY 4.0, github.com/alchaincyf/huashu-bird-sticker";

/** sheet: {W,H,m, pages:[[{key,x,y}]], art: Map key→{ring,jpg(Uint8Array),box:[x,y,w,h]}, credit, line:"print"|"spot"|"none"} */
export async function pdf(sheet, onStep) {
  const doc = await PDFDocument.create(); doc.setTitle("Sticker sheet"); doc.setProducer("OSS Explorer 024 / pdf-lib");
  const font = await doc.embedFont(StandardFonts.Helvetica), img = new Map(); let n = 0;
  for (const it of new Set(sheet.pages.flat().map(p => p.key))) { img.set(it, await doc.embedJpg(sheet.art.get(it).jpg)); if (onStep && ++n % 8 === 0) await onStep(n); }
  const fn = doc.context.obj({ FunctionType: 2, Domain: [0, 1], C0: [0, 0, 0, 0], C1: [0, 1, 0, 0], N: 1 });
  const sep = doc.context.register(doc.context.obj([PDFName.of("Separation"), PDFName.of("CutContour"), PDFName.of("DeviceCMYK"), fn]));
  for (const items of sheet.pages) {
    const pg = doc.addPage([sheet.W * MM, sheet.H * MM]), X = x => (sheet.m + x) * MM, Y = y => (sheet.H - sheet.m - y) * MM;
    const path = it => { const r = sheet.art.get(it.key).ring; return [...r.map((p, i) => (i ? lineTo : moveTo)(f2(X(it.x + p[0])), f2(Y(it.y + p[1])))), closePath()]; };
    for (const it of items) {
      const a = sheet.art.get(it.key), [bx, by, bw, bh] = a.box;
      pg.pushOperators(pushGraphicsState(), ...path(it), clip(), endPath());
      pg.drawImage(img.get(it.key), { x: X(it.x + bx), y: Y(it.y + by + bh), width: bw * MM, height: bh * MM });
      pg.pushOperators(popGraphicsState());
    }
    if (sheet.line !== "none") {
      pg.pushOperators(pushGraphicsState(), setLineWidth(sheet.line === "spot" ? 0.25 : 0.5));
      if (sheet.line === "spot") {
        pg.node.normalize(); const res = pg.node.Resources(); let cs = res.lookup(PDFName.of("ColorSpace")); if (!cs) { cs = doc.context.obj({}); res.set(PDFName.of("ColorSpace"), cs); } cs.set(PDFName.of("CutContour"), sep);
        pg.pushOperators(PDFOperator.of("CS", [PDFName.of("CutContour")]), PDFOperator.of("SCN", [PDFNumber.of(1)]));
      } else pg.pushOperators(PDFOperator.of("G", [PDFNumber.of(0.6)]));
      for (const it of items) pg.pushOperators(...path(it), stroke());
      pg.pushOperators(popGraphicsState());
    }
    if (sheet.credit) pg.drawText(CREDIT, { x: sheet.m * MM, y: 4 * MM, size: 6, font, color: rgb(.35, .35, .35) });
  }
  return doc.save();
}
export function svg(sheet, i) {
  const d = sheet.pages[i].map(it => "M" + sheet.art.get(it.key).ring.map(p => `${f2(sheet.m + it.x + p[0])} ${f2(sheet.m + it.y + p[1])}`).join("L") + "Z");
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${sheet.W}mm" height="${sheet.H}mm" viewBox="0 0 ${sheet.W} ${sheet.H}">\n<g id="CutContour" fill="none" stroke="#ff00ff" stroke-width="0.1">\n${d.map(p => `<path d="${p}"/>`).join("\n")}\n</g>\n</svg>\n`;
}
/** 在 PNG 的 IHDR 後面插入 pHYs，讓軟體知道是 300 dpi */
export function dpi(png, ppm) {
  const b = new Uint8Array(21), v = new DataView(b.buffer); v.setUint32(0, 9); b.set([112, 72, 89, 115], 4); v.setUint32(8, ppm); v.setUint32(12, ppm); b[16] = 1;
  let c = ~0; for (let i = 4; i < 17; i++) { c ^= b[i]; for (let k = 0; k < 8; k++) c = c >>> 1 ^ (c & 1 ? 0xedb88320 : 0); } v.setUint32(17, ~c);
  const o = new Uint8Array(png.length + 21); o.set(png.subarray(0, 33)); o.set(b, 33); o.set(png.subarray(33), 54); return o;
}
export const zip = files => zipSync(Object.fromEntries(Object.entries(files).map(([k, v]) => [k, typeof v === "string" ? strToU8(v) : [v, { level: 0 }]])));
