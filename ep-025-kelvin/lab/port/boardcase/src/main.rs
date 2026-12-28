// 開源探索誌 #025：把 Kelvin 引擎讀到的板子整理成做外殼要用的 JSON（公釐，Y 軸朝上）。
// 用法：boardcase <board.kicad_pcb>  → stdout 一份 JSON。授權 GPL-3.0-or-later（跟 Kelvin 相同）。
use kelvin_engine::geom::shape_poly_set::ShapePolySet;
use kelvin_engine::geom::V2;
use kelvin_engine::pcb::board_outline::board_polygon_outlines;
use kelvin_engine::pcb::footprint_courtyard::courtyard;
use kelvin_engine::pcb::item::Drawing;
use kelvin_engine::pcb::layer::{B_CRTYD, B_CU, B_FAB, F_CRTYD, F_FAB};
use kelvin_engine::pcb::pad::PadAttrib;
use serde_json::{json, Value};

fn mm(v: i32) -> f64 { (v as f64 / 1e6 * 1e4).round() / 1e4 }
fn pt(p: V2) -> Value { json!([mm(p.x), -mm(p.y)]) }
fn rings(set: &ShapePolySet) -> Value {
    (0..set.outline_count()).map(|i| {
        let holes: Vec<Value> = (0..set.hole_count(i)).map(|h| set.chole(i, h).cpoints().iter().map(|p| pt(*p)).collect()).collect();
        json!({"outer": set.coutline(i).cpoints().iter().map(|p| pt(*p)).collect::<Vec<_>>(), "holes": holes})
    }).collect()
}

fn main() {
    let path = std::env::args().nth(1).unwrap_or_else(|| "/board.kicad_pcb".into());
    let out = match std::fs::read(&path) {
        Err(e) => json!({"error": format!("cannot read file: {e}")}),
        Ok(bytes) => match kelvin_engine::pcb::parse_board(&String::from_utf8_lossy(&bytes)) {
            Err(e) => json!({"error": e.message, "line": e.line}),
            Ok(board) => {
                let (closed, outline) = board_polygon_outlines(&board, false);
                let parts: Vec<Value> = board.footprints.iter().map(|fp| {
                    let back = fp.layer == B_CU;
                    let crt = |l| rings(&courtyard(fp, l));
                    let fab_layer = if back { B_FAB } else { F_FAB };
                    let mut fab: Vec<Value> = vec![];
                    for d in &fp.drawings { if let Drawing::Shape(s) = d { if s.layer == fab_layer { fab.push(pt(s.base.start)); fab.push(pt(s.base.end)); } } }
                    let pads: Vec<Value> = fp.pads.iter().map(|p| {
                        let size = p.size(if back { B_CU } else { kelvin_engine::pcb::layer::F_CU });
                        json!({"n": p.number, "at": pt(p.pos), "size": [mm(size.x), mm(size.y)], "drill": [mm(p.padstack.drill.size.x), mm(p.padstack.drill.size.y)],
                            "kind": match p.attribute { PadAttrib::Pth => "pth", PadAttrib::Smd => "smd", PadAttrib::Conn => "conn", PadAttrib::Npth => "npth" }})
                    }).collect();
                    let fields: serde_json::Map<String, Value> = fp.fields.iter().filter(|f| !f.is_mandatory()).map(|f| (f.name(), json!(f.text.base.text))).collect();
                    json!({"ref": fp.reference(), "value": fp.value(), "lib": fp.fpid.format(), "back": back, "at": pt(fp.pos), "angle": fp.orient.degrees(),
                        "front_courtyard": crt(F_CRTYD), "back_courtyard": crt(B_CRTYD), "fab": fab, "pads": pads, "fields": fields,
                        "models": fp.models.iter().map(|m| m.filename.clone()).collect::<Vec<_>>(),
                        "extruded_height": fp.extruded.as_ref().map(|b| mm(b.height))})
                }).collect();
                json!({"format": board.file_format_version_at_load, "thickness": mm(board.design.board_thickness), "closed": closed, "outline": rings(&outline),
                    "tracks": board.tracks.len(), "nets": board.nets.len(), "title": board.title_block.title, "parts": parts})
            }
        },
    };
    println!("{out}");
}
