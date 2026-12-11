//! 開源探索誌 ep-014：只用 FieldCraft 的 model／mesh／solver 三個 crate 解一根懸臂梁。
//! 網格的建法照抄 FieldCraft 0.10.1 的 `mesh.block` 指令（crates/engine/src/cmd/block.rs），
//! 材料、邊界、載重與分析步驟用 FieldCraft 自己存檔時的 model.json 格式（SI 單位）餵進去，
//! 求解呼叫 `fieldcraft_solver::solve_static`。授權：FieldCraft 為 MIT OR Apache-2.0。
use fieldcraft_mesh::block::{block, Block};
use fieldcraft_model::{ElementKind, Entity, GeometryRef, Model};
use serde_json::{json, Value};

fn err<E: std::fmt::Display>(e: E) -> String { e.to_string() }

/// kind: "hex8" | "hex20"；長度單位 mm、力 N、應力 MPa（跟頁面與 lab/recipe.py 相同），
/// 內部換成 FieldCraft 存的 SI（m、N、Pa），回傳時換回 mm。
pub fn solve_beam(kind: &str, incompatible: bool, nx: u32, nz: u32, length_mm: f64) -> Result<Value, String> {
    let mm = 1e-3;
    let l = length_mm * mm;
    let h = 1.0 * mm;
    let ek = ElementKind::from_name(kind).ok_or("unknown kind")?;
    let mesh = block(&Block {
        kind: ek,
        corners: [[0.0, 0.0, 0.0], [l, 0.0, 0.0], [l, h, 0.0], [0.0, h, 0.0], [0.0, 0.0, h], [l, 0.0, h], [l, h, h], [0.0, h, h]],
        divisions: [nx as usize, nz as usize, nz as usize],
        bias: [1.0, 1.0, 1.0],
        curves: vec![],
    }).map_err(err)?;
    let mut m = Model::default();
    for (i, xyz) in mesh.points.iter().enumerate() {
        m.set_node(i as u32 + 1, *xyz).map_err(err)?;
    }
    let body = m.geometry_tag(&GeometryRef::body("Beam").map_err(err)?).map_err(err)?;
    for (i, e) in mesh.elements.iter().enumerate() {
        let label = i as u32 + 1;
        m.set_element(label, ek, e.iter().map(|&n| n + 1).collect()).map_err(err)?;
        m.tag_element(label, body).map_err(err)?;
    }
    for (k, name) in [(5usize, "root"), (3usize, "tip")] {  /* mesh.block 的 faces "6"、"4"（從 1 數）＝索引 5、3 */
        let t = m.geometry_tag(&GeometryRef::new(String::from("Beam"), Entity::Face(name.into())).map_err(err)?).map_err(err)?;
        for &(e, local, _) in mesh.faces.iter().filter(|f| usize::from(f.2) == k) {
            m.tag_element_face(e + 1, local, t).map_err(err)?;
        }
    }
    let mut v = serde_json::to_value(&m).map_err(err)?;
    let defs = json!({
        "sets": {"all": {"geometry": [{"body": "Beam"}]}, "root": {"geometry": [{"body": "Beam", "face": "root"}]}, "tip": {"geometry": [{"body": "Beam", "face": "tip"}]}},
        "materials": {"Mat": {"elastic": {"type": "isotropic", "young": 1000.0e6, "poisson": 0.0}}},
        "sections": {"beam": {"set": "all", "material": "Mat", "kind": {"type": "solid"}, "formulation": {"integration": "full", "incompatible_modes": incompatible, "hybrid": false}}},
        "boundary_conditions": {"clamp": {"type": "fixed", "target": {"set": "root"}}},
        "loads": {"P": {"type": "force", "target": {"set": "tip"}, "vector": [0.0, 0.0, -1.0], "distribution": "total"}},
        "steps": [{"name": "Bend", "procedure": {"type": "static"}, "output": ["displacement"], "boundary_conditions": ["clamp"], "loads": ["P"]}]
    });
    for (k, val) in defs.as_object().unwrap() { v[k] = val.clone(); }
    let m: Model = serde_json::from_value(v).map_err(err)?;
    let r = fieldcraft_solver::solve_static(&m, Some("Bend"), &fieldcraft_solver::Limits::default()).map_err(err)?;
    let nodes: Vec<Value> = r.nodes.iter().zip(&r.displacement).map(|(n, u)| {
        let p = m.node(*n).map(|nd| nd.xyz).unwrap_or([f64::NAN; 3]);
        json!([p[0] / mm, p[1] / mm, p[2] / mm, u[0] / mm, u[1] / mm, u[2] / mm])
    }).collect();
    Ok(json!({"dofs": r.stats.dofs, "nodes": nodes}))
}

pub fn run(kind: &str, incompatible: bool, nx: u32, nz: u32, length_mm: f64) -> String {
    match solve_beam(kind, incompatible, nx, nz, length_mm) {
        Ok(v) => json!({"ok": true, "result": v}).to_string(),
        Err(e) => json!({"ok": false, "error": e}).to_string(),
    }
}

#[cfg(target_arch = "wasm32")]
mod web {
    use wasm_bindgen::prelude::*;
    #[wasm_bindgen]
    pub fn solve(kind: &str, incompatible: bool, nx: u32, nz: u32, length_mm: f64) -> String { super::run(kind, incompatible, nx, nz, length_mm) }
}
