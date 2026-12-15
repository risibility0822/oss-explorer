"""查 Hugging Face 上幾個可在瀏覽器／CPU 跑的英文 TTS 模型檔大小（API 的 tree 端點，位元組）。
用法：python3 sizes.py > sizes.json"""
import json, urllib.request, datetime
FILES = [
    ("tiny-voca（本集，含念字工具）", "n4ze3m/tiny-voca", "gguf", "gguf/tiny-voca-js.gguf"),
    ("tiny-voca ONNX", "n4ze3m/tiny-voca", "onnx", "onnx/model.onnx"),
    ("Kitten TTS nano 0.2", "KittenML/kitten-tts-nano-0.2", "", "kitten_tts_nano_v0_2.onnx"),
    ("Piper（lessac medium）", "rhasspy/piper-voices", "en/en_US/lessac/medium", "en/en_US/lessac/medium/en_US-lessac-medium.onnx"),
    ("Kokoro-82M（最小的 q8f16）", "onnx-community/Kokoro-82M-v1.0-ONNX", "onnx", "onnx/model_q8f16.onnx"),
]
out = []
for label, repo, folder, path in FILES:
    url = f"https://huggingface.co/api/models/{repo}/tree/main/{folder}".rstrip("/")
    tree = json.load(urllib.request.urlopen(url))
    f = next(x for x in tree if x["path"] == path)
    out.append({"label": label, "repo": repo, "path": path, "bytes": f["size"], "url": f"https://huggingface.co/{repo}/blob/main/{path}"})
print(json.dumps({"checked": datetime.date.today().isoformat(), "files": out}, ensure_ascii=False, indent=1))
