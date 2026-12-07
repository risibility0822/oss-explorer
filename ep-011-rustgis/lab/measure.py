"""ep-011：用 pyproj（獨立於 RustGIS）量「圖上看起來多大」，並跟 RustGIS 自己算的 area_scale 對答案。
執行：python3 measure.py <render.py 的輸出資料夾>
- 格陵蘭、非洲：RustGIS 匯出的經緯度多邊形 → 各投影平面座標 → 平面面積比
- Tissot 圓（RustGIS 產生的 800 km 測地圓）：平面面積 ÷ 真實面積 → 跟 RustGIS 的 area_scale 比
"""
import json, os, sys
from pyproj import Transformer, Geod, Proj
from shapely.geometry import shape
from shapely.ops import transform

d = sys.argv[1] if len(sys.argv) > 1 else "out"
log = json.load(open(os.path.join(d, "render_log.json")))
PROJ4 = {
    "mercator": "EPSG:3857",
    "equirectangular": "+proj=eqc +R=6371008.8",
    "robinson": "+proj=robin +R=6371008.8",
    "equalEarth": "+proj=eqearth +R=6371008.8",
    "mollweide": "+proj=moll +R=6371008.8",
    "winkelTripel": "+proj=wintri +lat_1=50.467 +R=6371008.8",  # 標準 Winkel Tripel；PROJ 預設 lat_1=0 會變成另一種投影
}
geod = Geod(ellps="WGS84")
def load(n): return [shape(f["geometry"]) for f in json.load(open(os.path.join(d, f"{n}.geojson")))["features"]]
def clip_lat(g, lim=85.0):  # 墨卡托畫不到 ±85° 以外
    from shapely.geometry import box
    return g.intersection(box(-180, -lim, 180, lim))

africa, green, tissot = load("Africa"), load("Greenland"), json.load(open(os.path.join(d, "Tissot.geojson")))["features"]
real = {"Africa": sum(abs(geod.geometry_area_perimeter(g)[0]) for g in africa) / 1e6,
        "Greenland": sum(abs(geod.geometry_area_perimeter(g)[0]) for g in green) / 1e6}
res = {"real_km2_pyproj": real, "real_km2_rustgis": {k: v["props"][0]["area_km2"] for k, v in log["geodesic"].items()},
       "real_ratio_greenland_over_africa": real["Greenland"] / real["Africa"], "projections": {}}
for p, crs in PROJ4.items():
    tr = Transformer.from_crs("EPSG:4326", crs, always_xy=True).transform
    A = sum(transform(tr, clip_lat(g)).area for g in africa)
    G = sum(transform(tr, clip_lat(g)).area for g in green)
    # Tissot：在經度 0 的那一排，平面面積 / 測地面積 的「相對值」（除以赤道那顆，跟 RustGIS area_scale 的相對值比較）
    row = {}
    for f in tissot:
        pr = f["properties"]
        if pr["lon"] != 0.0: continue
        g = shape(f["geometry"])
        row[pr["lat"]] = transform(tr, g).area / abs(geod.geometry_area_perimeter(g)[0])
    rg = {f["lat"]: f["area_scale"] for f in log["tissot_by_projection"][p] if f["lon"] == 0.0}
    rel_py = {lat: row[lat] / row[0.0] for lat in (30.0, 60.0)}
    rel_rg = {lat: rg[lat] / rg[0.0] for lat in (30.0, 60.0)}
    pt = Proj(crs)
    pt60 = pt.get_factors(0, 60).areal_scale / pt.get_factors(0, 0).areal_scale  # 單點（圓心）的面積倍率
    raw = {lat: pt.get_factors(0, lat).areal_scale for lat in (0, 30, 60)}
    res["projections"][p] = {
        "tissot60_vs_equator_pyproj_point": pt60,
        "pyproj_point_areal_scale_raw": raw,
        "diff60_pct": abs(rel_py[60.0] / rel_rg[60.0] - 1) * 100,
        "greenland_over_africa_on_map": G / A,
        "looks_bigger_than_real_x": (G / A) / res["real_ratio_greenland_over_africa"],
        "tissot60_vs_equator_pyproj": rel_py[60.0], "tissot60_vs_equator_rustgis": rel_rg[60.0],
        "tissot30_vs_equator_pyproj": rel_py[30.0], "tissot30_vs_equator_rustgis": rel_rg[30.0],
        "parity_max_diff_pct": max(abs(rel_py[l] / rel_rg[l] - 1) * 100 for l in (30.0, 60.0)),
        "rustgis_area_scale": rg,
    }
json.dump(res, open(os.path.join(d, "measure.json"), "w"), ensure_ascii=False, indent=1)
print(f"真實：格陵蘭 {real['Greenland']:.0f} km²、非洲 {real['Africa']:.0f} km²，格陵蘭是非洲的 {res['real_ratio_greenland_over_africa']*100:.1f}%")
for p, r in res["projections"].items():
    print(f"{p:16s} 圖上格陵蘭/非洲 {r['greenland_over_africa_on_map']*100:5.1f}%  放大 {r['looks_bigger_than_real_x']:.2f}×  60°圓/赤道圓：RustGIS {r['tissot60_vs_equator_rustgis']:.3f}、pyproj 整圓 {r['tissot60_vs_equator_pyproj']:.3f}、pyproj 圓心單點 {r['tissot60_vs_equator_pyproj_point']:.3f}，60° 差 {r['diff60_pct']:.2f}%（30°/60° 取大 {r['parity_max_diff_pct']:.2f}%）")
