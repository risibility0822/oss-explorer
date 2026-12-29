# 第二趟：每個地方的其他名字（當地語言、舊名、俗名）。codes 類（iata、郵遞區號、連結、wikidata）不要。
import zipfile,sys,json,collections
pop={};cc={}
for l in open(sys.argv[2],encoding='utf-8'):
    p=l.split('\t'); pop[int(p[0])]=int(p[14] or 0); cc[int(p[0])]=p[8]
langs={}
for l in open(sys.argv[3],encoding='utf-8'):
    if l[0]=='#': continue
    p=l.split('\t'); langs[p[0]]={x.split('-')[0] for x in p[15].split(',') if x}
SKIP={'post','iata','icao','faac','link','wkdt','unlc','phon','piny','tcid'}
MAIN={'en','zh','ja','ko','es','de','fr','it','pt','ru','ar','nl','vi','th','id','tr','pl','zh-Hant','zh-TW','zh-Hans','zh-HK','zh-CN','abbr',''}
out=collections.defaultdict(dict)
for l in zipfile.ZipFile(sys.argv[1]).open('alternateNamesV2.txt'):
    p=l.rstrip(b'\n').split(b'\t'); i=int(p[1])
    if i not in pop: continue
    lg=p[2].decode()
    if lg in SKIP: continue
    big=pop[i]>=100000
    if not (lg.split('-')[0] in langs.get(cc[i],()) or (big and lg in MAIN) or (pop[i]>=1000000) or lg=='abbr'): continue
    n=p[3].decode()
    if len(n)<2 or len(n)>60: continue
    loc=lg.split('-')[0] in langs.get(cc[i],())
    hist,coll,pref=p[7]==b'1',p[6]==b'1',p[4]==b'1'
    # 排序：縮寫、當地語言、有標「舊名」或「俗名」的英文名、其他舊名俗名、其他
    pr=0 if lg=='abbr' or ((hist or coll) and lg=='en') else 1 if loc and not hist and not coll else 2 if (hist or coll) and lg in('en','') else 3 if lg=='vi' or lg.startswith('zh') else 4 if hist or coll else 5
    pr=(pr,not pref)
    if n not in out[i] or pr<out[i][n]: out[i][n]=pr
alt={int(k):v for k,v in json.load(open(sys.argv[5],encoding='utf-8')).items()}
import unicodedata
fold=lambda s:''.join(c for c in unicodedata.normalize('NFKD',s.lower()) if not unicodedata.combining(c))
# 台灣：去掉「市縣區鄉鎮」的短名，臺／台兩種寫法都收
for i,v in alt.items():
    if cc.get(i)!='TW': continue
    for k in {v.get(x) for x in('zh-TW','zh-Hant','zh')}-{None}:
        for a in (k,k[:-1] if len(k)>=3 and k[-1] in '市縣區鄉鎮县区乡镇' else k):
            for b in (a.replace('臺','台'),a.replace('台','臺')): out[i][b]=(0,False)
# 其他國家的「臺」（煙臺）也收「台」；台灣常用譯名補幾個 GeoNames 沒有的
for i,v in alt.items():
    z=v.get('zh-TW') or v.get('zh-Hant') or v.get('zh') or ''
    if cc.get(i)!='TW' and ('台' in z or '臺' in z): out[i][z.replace('臺','台')]=(0,False)
for i,v in {2147714:'雪梨',4699066:'休士頓',4335045:'紐奧良',2172517:'坎培拉',2193733:'奧克蘭',5856195:'檀香山',1835841:'韓國 南韓',2186224:'紐西蘭',1566083:'西貢',2147291:'',6251999:'',3017382:'',5128581:'紐約'}.items():
    for b in v.split():
        if i in pop: out[i][b]=(-1,False)
n=0
with open(sys.argv[4],'w',encoding='utf-8') as f:
    for i,d in out.items():
        seen={fold(v) for v in alt.get(i,{}).values()}
        k2=0
        for k in sorted(d,key=lambda k:d[k]):
            if fold(k) in seen: continue
            seen.add(fold(k)); k=k.replace('\t',' ').replace(';',' ').replace('"','').strip(); f.write(f'N\t{i}\talt_name\t{k}\n'); n+=1; k2+=1
            if k2>=8: break
print(len(out),n)
