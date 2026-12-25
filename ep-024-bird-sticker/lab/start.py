import json, urllib.request as u
BASE = "https://raw.githubusercontent.com/alchaincyf/huashu-bird-sticker/main/"
index = json.load(u.urlopen(BASE + "data/stickers.json"))["stickers"]
bird = next(b for b in index if b["en"] == "Atlantic Puffin")
u.urlretrieve(BASE + bird["file"], "puffin.webp")
print(bird)
