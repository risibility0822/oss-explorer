"""從維基共享資源抓公有領域／CC 授權的真實錄音，剪成短片段（單聲道 WAV＋給網頁用的 MP3）"""
import os, urllib.request, soundfile as sf, numpy as np
B = "https://upload.wikimedia.org/wikipedia/commons/"
SRC = {"satie-piano": (B + "9/90/Erik_Satie_-_gymnopedies_-_la_1_ere._lent_et_douloureux.ogg", 0, 24),
       "satie-guitar": (B + "a/a6/Satie_Gymnopedie_No_1_performed_by_Michael_Laucke.flac", 0, 24),
       "entertainer": (B + "6/62/Scott_Joplin_-_The_Entertainer_%281902%29.ogg", 0, 24),
       "nocturne": (B + "f/fc/Chopin_-_Nocturne_No._20_in_C-sharp_minor%2C_B._49_%28Frank_Levy%29.flac", 0, 24)}
os.makedirs("clips/raw", exist_ok=True)
for k, (u, a, d) in SRC.items():
    f = f"clips/raw/{k}{os.path.splitext(u)[1]}"
    if not os.path.exists(f): open(f, "wb").write(urllib.request.urlopen(urllib.request.Request(u, headers={"User-Agent": "oss-episode-lab/1.0"}), timeout=60).read())
    x, r = sf.read(f, always_2d=True, dtype="float32"); m = x.mean(1); print(k, r, x.shape, "sec", round(len(m) / r, 1), "peak", float(np.abs(m).max()))
    first = np.argmax(np.abs(m) > .02) / r; a = max(0, first - .3); c = m[int(a * r):int((a + d) * r)].copy(); c /= max(.5, np.abs(c).max() / .9); n = int(.4 * r); c[-n:] *= np.linspace(1, 0, n)
    if r > 48000: import soxr; c = soxr.resample(c, r, 44100).astype("f"); r = 44100
    sf.write(f"clips/{k}.wav", c, r); sf.write(f"clips/{k}.mp3", c, r, format="MP3", bitrate_mode="CONSTANT", compression_level=.72); print("  start", round(a, 2), os.path.getsize(f"clips/{k}.mp3") // 1000, "KB")
