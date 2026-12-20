// 對答案實驗：開源探索誌 1–19 集當語料，比較 edge-search 三種中文處理方式的召回率。
// 標準答案（oracle）＝「文章裡真的有這串字」（字串包含，讀者對中文搜尋的直覺，見 Pagefind #987）。
// 用法：node experiment.mjs <mode> [snapshotIn]
//   mode = words | bigrams | words-android（模擬 Android Chromium 的 Intl.Segmenter 把中文切成單字，見 Pagefind #1455）
import { MemoryIndex } from '@edge-search/memory';
import { readFileSync, writeFileSync } from 'node:fs';
import { gzipSync } from 'node:zlib';

const mode = process.argv[2] ?? 'words';
const here = new URL('.', import.meta.url).pathname;
const docs = JSON.parse(readFileSync(here + '../../sample-oss-explorer.json', 'utf8'));
const queries: { set: string; q: string }[] = JSON.parse(readFileSync(here + '../queries.json', 'utf8'));

if (mode === 'words-android') {
  // 模擬：查詢端的 Intl.Segmenter 把連續漢字逐字切開（Pagefind #1455 回報的 Android Chromium 行為）。
  const Orig = (Intl as any).Segmenter;
  (Intl as any).Segmenter = class {
    inner: any;
    constructor(l: string, o: any) { this.inner = new Orig(l, o); }
    *segment(s: string) {
      let i = 0;
      for (const ch of s) { yield { segment: ch, index: i, isWordLike: /\p{L}|\p{N}/u.test(ch) }; i += ch.length; }
    }
  };
}

const cjk = mode === 'bigrams' ? 'bigrams' : 'words';
const schema = {
  id: 'id',
  fields: { title: { weight: 4 }, body: { weight: 1 } },
  filterable: ['category'], facets: ['category'],
  text: { stopWords: false, stemming: false, cjk },
} as any;

const norm = (s: string) => s.toLowerCase();
let idx: MemoryIndex<any>;
const t0 = performance.now();
if (mode === 'words-android') {
  // 索引用「桌機」建好的快照（words 模式產生），只有查詢在模擬的 Android 上切詞。
  const raw = readFileSync(here + '../out/snapshot-words.ndjson');
  const stream = new ReadableStream({ start(c) { c.enqueue(new Uint8Array(raw)); c.close(); } });
  idx = await MemoryIndex.fromStream(schema, stream);
} else {
  idx = new MemoryIndex('oss', schema, '1', docs);
  await idx.search({ q: '暖身' } as any); // 觸發建索引
}
const buildMs = performance.now() - t0;

const lines = [...(idx as any).snapshotLines()].join('\n');
if (mode !== 'words-android') writeFileSync(here + `../out/snapshot-${mode}.ndjson`, lines);
const gz = gzipSync(Buffer.from(lines)).length;

const rows: any[] = [];
const times: number[] = [];
for (const { set, q } of queries) {
  const truth = new Set(docs.filter((d: any) => norm(d.title + '\n' + d.body).includes(norm(q))).map((d: any) => d.id));
  const s = performance.now();
  const r = await idx.search({ q, limit: 50, prefix: process.env.PREFIX === '1' } as any);
  times.push(performance.now() - s);
  const got = new Set(r.hits.map((h: any) => h.id));
  const hit = [...truth].filter((x) => got.has(x)).length;
  const extra = [...got].filter((x) => !truth.has(x)).length;
  rows.push({ set, q, truth: truth.size, got: got.size, hit, extra, fallback: !!(r as any).meta?.fallback });
}
times.sort((a, b) => a - b);
const summary: any = { mode, prefix: process.env.PREFIX === '1', docs: docs.length, buildMs: +buildMs.toFixed(1), snapshotBytes: lines.length, snapshotGzipBytes: gz,
  searchMedianMs: +times[Math.floor(times.length / 2)].toFixed(3), node: process.version, sets: {} };
for (const set of [...new Set(queries.map((q) => q.set))]) {
  const rs = rows.filter((r) => r.set === set && r.truth > 0);
  const T = rs.reduce((a, r) => a + r.truth, 0), H = rs.reduce((a, r) => a + r.hit, 0), X = rs.reduce((a, r) => a + r.extra, 0);
  summary.sets[set] = { queries: rs.length, truthPairs: T, found: H, recall: +(H / T).toFixed(4), extra: X,
    zeroResult: rs.filter((r) => r.got === 0).length };
}
writeFileSync(here + `../out/result-${mode}${process.env.PREFIX === '1' ? '-prefix' : ''}.json`, JSON.stringify({ summary, rows }, null, 1));
console.log(JSON.stringify(summary));
