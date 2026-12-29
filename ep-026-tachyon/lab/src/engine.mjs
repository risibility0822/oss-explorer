// 把 tachyon_web.wasm 接上瀏覽器（或 Node）。索引檔放進 WASI 的假磁碟，其餘都是 Tachyon 原本的程式。
import { WASI, File, OpenFile, ConsoleStdout, PreopenDirectory } from '@bjorn3/browser_wasi_shim';
export async function boot(wasmBytes, idxBytes) {
  const wasi = new WASI([], [], [new OpenFile(new File([])), ConsoleStdout.lineBuffered(() => {}), ConsoleStdout.lineBuffered(m => console.warn(m)),
    new PreopenDirectory('/', new Map([['world.idx', new File(idxBytes, { readonly: true })]]))], { debug: false });
  const { instance } = await WebAssembly.instantiate(wasmBytes, { wasi_snapshot_preview1: wasi.wasiImport });
  const x = instance.exports; wasi.initialize(instance);
  const enc = new TextEncoder(), dec = new TextDecoder();
  const put = s => { const b = enc.encode(s), p = x.buf(b.length); new Uint8Array(x.memory.buffer, p, b.length).set(b); return [p, b.length]; };
  const out = n => dec.decode(new Uint8Array(x.memory.buffer, x.out_ptr(), n));
  const e = x.load(...put('/world.idx')); if (e) throw new Error(out(e));
  return { raw: (q, cc = '', limit = 10) => out(x.geocode(...put(q), ...put(cc), limit)), mem: () => x.memory.buffer.byteLength };
}
