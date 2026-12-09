# 把 bench_unkernel.json（瀏覽器）與 native_raw.txt（原生）整理成 summary.json：各項中位數與倍數
import json, statistics as st, re, pathlib
here = pathlib.Path(__file__).parent
u = json.load(open(here/'bench_unkernel.json'))
nat = {}
for line in open(here/'native_raw.txt'):
    _, k, a, b, K = line.split()
    nat.setdefault(k, []).append((float(b)-float(a))/int(K))
out = {'chromium': u['chromium'], 'rounds': len(u['runs']), 'work': {}, 'boot': {}}
for k in nat:
    g = [r['res'][k]['guestS'] for r in u['runs']]
    h = [r['res'][k]['hostMs']/1000 for r in u['runs']]
    gm, nm = st.median(g), st.median(nat[k])
    out['work'][k] = {'unkernel_s': gm, 'unkernel_host_s': st.median(h), 'native_s': round(nm, 4), 'ratio': round(gm/nm, 1), 'unkernel_all': g, 'native_all': [round(x,4) for x in nat[k]]}
B = [r['boot'] for r in u['runs']]
def stage(b, name): return next(t for t, s in b['stages'] if s == name)
out['boot'] = {
  'prompt_ms': st.median(b['tPrompt'] for b in B),
  'nav_to_prompt_ms': st.median(b['navToPromptMs'] for b in B),
  'compiled_ms': st.median(stage(b, 'compiled') for b in B),
  'start_ms': st.median(stage(b, 'start') for b in B),
  'kernel_init_s': st.median(float(b['init']) for b in B),
  'all_prompt_ms': [b['tPrompt'] for b in B],
}
json.dump(out, open(here/'summary.json', 'w'), ensure_ascii=False, indent=1)
for k, v in out['work'].items(): print(f"{k:8} unkernel {v['unkernel_s']:.2f}s  native {v['native_s']:.3f}s  ×{v['ratio']}")
print(out['boot'])
