"""8 位元權重跟原權重差多少：三段範例錄音，各取開頭、中間、結尾 8 秒 → out/drift.json
（兩份模型同時放會超過容器的 5 GB，所以先算完原模型、放掉，再算 8 位元版。）"""
import gc, json, numpy as np, onnxruntime as ort, torch
from dettato.transcriber import Transcriber
from dettato import audio as A
torch.set_num_threads(4)
t = Transcriber.from_pretrained("cpu"); todo = []
for c in ("entertainer", "satie-piano", "satie-guitar"):
    x = A.load(f"clips/{c}.wav").at(16000)
    for s in (0, 8 * 16000, len(x) - 8 * 16000):
        w = torch.from_numpy(np.ascontiguousarray(x[s:s + 8 * 16000]))[None]
        with torch.no_grad(): f = t.model.front(w).numpy(); a = t.model(w); a = torch.sigmoid(torch.stack([a[k] for k in t.model.head_names], 1)).numpy()
        todo.append((c, f, a))
del t; gc.collect(); print("original done", flush=True)
so = ort.SessionOptions(); so.enable_cpu_mem_arena = False
q = ort.InferenceSession("out/w8.onnx", so, providers=["CPUExecutionProvider"]); out = {}
for c, f, a in todo:
    d = np.abs(q.run(None, {"feat": f, "one": np.ones(1, "f")})[0] - a); o = out.setdefault(c, dict(w8_max=0., w8_mean=0.)); o["w8_max"] = max(o["w8_max"], float(d.max())); o["w8_mean"] += float(d.mean()) / 3
json.dump(out, open("out/drift.json", "w"), indent=1); print(out)
