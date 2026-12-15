// 用 Node 跑跟頁面一樣的流程（同一份 tiny-voca 程式、同樣的 seed 規則），輸出每句 WAV 與計時。
// 用法：node lines.mjs <tiny-voca 的 js 資料夾> <tiny-voca.gguf> <cast.json> <script.csv> <輸出資料夾> [glossary.txt]
import { readFileSync, writeFileSync, mkdirSync } from "node:fs";
import { pathToFileURL } from "node:url";
import { join } from "node:path";
const [jsDir, gguf, castPath, csvPath, outDir, glossPath] = process.argv.slice(2);
const imp = (p) => import(pathToFileURL(join(jsDir, p)).href);
const { readGGUF, TinyVoca } = await imp("tiny-voca.js");
const { fromGGUF } = await imp("dizione/engine.js");
const { utterancesOf, limited, wav } = await imp("text.js");
await import(new URL("../../script-parse.js", import.meta.url).href);
const { parseScript, applyGlossary, parseGlossary } = globalThis.VoScript;
const t0 = performance.now();
const file = readGGUF(new Uint8Array(readFileSync(gguf)).buffer);
const voca = new TinyVoca(file); const ph = await fromGGUF(file);
const ready = performance.now() - t0;
const cast = JSON.parse(readFileSync(castPath, "utf8"));
const { rows } = parseScript(readFileSync(csvPath, "utf8"));
const gloss = glossPath ? parseGlossary(readFileSync(glossPath, "utf8")) : [];
mkdirSync(outDir, { recursive: true });
const out = [];
for (const r of rows) {
  const c = cast[r.speaker] || { voice: "M2", pitch: 0, speed: 1 };
  const text = applyGlossary(r.text, gloss);
  const s = performance.now();
  const parts = utterancesOf(text, ph, voca.config.max_tokens - 12);
  const chunks = parts.map(({ ids, stress }, seed) => voca.synthesize(ids, stress, { voice: c.voice, speed: c.speed, pitchShift: c.pitch, seed }).audio);
  const whole = new Float32Array(chunks.reduce((a, x) => a + x.length, 0));
  chunks.reduce((at, x) => (whole.set(x, at), at + x.length), 0);
  const ms = performance.now() - s;
  writeFileSync(join(outDir, r.id + ".wav"), new Uint8Array(wav(limited(whole), voca.config.sample_rate)));
  out.push({ id: r.id, speaker: r.speaker, text: r.text, spoken: text, seconds: whole.length / voca.config.sample_rate, ms, phonemes: parts.map((p) => p.phonemes) });
}
writeFileSync(join(outDir, "lines.json"), JSON.stringify({ node: process.version, readyMs: ready, rows: out }, null, 1));
const sec = out.reduce((a, r) => a + r.seconds, 0), ms = out.reduce((a, r) => a + r.ms, 0);
console.log(`${out.length} lines, ${sec.toFixed(2)} s audio in ${(ms / 1000).toFixed(2)} s (${(sec / (ms / 1000)).toFixed(1)}x real time), ready ${ready.toFixed(0)} ms`);
