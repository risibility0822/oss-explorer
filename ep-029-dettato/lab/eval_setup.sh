# 在沙盒裡跑：Basic Pitch（對照組）、音源、標準答案用的公有領域樂譜 MIDI（Mutopia）
grep -q nameserver /etc/resolv.conf || echo nameserver 1.1.1.1 > /etc/resolv.conf
cd /work; export UV_CACHE_DIR=/tmp/uvcache UV_LINK_MODE=copy
uv pip install -q --python venv/bin/python mir_eval tinysoundfont librosa resampy scikit-learn 'setuptools<81' && uv pip install -q --python venv/bin/python --no-deps basic-pitch && echo installed
find venv -name 'TimGM6mb.sf2'; find venv -path '*basic_pitch*' -name '*.onnx'
mkdir -p midi; cd midi
for u in BeethovenLv/WoO59/fur_Elise_WoO59/fur_Elise_WoO59.mid BachJS/BWV846/wtk1-prelude1/wtk1-prelude1.mid SatieE/gymnopedie_1/gymnopedie_1.mid JoplinS/entertainer/entertainer.mid SchumannR/O68/schumann-op68-01-melodie/schumann-op68-01-melodie.mid MozartWA/KV545/K545-1/K545-1.mid; do
  curl -s -L -m 25 -o "$(basename $u)" "https://www.mutopiaproject.org/ftp/$u"
done
for f in *; do echo "$f $(head -c 4 $f) $(stat -c %s $f)"; done
