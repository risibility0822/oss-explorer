"""跑原專案的 tests/test_replies.py，把每一次 replies.classify(text, learned) 的輸入與 CPython 的結果錄下來。
用法：python3 record_cases.py <f-ck_data_brokers 原始碼根目錄> <輸出 cases.json>
"""
import json, sys, unittest, platform
root, out = sys.argv[1], sys.argv[2]
sys.path[:0] = [root + '/src', root]
from fuck_data_brokers import replies
real = replies.classify
cases = []
def spy(text, learned=()):
    kind = real(text, learned)
    cases.append({'text': str(text), 'learned': [list(x) for x in learned], 'cpython': kind})
    return kind
replies.classify = spy
suite = unittest.defaultTestLoader.discover(root + '/tests', pattern='test_replies.py', top_level_dir=root)
res = unittest.TextTestRunner(verbosity=0).run(suite)
seen, uniq = set(), []
for c in cases:
    k = (c['text'], json.dumps(c['learned']))
    if k not in seen:
        seen.add(k); uniq.append(c)
json.dump({'python': platform.python_version(), 'tests_run': res.testsRun, 'failures': len(res.failures) + len(res.errors),
           'calls': len(cases), 'cases': uniq}, open(out, 'w'), ensure_ascii=False, indent=1)
from collections import Counter
print('tests', res.testsRun, 'calls', len(cases), 'unique', len(uniq), Counter(c['cpython'] for c in uniq))
