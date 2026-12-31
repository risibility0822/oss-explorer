# 在沙盒裡跑：tinysoundfont 不裝它的錄放音依賴（要編譯，這裡用不到）
grep -q nameserver /etc/resolv.conf || echo nameserver 1.1.1.1 > /etc/resolv.conf
cd /work; export UV_CACHE_DIR=/tmp/uvcache UV_LINK_MODE=copy
uv pip install -q --python venv/bin/python mir_eval librosa resampy scikit-learn 'setuptools<81'
uv pip install -q --python venv/bin/python --no-deps basic-pitch tinysoundfont
find venv -path '*basic_pitch*' -name '*.onnx'
venv/bin/python -c "import tinysoundfont, mir_eval; print('ok')"
uv pip freeze --python venv/bin/python > lab/requirements.txt
