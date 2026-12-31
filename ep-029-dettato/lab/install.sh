# 在沙盒裡跑：安裝 dettato 與匯出 ONNX 的工具
grep -q nameserver /etc/resolv.conf || echo nameserver 1.1.1.1 > /etc/resolv.conf
set -e
cd /work
export UV_CACHE_DIR=/tmp/uvcache UV_LINK_MODE=copy   # 掛載資料夾不能改權限，快取放容器裡
[ -d venv ] || uv venv -q --python 3.12 venv
uv pip install -q --python venv/bin/python --index-url https://download.pytorch.org/whl/cpu torch
uv pip install -q --python venv/bin/python dettato onnx onnxruntime onnxscript mido
uv pip freeze --python venv/bin/python > lab/requirements.txt
grep -iE 'torch|onnx|dettato|numpy|librosa|scipy|mido|midi|soundfile' lab/requirements.txt
