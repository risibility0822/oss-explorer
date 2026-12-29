import zipfile,collections,sys
z=zipfile.ZipFile(sys.argv[1]); n=[x for x in z.namelist() if 'allC' in x][0]
c=collections.Counter()
out=open(sys.argv[2],'w',encoding='utf-8')
for l in z.open(n):
    # keep only populated places >=1000, capitals/admin seats, admin1, countries
    p=l.split(b'\t')
    fc,code=p[6],p[7]
    pop=int(p[14] or 0)
    k=None
    if fc==b'P' and code not in(b'PPLH',b'PPLQ',b'PPLW',b'PPLCH') and (pop>=1000 or code in(b'PPLC',b'PPLA',b'PPLA2',b'PPLA3',b'PPLG')): k='P'
    elif code==b'ADM1': k='A1'
    elif p[8]==b'TW' and code in(b'ADM2',b'ADM3'): k='TW'  # 台灣的縣市與鄉鎮市區（GeoNames 的城鎮點缺很多）
    elif code.startswith(b'PCL') and code!=b'PCLH': k='C'
    if k: c[k]+=1; out.write(l.decode())
    if fc==b'P' and pop>=500: c['p500']+=1
    if fc==b'P' and pop>=5000: c['p5000']+=1
print(c)
