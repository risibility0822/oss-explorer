//! 給瀏覽器用的薄包裝：開一個索引檔、查一筆、回 JSON。搜尋全部是 Tachyon 原本的程式。
use std::path::Path;
use std::sync::Arc;
use tachyon::{search::Query, world::{Filter, World}};

pub fn open(path: &str) -> Result<World, String> { World::open(Path::new(path)) }

/// 查一筆。country 是 ISO 兩碼小寫或空字串（空＝全世界）。
pub fn ask(w: &World, q: &str, country: &str, limit: usize) -> String {
    let filter = (!country.is_empty()).then(|| {
        let mut f = Filter::parse(&[], &[]);
        f.country = Some(country.to_string());
        Arc::new(f)
    });
    let query = Query { q: q.to_string(), lon: None, lat: None, limit, bbox: None, typos: true, zoom: None, filter, interpolate: false };
    let hits = w.search(&query);
    let mut v: serde_json::Value = serde_json::from_str(&w.photon_json_match(&hits, "", &query, true)).unwrap_or_default();
    if let Some(fs) = v["features"].as_array_mut() {
        for (f, h) in fs.iter_mut().zip(&hits) {
            let s = &w.shards[h.shard as usize];
            f["score"] = serde_json::json!((h.score * 1000.0).round() / 1000.0);
            f["zh"] = serde_json::json!(s.lang_name(h.ent, "zh").and_then(|i| s.str(i)));
        }
    }
    v["features"].to_string()
}

#[cfg(target_os = "wasi")]
mod web {
    use super::*;
    use std::cell::RefCell;
    thread_local! { static W: RefCell<Option<World>> = const { RefCell::new(None) }; static OUT: RefCell<String> = const { RefCell::new(String::new()) }; }
    #[no_mangle]
    pub extern "C" fn buf(n: usize) -> *mut u8 { let mut v = Vec::<u8>::with_capacity(n.max(1)); let p = v.as_mut_ptr(); std::mem::forget(v); p }
    unsafe fn take(p: *mut u8, n: usize) -> String { String::from_utf8_lossy(&Vec::from_raw_parts(p, n, n.max(1))).into_owned() }
    fn put(s: String) -> usize { OUT.with(|o| { *o.borrow_mut() = s; o.borrow().len() }) }
    #[no_mangle]
    pub extern "C" fn out_ptr() -> *const u8 { OUT.with(|o| o.borrow().as_ptr()) }
    /// 回傳 0＝成功；否則是錯誤訊息長度（用 out_ptr 讀）
    /// # Safety
    /// p 必須來自 buf(n)。
    #[no_mangle]
    pub unsafe extern "C" fn load(p: *mut u8, n: usize) -> usize {
        match open(&take(p, n)) { Ok(w) => { W.with(|x| *x.borrow_mut() = Some(w)); 0 } Err(e) => put(e) }
    }
    /// # Safety
    /// 兩個指標都必須來自 buf。
    #[no_mangle]
    pub unsafe extern "C" fn geocode(q: *mut u8, qn: usize, c: *mut u8, cn: usize, limit: usize) -> usize {
        let (q, c) = (take(q, qn), take(c, cn));
        W.with(|w| put(w.borrow().as_ref().map_or("[]".into(), |w| ask(w, &q, &c, limit))))
    }
}
