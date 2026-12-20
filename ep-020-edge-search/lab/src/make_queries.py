"""產生查詢題庫 ../queries.json：
  words   ＝人工挑的 30 個常見詞（寫題目前沒看過搜尋結果）
  single  ＝10 個單字查詢（看二元切詞的弱點）
  random  ＝從語料隨機抽 2–4 字的連續漢字片段 120 個（固定 seed=20261221，會跨詞界，例如「段簡」）
"""
import json, random, re, os
here = os.path.dirname(os.path.abspath(__file__))
docs = json.load(open(os.path.join(here, '..', '..', 'sample-oss-explorer.json')))
words = ['瀏覽器','授權','原型','模型','伺服器','下載','中文','手機','資料','星數','開源','商用','搜尋','壓縮','錯誤','測試',
         '去背','電路','地圖','影片','配音','字幕','隱私','檔案','網址','速度','記憶體','程式碼','使用者','工具']
rng = random.Random(20261221)
runs = [m.group(0) for d in docs for m in re.finditer(r'[\u4e00-\u9fff]{4,}', d['body'])]
rand = []
while len(rand) < 120:
    r = rng.choice(runs); n = rng.randint(2, 4); i = rng.randint(0, len(r) - n)
    s = r[i:i+n]
    if s not in rand: rand.append(s)
single = ['圖','字','錯','星','車','光','音','門','書','雲']
qs = [{'set': 'single', 'q': c} for c in single] + [{'set': 'words', 'q': w} for w in words] + [{'set': 'random', 'q': s} for s in rand]
json.dump(qs, open(os.path.join(here, '..', 'queries.json'), 'w'), ensure_ascii=False, indent=0)
print(len(qs), rand[:15])
