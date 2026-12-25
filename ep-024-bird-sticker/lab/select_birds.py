"""從 species.json 挑本集收錄的鳥：只收參考照片全部是公開授權（CC0／公有領域／CC BY／CC BY-SA）的貼紙。
每個繁殖區取「有俗名的語言數」最多的前幾名當作『大家比較可能認識』的替代指標，再加上手選名單。
用法：python3 -I select_birds.py <repo 目錄> <輸出 selection.json>"""
import collections, json, re, sys
repo, out = sys.argv[1:3]
S = json.load(open(f"{repo}/data/species.json"))["species"]
def ok(l):
    l = (l or "").upper()
    return "NC" not in l and "ND" not in l and bool(re.match(r"(CC0|PUBLIC DOMAIN|CC BY)", l))
def cls(st):
    r = st.get("reference")
    if r is None: return "none"
    items = r.get("items") or [r]
    if all(ok(i.get("license")) for i in items): return "open"
    if r.get("items"): return "mixed"
    l = r.get("license") or "Not recorded"
    if l == "Not recorded": return "unrecorded"
    return "ncnd" if re.search("NC|ND", l) else "reserved" if re.search("reserved|Macaulay", l) else "other"
C = {s["id"]: cls(s["sticker"]) for s in S}
stat = collections.Counter(C.values())
region = lambda s: re.split(r"[,; ]", ((s["range"].get("ioc") or {}).get("breedingRegion") or "?"))[0]
by = collections.defaultdict(list)
for s in S:
    if C[s["id"]] == "open" and s["ids"].get("ebird") and not s.get("extinctionStatus"): by[region(s)].append(s)
QUOTA = {"PAL": 250, "NA": 230, "OR": 130, "AF": 90, "AU": 90, "SA": 70, "LA": 60, "MA": 50}
pick = {}
for r, q in QUOTA.items():
    for s in sorted(by[r], key=lambda s: (-len(s["names"]), s["taxonomy"]["seq"]))[:q]: pick[s["id"]] = s
HAND = """Atlantic Puffin;Emperor Penguin;King Penguin;Bald Eagle;Northern Cardinal;Blue Jay;Osprey;Mandarin Duck;Snowy Owl;Toco Toucan;Keel-billed Toucan;Scarlet Macaw;Budgerigar;Laughing Kookaburra;
Indian Peafowl;American Flamingo;Greater Flamingo;Shoebill;Harpy Eagle;Superb Lyrebird;Rainbow Lorikeet;Resplendent Quetzal;Southern Cassowary;North Island Brown Kiwi;Kea;Secretarybird;Hoopoe;Common Hoopoe;Wandering Albatross;Andean Condor;
Swinhoe's White-eye;Light-vented Bulbul;Taiwan Barbet;Mikado Pheasant;Swinhoe's Pheasant;Black Drongo;Black Bulbul;Taiwan Yuhina;White-eared Sibia;Russet Sparrow;Eurasian Tree Sparrow;Grey Treepie;Crested Myna;White Wagtail;Common Moorhen;Common Sandpiper;
Crested Serpent Eagle;Black-faced Spoonbill;Fairy Pitta;Common Kingfisher;Pacific Swallow;Red Collared Dove;Spotted Dove;Barn Swallow;Little Egret;Black-crowned Night Heron;Steere's Liocichla;Taiwan Rosefinch;Collared Finchbill;
Taiwan Scimitar Babbler;Oriental Magpie;Common Myna;Eastern Cattle Egret;Plumbeous Water Redstart;Black-naped Monarch;Grey-capped Pygmy Woodpecker;
Black-capped Chickadee;American Goldfinch;Mourning Dove;Downy Woodpecker;Ruby-throated Hummingbird;Red-tailed Hawk;Canada Goose;House Finch;Eastern Bluebird;Cedar Waxwing;Baltimore Oriole;Wood Duck;Great Horned Owl;Belted Kingfisher;White-breasted Nuthatch;Dark-eyed Junco;Red-winged Blackbird;Tufted Titmouse;Song Sparrow;Northern Mockingbird;American Crow;Pileated Woodpecker;Wild Turkey;Barred Owl;Mallard;American Kestrel;Turkey Vulture;Killdeer;Common Loon;
House Sparrow;Great Tit;Eurasian Blue Tit;Common Blackbird;Common Starling;Eurasian Wren;European Goldfinch;Common Chaffinch;Eurasian Jay;Common Swift;Rock Dove;Common Wood Pigeon;Tawny Owl;Little Owl;White Stork;Grey Heron;Mute Swan;Eurasian Bullfinch;Long-tailed Tit;Peregrine Falcon;Western Barn Owl;European Bee-eater;Gentoo Penguin;Blue-footed Booby;Hyacinth Macaw;Vulturine Guineafowl;Lilac-breasted Roller;Hoatzin;Kakapo;Great Hornbill;Victoria Crowned Pigeon;Bohemian Waxwing""".replace("\n", "").split(";")
for s in S:
    if C[s["id"]] == "open" and s["names"]["en"] in HAND: pick[s["id"]] = s
print("手選名單裡沒收到的：", [(h, next((C[s["id"]] for s in S if s["names"]["en"] == h), "查無此名")) for h in HAND if not any(s["names"]["en"] == h for s in pick.values())])
P = sorted(pick.values(), key=lambda s: s["taxonomy"]["seq"])
json.dump({"stat": stat, "regions": {k: len(v) for k, v in by.items()}, "ids": [s["id"] for s in P], "cls": C}, open(out, "w"), ensure_ascii=False)
print(dict(stat), {k: len(v) for k, v in by.items()}, len(P))
