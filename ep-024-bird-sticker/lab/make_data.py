"""把選出的貼紙裁邊、縮到 400 px 存進 app/birds/，並做兩份索引。
用法：python3 make_data.py <repo 目錄> <selection.json> <原始貼紙資料夾>"""
import json, sys
from pathlib import Path
from concurrent.futures import ProcessPoolExecutor
from PIL import Image
repo, sel, raw = map(Path, sys.argv[1:4]); APP = Path(__file__).resolve().parent.parent / "app"
import re
# 資料集沒有繁中名、但臺灣有通行俗名的，由編輯補上（只影響顯示和比對）
TW = {"Swinhoe's White-eye": "綠繡眼", "Oriental Magpie": "喜鵲", "Common Kingfisher": "翠鳥〔普通翠鳥〕"}
LANGS = ["zh-Hant", "en", "zh-Hans", "ja", "es", "fr", "de", "it", "nl", "pt-PT", "ru", "sv", "pl"]
# IOC 名錄把打不出來的「䳍」拆成「(共鳥)」，還原成一個字
def zh(s): return (TW.get(s["names"]["en"]) or s["names"].get("zh-Hant", "")).replace("(共鳥)", "䳍")
def alias(s):  # 括號裡的別名、簡體別名、eBird／BirdLife 用的英文名
    z = re.split(r"[〔〕，,]", zh(s))[1:]
    return sorted({v for v in [*z, *((s.get("zh") or {}).get("aliases") or []), *(s.get("otherEnglishNames") or {}).values()] if v})
def shrink(i):
    im = Image.open(raw / f"{i}.webp"); xmp = im.info.get("xmp", b""); im = im.convert("RGBA")  # 保留原檔的「AI 產生」標記
    im = im.crop(im.getchannel("A").point(lambda v: 255 if v > 16 else 0).getbbox()); src = im.size
    im.thumbnail((400, 400), Image.LANCZOS); im.save(APP / "birds" / f"{i}.webp", "WEBP", quality=70, alpha_quality=80, method=6, xmp=xmp)
    return i, src, im.size
if __name__ == "__main__":
    S = json.load(open(repo / "data/species.json"))["species"]; d = json.load(open(sel)); ids = set(d["ids"])
    with ProcessPoolExecutor(3) as ex: size = {i: (a, b) for i, a, b in ex.map(shrink, d["ids"], chunksize=20)}
    birds = [[s["id"], *size[s["id"]][1], [(re.split("〔", zh(s))[0] if l == "zh-Hant" else s["names"].get(l, "")) for l in LANGS], alias(s)] for s in S if s["id"] in ids]
    json.dump({"langs": LANGS, "birds": birds}, open(APP / "birds.json", "w"), ensure_ascii=False, separators=(",", ":"))
    # 其餘約一萬種：只留名字和沒收錄的原因（open＝參考照片都公開，但本集沒收進來）
    json.dump([[s["scientificName"], s["names"].get("en", ""), "|".join(v for v in re.split(r"[〔〕，]", zh(s)) if v), s["names"].get("zh-Hans", ""), d["cls"][s["id"]]] for s in S if s["id"] not in ids], open(APP / "others.json", "w"), ensure_ascii=False, separators=(",", ":"))
    print(len(birds), "種；", sum(f.stat().st_size for f in (APP / "birds").glob("*")) / 1e6, "MB；原圖長邊", min(max(a) for a, _ in size.values()))
