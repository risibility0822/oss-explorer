"""把開源探索誌第 1–19 集頁面的文字抽成搜尋範例資料（本站自己的內容）。
用法：python3 build_corpus.py  → ../sample-oss-explorer.json
"""
import json, re, html, glob, os
from html.parser import HTMLParser

ROOT = os.path.join(os.path.dirname(__file__), '..', '..')

class Text(HTMLParser):
    SKIP = {'script', 'style', 'svg', 'noscript', 'template', 'button', 'nav', 'footer'}
    def __init__(self):
        super().__init__(); self.depth = 0; self.out = []
    def handle_starttag(self, t, a):
        if t in self.SKIP: self.depth += 1
        if t in ('p', 'li', 'h2', 'h3', 'figcaption', 'td', 'br', 'div', 'summary', 'tr'): self.out.append('\n')
    def handle_endtag(self, t):
        if t in self.SKIP and self.depth: self.depth -= 1
    def handle_data(self, d):
        if not self.depth: self.out.append(d)

docs = []
for p in sorted(glob.glob(os.path.join(ROOT, 'ep-0*/index.html'))):
    slug = os.path.basename(os.path.dirname(p))
    no = int(slug[3:6])
    if no >= 20: continue
    meta = json.load(open(os.path.join(os.path.dirname(p), 'meta.json')))
    s = open(p, encoding='utf-8').read()
    m = re.search(r'<body[^>]*>(.*)</body>', s, re.S)
    t = Text(); t.feed(m.group(1) if m else s)
    body = re.sub(r'[ \t\u00a0]+', ' ', ''.join(t.out))
    body = re.sub(r'\n\s*\n+', '\n', body).strip()
    if '回首頁' in body[:400]: body = body.split('回首頁', 1)[1].strip()
    docs.append({
        'id': slug,
        'title': meta['title'],
        'body': body,
        'category': meta.get('domain', ''),
        'url': f'https://risibility0822.github.io/oss-explorer/{slug}/',
        'date': meta.get('date', ''),
    })
out = os.path.join(os.path.dirname(__file__), '..', 'sample-oss-explorer.json')
json.dump(docs, open(out, 'w'), ensure_ascii=False)
print(len(docs), 'docs', sum(len(d['body']) for d in docs), 'chars', os.path.getsize(out), 'bytes')
