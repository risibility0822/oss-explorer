// Browser-side engine in Node: PDFium WASM (@embedpdf/pdfium 2.15.1) + Pyodide 314.0.8 + pdfctx 0.4.1 through
// the same pdfctx_app.py the page uses. Usage: node browser_pack.mjs <pdf> <queries.json> <budget> > out.json
import fs from 'node:fs'; import path from 'node:path'; import { createRequire } from 'node:module';
const require = createRequire(import.meta.url);
const HERE = path.dirname(new URL(import.meta.url).pathname);
// @embedpdf/pdfium 的 JS 包裝：先在 lab/ 執行 npm install --ignore-scripts
const { init } = await import(path.join(HERE, 'node_modules/@embedpdf/pdfium/dist/index.js'));
const { extractPdf, initPdfium } = await import(path.join(HERE, 'src/extract.js'));
const REPO = process.env.REPO || path.resolve(HERE, '../..');
const { loadPyodide } = require(REPO + '/vendor/pyodide-314.0.8/pyodide.js');
const [,, file, qfile, budget] = process.argv;
const m = await initPdfium(init, fs.readFileSync(REPO + '/vendor/embedpdf-pdfium-2.15.1/pdfium.wasm'));
const py = await loadPyodide({ indexURL: REPO + '/vendor/pyodide-314.0.8/' });
py.unpackArchive(new Uint8Array(fs.readFileSync(REPO + '/ep-019-pdfctx/py/pdfctx-0.4.1.zip')), 'zip', { extractDir: '/lib/py' });
py.runPython("import sys; sys.path.insert(0, '/lib/py')");
const app = py.pyimport('pdfctx_app');
const name = path.basename(file), bytes = new Uint8Array(fs.readFileSync(file));
py.FS.mkdirTree('/work/d1'); py.FS.writeFile('/work/d1/' + name, bytes);
const t0 = performance.now(); const ex = await extractPdf(m, bytes); const t1 = performance.now();
const info = JSON.parse(app.open_document('/work/d1/' + name, py.toPy(ex))); const t2 = performance.now();
const out = { info, extract_ms: Math.round(t1 - t0), open_ms: Math.round(t2 - t1), q: {} };
py.runPython(`
import pdfctx_app
from pdfctx import context as ctx
def ranked(q):
    hits = pdfctx_app._lib._search(q, None, k=50, per_page_cap=3)
    return [h.block_id.split(":")[1] + (":" + h.unit_id.split(":")[1] if h.unit_kind == "row" else "") for h in hits[:10]]
`);
const ranked = py.globals.get('ranked');
for (const q of JSON.parse(fs.readFileSync(qfile))[name]) {
  const p = JSON.parse(app.pack(q, Number(budget)));
  out.q[q] = { top10: ranked(q).toJs(), pack: p.sections.flatMap((s) => s.blocks.map((b) => b.block_id.split(':')[1])), used: p.used_tokens, ms: p.ms };
}
console.log(JSON.stringify(out));
