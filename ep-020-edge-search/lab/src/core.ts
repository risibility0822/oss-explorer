// 打包器與下載包共用：schema、建索引、快照壓縮與載入、搜尋。
import { MemoryIndex } from '@edge-search/memory';

export type Doc = { id: string; title: string; body: string; url: string; category: string };
export type Cjk = 'bigrams' | 'words';

export const schemaFor = (cjk: Cjk) =>
  ({
    id: 'id',
    fields: { title: { weight: 4 }, body: { weight: 1 } },
    filterable: ['category'],
    facets: ['category'],
    text: { stopWords: false, stemming: false, cjk },
  }) as any;

export function buildIndex(docs: Doc[], cjk: Cjk): MemoryIndex<Doc> {
  return new MemoryIndex<Doc>('site', schemaFor(cjk), '1', docs);
}

/** 索引快照（edge-search v3 NDJSON）→ gzip 位元組。 */
export async function snapshotGzip(idx: MemoryIndex<Doc>): Promise<Uint8Array> {
  const text = [...(idx as any).snapshotLines()].join('\n');
  const stream = new Blob([text]).stream().pipeThrough(new CompressionStream('gzip'));
  return new Uint8Array(await new Response(stream).arrayBuffer());
}

/** 從 gzip 快照還原索引（不用重建）。 */
export async function loadGzip(bytes: Uint8Array | ArrayBuffer, cjk: Cjk): Promise<MemoryIndex<Doc>> {
  const stream = new Blob([bytes]).stream().pipeThrough(new DecompressionStream('gzip'));
  return MemoryIndex.fromStream<Doc>(schemaFor(cjk), stream as any);
}

/**
 * 模擬 Android Chromium 把中文逐字切開（Pagefind #1455）：包住瀏覽器內建的 Intl.Segmenter，
 * 只在 androidSim=true 的期間逐字切；建索引時照常。跟 lab/src/experiment.ts 在 Node 裡的做法相同。
 */
let androidSim = false;
const Orig = (Intl as any).Segmenter;
if (Orig && !(Orig as any).__esWrapped) {
  const Wrapped = class {
    inner: any;
    constructor(l: string, o: any) { this.inner = new Orig(l, o); }
    segment(s: string) {
      if (!androidSim) return this.inner.segment(s);
      const out: { segment: string; index: number; isWordLike: boolean }[] = [];
      let i = 0;
      for (const ch of s) { out.push({ segment: ch, index: i, isWordLike: /\p{L}|\p{N}/u.test(ch) }); i += ch.length; }
      return out;
    }
    static __esWrapped = true;
  };
  (Intl as any).Segmenter = Wrapped;
}

export async function search(idx: MemoryIndex<Doc>, q: string, opts: { category?: string; limit?: number; prefix?: boolean } = {}) {
  return idx.search({
    q,
    limit: opts.limit ?? 20,
    prefix: opts.prefix ?? true,
    facets: ['category'],
    disjunctiveFacets: ['category'],
    filters: opts.category ? { category: opts.category } : undefined,
    highlight: { fields: ['title', 'body'], snippetWords: 28, escapeHtml: true },
  } as any);
}

/** 召回率：標準答案＝文章裡真的有這串字（不分大小寫）。 */
export async function evaluate(idx: MemoryIndex<Doc>, docs: Doc[], queries: string[], android = false) {
  let truth = 0, found = 0, zero = 0, extra = 0;
  const rows: { q: string; truth: number; found: number }[] = [];
  await idx.search({ q: '暖身', limit: 1 } as any); // 索引是第一次搜尋時才建：先在正常斷詞下建好
  const hay = docs.map((d) => [d.id, (d.title + '\n' + d.body).toLowerCase()] as const);
  for (const q of queries) {
    const want = new Set(hay.filter(([, t]) => t.includes(q.toLowerCase())).map(([id]) => id));
    if (!want.size) continue;
    androidSim = android;
    let r: any;
    try { r = await idx.search({ q, limit: 50, prefix: false } as any); } finally { androidSim = false; }
    const got = new Set(r.hits.map((h: any) => h.id));
    const f = [...want].filter((x) => got.has(x)).length;
    truth += want.size; found += f; if (!got.size) zero++;
    extra += [...got].filter((x) => !want.has(x as string)).length;
    rows.push({ q, truth: want.size, found: f });
  }
  return { queries: rows.length, truth, found, recall: truth ? found / truth : 0, zero, extra, rows };
}

/** 從文章抽查詢片段：連續漢字裡隨機取 2–4 字（固定 seed，結果可重現）。 */
export function sampleFragments(docs: Doc[], n = 60, seed = 20261221): string[] {
  let s = seed >>> 0;
  const rnd = () => ((s = (Math.imul(s, 1664525) + 1013904223) >>> 0) / 2 ** 32);
  const runs: string[] = [];
  for (const d of docs) for (const m of d.body.matchAll(/[\u4e00-\u9fff]{4,}/g)) runs.push(m[0]);
  const out: string[] = [];
  let guard = 0;
  while (runs.length && out.length < n && guard++ < n * 50) {
    const r = runs[Math.floor(rnd() * runs.length)]!;
    const len = 2 + Math.floor(rnd() * 3);
    const i = Math.floor(rnd() * (r.length - len + 1));
    const f = r.slice(i, i + len);
    if (!out.includes(f)) out.push(f);
  }
  return out;
}
