"""獨立檢查：不用自己的程式，改用 Pillow 讀回 GIF。"""
import io
from PIL import Image

CAP = {"slack": (128000, 50), "discord": (256000, 400)}


def verify(data: bytes, target: str) -> dict:
    im = Image.open(io.BytesIO(data)); cap, maxf = CAP[target]
    assert im.format == "GIF" and im.size == (128, 128), (im.format, im.size)
    assert len(data) <= cap and 2 <= im.n_frames <= maxf, (len(data), im.n_frames)
    assert im.info.get("loop") == 0, "沒有設定無限循環"
    ms = 0; seen = set(); corner = []
    for i in range(im.n_frames):
        im.seek(i); ms += im.info["duration"]; f = im.convert("RGBA"); seen.add(hash(f.tobytes())); corner.append(f.getchannel("A").getextrema()[0])
    assert min(corner) == 0, "沒有透明底"
    assert len(seen) >= 3, "畫面沒有在動"
    return {"bytes": len(data), "frames": im.n_frames, "seconds": ms / 1000}
