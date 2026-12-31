# build_page.py 會 exec 這個檔：把 out/*.json 的數字填進頁面
J = lambda f: json.loads((L / 'out' / f).read_text())
SC, EX, HW = J('score.json'), J('browser-examples.json'), J('how.json'); mean, clips = SC['mean'], SC['clips']
B = lambda c, k: round(mean[c][k][2])
row = lambda t, v, hot: f'<div><p><span>{t}</span><b class="num">{v}</b></p><div class="tk"><i{" class=hot" if hot else ""} style="width:{v}%"></i></div></div>'.replace('class=hot', 'class="hot"')
RL = J('real.json'); er = lambda c, k: RL[c][k]['missed'] + RL[c][k]['extra']; mxe = max(er(c, 'basic') for c in RL); tot = lambda k, f: sum(RL[c][k][f] for c in RL)
bar = lambda t, c, k, hot: f'<div><p><span>{t}</span><b class="num">錯 {er(c, k)} 個</b></p><div class="tk"><i{" class=" + chr(34) + "hot" + chr(34) if hot else ""} style="width:{er(c, k) / mxe * 100:.1f}%"></i></div></div>'
grp = lambda t, c: f'<p class="sp-bh">{t}，{RL[c]["browser"]["score_notes"]} 個音</p>' + bar('原型', c, 'browser', 1) + bar('Basic Pitch', c, 'basic', 0)
R['BARS'] = '<div class="sp-bars" role="img" aria-label="' + '；'.join(f'{t}：原型錯 {er(c, "browser")} 個，Basic Pitch 錯 {er(c, "basic")} 個' for t, c in (('快的散拍', 'entertainer'), ('慢的薩提', 'satie-piano'))) + '">' + grp('快：The Entertainer', 'entertainer') + grp('慢：吉諾佩第 1 號', 'satie-piano') + '</div>'
R['NT'] = sum(v['truth'] for k, v in clips.items() if k.endswith('clean')); R['RN'] = tot('browser', 'score_notes'); ne = tot('browser', 'missed') + tot('browser', 'extra')
R['FH2'] = f'兩段真的錄音，<wbr>{R["RN"]} 個音只錯 {ne} 個'
R['F1H'] = f'同樣兩段，<wbr>別的免費工具錯 {tot("basic", "missed") + tot("basic", "extra")} 個'
R['F1P'] = f'對手是 Spotify 的 Basic Pitch：漏掉 {tot("basic", "missed")} 個，多寫 {tot("basic", "extra")} 個。對練琴的人來說，差別就是要不要先花時間把錯的音刪乾淨。'
cell = lambda t, x: f'<i{" class=x" if x else ""} title="{t}"></i>'
R['SPLIT'] = '<div class="sp-grid" role="img" aria-label="15 段純鋼琴：15 段都只有鋼琴軌，其中 1 段多出鼓">' + '<i></i>' * 14 + '<i class="x"></i></div><p class="sp-key"><span><i></i>只有鋼琴：14 段</span><span><i class="x"></i>鋼琴，加上 8 下不存在的鼓：1 段</span><span>出現吉他或其他樂器：0 段</span></p>'
t_ = [e['seconds'] for e in EX]; R['TMIN'], R['TMAX'], R['TW'] = round(min(t_)), round(max(t_)), EX[0]['workers']
nm = {'entertainer.mp3': '快鋼琴', 'satie-piano.mp3': '慢鋼琴', 'satie-guitar.mp3': '吉他'}; R['TIMES'] = '、'.join(f'{nm[e["file"]]} {round(e["seconds"])} 秒' for e in EX) + '（都是 24 秒的錄音）'
nn = {'K545-1': '莫札特 K.545', 'entertainer': 'The Entertainer', 'fur_Elise_WoO59': '給愛麗絲', 'gymnopedie_1': '薩提 吉諾佩第 1', 'schumann-op68-01-melodie': '舒曼 旋律', 'wtk1-prelude1': '巴哈 C 大調前奏曲'}
R['TABLE'] = '<table><thead><tr><th>曲子（音數）</th><th>原型 乾淨</th><th>原型 房間</th><th>完整前兩步 乾淨</th><th>完整前兩步 房間</th><th>Basic Pitch 乾淨</th><th>Basic Pitch 房間</th></tr></thead><tbody>' + ''.join(f'<tr><td>{t}（{clips[k + ".clean"]["truth"]}）</td>' + ''.join(f'<td class="n">{clips[k + "." + c][m_][2]}</td>' for m_ in ('browser', 'repaired', 'basic') for c in ('clean', 'room')) + '</tr>' for k, t in nn.items()) + '</tbody></table>'
TH = J('threshold.json'); th = lambda k: f'{TH[k]["0.1"]} 變 {TH[k]["0.7"]}'; R['TH'] = f'快鋼琴 {th("entertainer")}、慢鋼琴 {th("satie-piano")}、吉他 {th("satie-guitar")}'
DR = J('drift.json'); R['DRIFT'] = f'{max(v["w8_max"] for v in DR.values()):.3f}'
RV = J('real-reverse.json'); rv = lambda k: sum(RV[c][k]['missed'] + RV[c][k]['extra'] for c in RV); R['RVB'], R['RVP'] = rv('basic'), rv('browser')
lo, hi = HW['lo'], HW['hi']; H_ = 432; y = lambda p: (hi - p - 1) / (hi - lo) * H_
notes = ''.join(f'<rect x="{a / 5 * 500:.0f}" y="{y(p):.0f}" width="{max(6, (min(b, 5) - a) / 5 * 500):.0f}" height="6" rx="2"/>' for a, b, p in HW['notes'])
# 中間那張：原專案算出的「剛按下」機率，每個鍵在時間上的高點（門檻 0.25，跟程式一樣）
O = HW['onset']; dots = [(t, q) for t in range(len(O)) for q in range(len(O[0])) if O[t][q] >= .25 and O[t][q] == max(O[u][q] for u in range(max(0, t - 3), min(len(O), t + 4))) and O[t][q] not in [O[u][q] for u in range(max(0, t - 3), t)]]
DOTS = ''.join(f'<i style="left:{t / len(O) * 100:.1f}%;top:{(1 - (q + .5) / len(O[0])) * 100:.1f}%"></i>' for t, q in dots)
R['HOWN'] = len(HW['notes'])
R['HOW'] = f'''<div class="sp-three"><div><p><b>聲音</b>影子一大堆</p><div class="im a" role="img" aria-label="聲音能量圖：每個和弦上方有許多泛音條紋"></div></div><div><p><b>Dettato 的判斷</b>哪個鍵剛被按下</p><div class="im b" role="img" aria-label="按下機率圖：只有 {len(dots)} 個清楚的點">{DOTS}</div></div><div><p><b>結果</b>{len(HW['notes'])} 個音</p><div class="im c"><svg viewBox="0 0 500 432" preserveAspectRatio="none" role="img" aria-label="挑出來的 {len(HW['notes'])} 個音">{notes}</svg></div></div></div>'''
CLI = J('cli.json'); R['CLIS'], R['CLIOUT'] = round(CLI['seconds']), html.escape(CLI['out'])
