// 下載包裡的搜尋框：讀 index.ndjson.gz，在讀者的瀏覽器裡搜尋（edge-search MemoryIndex）。
// 用法：EdgeSearchWidget.mount('#site-search', { index: 'search/index.ndjson.gz', cjk: 'bigrams' })
import { loadGzip, search, type Cjk } from './core';

const CSS = `
.esw{font:16px/1.6 system-ui,-apple-system,"PingFang TC","Noto Sans TC",sans-serif;color:inherit}
.esw input{width:100%;box-sizing:border-box;font:inherit;padding:10px 12px;border:1.5px solid currentColor;border-radius:8px;background:transparent;color:inherit}
.esw-meta{font-size:13px;opacity:.75;margin:6px 0}
.esw-chips{display:flex;flex-wrap:nowrap;overflow-x:auto;gap:6px;margin:6px 0;padding-bottom:4px}
.esw-chips button{font:inherit;font-size:13px;padding:2px 10px;border-radius:99px;border:1px solid currentColor;background:transparent;color:inherit;cursor:pointer;min-height:32px;white-space:nowrap;flex:none}
.esw-chips button[aria-pressed=true]{background:currentColor}
.esw-chips button[aria-pressed=true] span{filter:invert(1)}
.esw ol{list-style:none;padding:0;margin:0}
.esw li{padding:10px 0;border-top:1px solid color-mix(in srgb,currentColor 20%,transparent)}
.esw li a{font-weight:600;color:inherit}
.esw li p{margin:4px 0 0;font-size:14px;opacity:.85;overflow-wrap:anywhere}
.esw mark{background:#ffe36e;color:#111;padding:0 1px;border-radius:2px}
`;

type Opts = { index: string | ArrayBuffer | Uint8Array; cjk?: Cjk; placeholder?: string };

export async function mount(target: string | HTMLElement, opts: Opts) {
  const root = typeof target === 'string' ? (document.querySelector(target) as HTMLElement) : target;
  if (!document.getElementById('esw-css')) {
    const st = document.createElement('style');
    st.id = 'esw-css';
    st.textContent = CSS;
    document.head.appendChild(st);
  }
  root.classList.add('esw');
  root.innerHTML = `<input type="search" aria-label="搜尋本站" placeholder="${opts.placeholder ?? '搜尋本站…'}" disabled>
<div class="esw-meta" role="status">載入搜尋索引中…</div><div class="esw-chips"></div><ol></ol>`;
  const input = root.querySelector('input')!;
  const meta = root.querySelector('.esw-meta')!;
  const chips = root.querySelector('.esw-chips')!;
  const list = root.querySelector('ol')!;
  let category = '';
  let composing = false;

  const bytes = typeof opts.index === 'string' ? await (await fetch(opts.index)).arrayBuffer() : opts.index;
  const idx = await loadGzip(bytes, opts.cjk ?? 'bigrams');
  const total = (await idx.search({ q: '', limit: 0, facets: ['category'] } as any)).total;
  input.disabled = false;
  meta.textContent = `${total} 篇文章，輸入關鍵字開始搜尋（全部在你的瀏覽器裡算）`;

  async function run() {
    const q = input.value.trim();
    if (!q) {
      list.innerHTML = '';
      chips.innerHTML = '';
      meta.textContent = `${total} 篇文章，輸入關鍵字開始搜尋`;
      return;
    }
    const r: any = await search(idx, q, { category, limit: 20 });
    const esc = (s: string) => s.replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]!);
    let note = `找到 ${r.total} 篇（${r.took} ms）`;
    if (r.suggestion) note += `。你是不是要找「${esc(r.suggestion)}」？`;
    if (!r.total && /^[\u3400-\u9fff]$/.test(q)) note += '。只打一個中文字時容易找不到，再多打一個字試試';
    meta.innerHTML = note;
    const counts: Record<string, number> = r.facets?.category ?? {};
    chips.innerHTML = Object.keys(counts).length > 1 || category
      ? [['', '全部'], ...Object.keys(counts).filter(Boolean).map((k) => [k, `${k} ${counts[k]}`])]
          .map(([k, label]) => `<button type="button" data-c="${esc(k!)}" aria-pressed="${k === category}"><span>${esc(label!)}</span></button>`)
          .join('')
      : '';
    list.innerHTML = r.hits
      .map((h: any) => `<li><a href="${esc(h.doc.url || '#')}">${h.highlights?.title ?? esc(h.doc.title)}</a><p>${h.highlights?.body ?? ''}</p></li>`)
      .join('');
  }
  input.addEventListener('compositionstart', () => (composing = true));
  input.addEventListener('compositionend', () => { composing = false; run(); });
  input.addEventListener('input', () => { if (!composing) run(); });
  chips.addEventListener('click', (e) => {
    const b = (e.target as HTMLElement).closest('button');
    if (!b) return;
    category = b.dataset.c ?? '';
    run();
  });
  return { idx, run, input };
}

(globalThis as any).EdgeSearchWidget = { mount };
