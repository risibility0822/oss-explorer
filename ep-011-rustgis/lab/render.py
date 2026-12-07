"""ep-011：用 RustGIS 0.10.0（Python 套件，headless 引擎）產生 Demo 用的圖與數字。
執行：python3 render.py <輸出資料夾>
- 每種投影各畫一張 PNG：國家底圖＋格陵蘭（橘）＋非洲（綠）＋Tissot 圓（實際都是半徑 800 km 的測地圓）
- 用 RustGIS 的 calculateGeometry 算格陵蘭、非洲的「真實」測地面積
- 匯出 Tissot 圓與兩塊陸地的 GeoJSON，交給 measure.py 用 pyproj 量「圖上看起來多大」
- 每個步驟計時（3 次取中位數）
"""
import json, os, statistics, sys, time, platform
import rustgis

out = sys.argv[1] if len(sys.argv) > 1 else "out"
os.makedirs(out, exist_ok=True)
PROJ = ["mercator", "equirectangular", "robinson", "equalEarth", "mollweide", "winkelTripel", "globe", "northPolar"]

def timed(fn, n=3):
    ts = []
    for _ in range(n):
        t0 = time.perf_counter(); r = fn(); ts.append(time.perf_counter() - t0)
    return r, statistics.median(ts) * 1000

log = {"rustgis": "0.10.0", "python": platform.python_version(), "machine": f"{os.cpu_count()} CPU, {platform.platform()}", "date": time.strftime("%Y-%m-%d %H:%M:%S %z"), "timing_ms": {}, "render_ms": {}}

t0 = time.perf_counter(); s = rustgis.Session(sample=True); log["timing_ms"]["session_sample"] = (time.perf_counter() - t0) * 1000
log["layers"] = {n: s[n].count for n in s.layer_names()}
for n in ["Cities", "Rivers", "Lakes"]:
    s[n].visible = False

# 兩塊主角陸地：格陵蘭、非洲（以 continent 合併）
s["Countries"].select("continent = 'Africa'")
africa_gj = s["Countries"].to_geojson(selected=True)
s["Countries"].clear_selection()
s.add_geojson(africa_gj, name="AfricaParts")
_, ms = timed(lambda: s.run_tool("dissolve", input=s["AfricaParts"], output="Africa_tmp"), 1)
s["Countries"].select("name = 'Greenland'")
green_gj = s["Countries"].to_geojson(selected=True)
s["Countries"].clear_selection()
s.add_geojson(green_gj, name="Greenland")
s.remove_layer("AfricaParts")
s["Africa_tmp"].rename("Africa")
log["timing_ms"]["dissolve_africa"] = ms

# 真實面積（測地，km²）
for n in ["Africa", "Greenland"]:
    s.run_tool("calculateGeometry", input=s[n])
    feats = s[n].to_geojson()["features"]
    log.setdefault("geodesic", {})[n] = {"fields": list(feats[0]["properties"].keys()), "props": [f["properties"] for f in feats]}

# Tissot：每 30° 一個、半徑 800 km 的測地圓
tis, ms = timed(lambda: s.run_tool("tissot", spacing=30, radius=800, area="World", output="Tissot"), 1)
log["timing_ms"]["tissot"] = ms
log["tissot_count"] = s["Tissot"].count

for n, gj in [("Africa", s["Africa"].to_geojson()), ("Greenland", s["Greenland"].to_geojson()), ("Tissot", s["Tissot"].to_geojson())]:
    open(os.path.join(out, f"{n}.geojson"), "w").write(gj if isinstance(gj, str) else json.dumps(gj))

# 樣式（layer.color / labels.enable 是 RustGIS 的引擎指令）
s.run("labels.enable", layer="Countries", on=False)
for n, c in [("Countries", "#e8e2cf"), ("Greenland", "#e76f51"), ("Africa", "#2a9d8f"), ("Tissot", "#264653")]:
    s[n].style("single")
    s.run("layer.color", layer=n, color=c)
s["Tissot"].set_transparency(55)

log["tissot_by_projection"] = {}
for p in PROJ:
    s.run("map.projection", type=p)
    # 範圍收到南緯 58° 到北緯 84°（含整個格陵蘭、去掉大半個南極），讓陸地填滿畫面；地球儀照全球
    s.zoom_to(s["Countries"] if p in ("globe", "northPolar") else (-180, -58, 180, 84))
    # 換投影後重跑 Tissot：RustGIS 會在每個圓上記下這個投影在該點的面積倍率（area_scale）與最大角度誤差（max_angle）
    s.remove_layer("Tissot")
    s.run_tool("tissot", spacing=30, radius=800, area="World", output="Tissot")
    s.run("layer.color", layer="Tissot", color="#264653")
    s["Tissot"].set_transparency(55)
    feats = s["Tissot"].to_geojson()["features"]
    log["tissot_by_projection"][p] = [f["properties"] for f in feats]
    _, ms = timed(lambda: s.to_png(os.path.join(out, f"{p}.png"), width=1200, height=720))
    log["render_ms"][p] = ms

log["projections"] = s.run("map.projections")
json.dump(log, open(os.path.join(out, "render_log.json"), "w"), ensure_ascii=False, indent=1, default=str)
print(json.dumps(log, ensure_ascii=False, indent=1, default=str)[:3000])
