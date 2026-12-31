"""「怎麼運作」那張圖的資料：薩提鋼琴範例前 5 秒的聲音能量、按下機率、音符（用原專案的程式算）→ out/how.json"""
import json, numpy as np, soundfile as sf, torch
from dettato.transcriber import Transcriber
from dettato import audio as A
torch.set_num_threads(4)
t = Transcriber.from_pretrained("cpu"); x = A.load("clips/satie-piano.wav").at(16000)[:16000 * 9]
maps, _ = t.run(x, hop_frac=.5); n = t.notes(maps)
with torch.no_grad(): f = t.model.front(torch.from_numpy(x[:80000])[None])[0, 1].numpy()      # (500, 288)：基頻那一層，每半音 3 格
f = (f - np.percentile(f, 40)) / (f.max() - np.percentile(f, 40))
lo, hi = 33, 105
json.dump(dict(lo=lo, hi=hi, spec=np.clip(f[::2, (lo - 21) * 3:(hi - 21) * 3], 0, 1).round(2).tolist(), onset=maps["onset"][:250, lo - 21:hi - 21].round(2).tolist(),
               notes=[[round(float(a), 2), round(float(b), 2), int(p)] for a, b, p in zip(n["onset"], n["offset"], n["pitch"]) if a < 5]), open("out/how.json", "w"))
print([(round(float(a), 2), int(p)) for a, p in zip(n["onset"], n["pitch"]) if a < 5])
