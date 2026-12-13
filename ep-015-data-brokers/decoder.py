# 第 015 集的接線程式：在瀏覽器（Pyodide）裡呼叫 f*ck_data_brokers 原本的函式，不改它的規則。
# 判讀用 replies.classify，參考編號用 replies.their_ref，信件用 templates.first_letter／answer_letter／final_notice／reminder_letter。
import json, re, sys, time
sys.path.insert(0, '/pkg')
from fuck_data_brokers import laws, person, replies, templates, VERSION

_B = json.load(open('/pkg/fuck_data_brokers/data/brokers.json', encoding='utf-8'))['brokers']


def info():
    return json.dumps({'version': VERSION, 'entries': len(_B), 'places': [[k, v[0]] for k, v in laws.PLACES.items()],
                       'laws': {k: laws.LAW_NAME[v[1]] for k, v in laws.PLACES.items()}})


def broker_list():
    out = []
    for key, b in _B.items():
        if b.get('same_as'):
            continue  # 同一家公司在別州登記冊的重複列
        out.append([key, b['name'], b.get('email', ''), b.get('rights_url', ''), b.get('source', '').split(',')[0], b.get('only') or []])
    return json.dumps(out, ensure_ascii=False)


def _profile(p):
    return {'name': ' '.join(str(p.get('name', '')).split()), 'email': str(p.get('email', '')).strip(),
            'city': str(p.get('city', '')).strip(), 'region': '', 'country': str(p.get('country', '')).strip(), 'place': p.get('place', 'other')}


def first(p, key, ref):
    profile = _profile(json.loads(p))
    law = laws.PLACES[profile['place']][1]
    subject, body = templates.first_letter(profile, _B[key], law, ref)
    tips = [t for places, t in person.MORE if profile['place'] in places]
    return json.dumps({'subject': subject, 'body': body, 'law': laws.LAW_NAME[law], 'days': laws.DEADLINE_DAYS[law], 'tips': tips[:2]}, ensure_ascii=False)


def _why(text, kind):
    """classify 是哪一條規則、比對到哪幾個字（照 classify 的順序與排除規則重走一次）。"""
    flat = re.sub(replies.NOT_ASKED, ' ', re.sub(replies.NOT_NEEDED, ' ', ' '.join(str(text).lower().split())))
    for k, pat in replies.REPLY_RULES:
        if k != kind:
            continue
        words = None if k in replies.NOT_IF and re.search(replies.NOT_IF[k], flat) else replies.set_aside(k, flat) if k in replies.SET_ASIDE else flat
        if words is None:
            continue
        m = re.search(pat, words)
        if m:
            return m.group(0).strip()
    return ''


def decode(text, p, key, ref, sent_at, subject):
    """判讀不需要個人資料；有名字、Email 與公司時才寫回覆信。"""
    t0 = time.perf_counter()
    kind = replies.classify(text)
    ms = (time.perf_counter() - t0) * 1000
    profile = _profile(json.loads(p))
    law = laws.PLACES[profile['place']][1]
    broker = _B.get(key)
    letter, final = None, None
    if broker and profile['name'] and profile['email']:
        request = {'ref': ref, 'sent_at': int(sent_at), 'subject': subject, 'state': 'sent'}
        if kind in templates.ANSWERS:
            letter = templates.answer_letter(profile, broker, law, request, kind)
        elif kind in ('received', 'unclear'):
            letter = templates.reminder_letter(profile, broker, law, request)
        if kind in ('refused', 'wants_id'):
            try:
                final = templates.final_notice(profile, broker, law, request)
            except Exception:  # 沒有主管機關可投訴的地方（例如「其他地區」）
                final = None
    return json.dumps({'kind': kind, 'hit': _why(text, kind), 'their_ref': replies.their_ref(text) or '',
                       'meaning': replies.MEANING[kind], 'letter': letter, 'final': final, 'ms': ms,
                       'needs_letter': kind in templates.ANSWERS or kind in ('received', 'unclear'),
                       'regulator': (laws.REGULATOR.get(law) or ['', ''])[0]}, ensure_ascii=False)


def classify_many(cases):
    """lab/parity.py 用：一次判讀很多句，回傳每句的結果與總耗時。"""
    t0 = time.perf_counter()
    out = [replies.classify(c['text'], [tuple(x) for x in c['learned']]) for c in json.loads(cases)]
    return json.dumps({'kinds': out, 'ms': (time.perf_counter() - t0) * 1000})
