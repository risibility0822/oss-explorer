# 一次讀過 alternateNamesV2，留下選中 id 的各語言首選名（en/zh-Hant/zh-TW/zh/ja/ko/es/de/fr/it）
import zipfile,sys,json,collections
ids=set(int(l.split('\t',1)[0]) for l in open(sys.argv[2],encoding='utf-8'))
L={b'en',b'zh-Hant',b'zh-TW',b'zh',b'ja',b'ko',b'es',b'de',b'fr',b'it',b'pt',b'ru',b'ar'}
out=collections.defaultdict(dict)
z=zipfile.ZipFile(sys.argv[1])
for l in z.open('alternateNamesV2.txt'):
    p=l.rstrip(b'\n').split(b'\t')
    if p[2] not in L: continue
    i=int(p[1])
    if i not in ids: continue
    if p[6]==b'1' or p[7]==b'1': continue  # colloquial / historic
    k=p[2].decode(); d=out[i]
    pref=p[4]==b'1'
    if k not in d or (pref and not d[k][1]): d[k]=[p[3].decode(),pref]
json.dump({i:{k:v[0] for k,v in d.items()} for i,d in out.items()},open(sys.argv[3],'w',encoding='utf-8'),ensure_ascii=False)
print(len(out))
