//! redcheck: a thin wrapper over three PdfCraft crates (pdfcraft-audit, pdfcraft-annot,
//! pdfcraft-redact) for the episode's browser prototype. Raw C ABI so the page needs no
//! wasm-bindgen glue: the page copies the PDF bytes in, calls `audit` or `fix`, reads JSON/bytes out.
use std::sync::Arc;

use pdfcraft_annot::{Meta, NewAnnotation, Shape, Style, add_annotation, rect_quad};
use pdfcraft_audit::{AuditFinding, audit_redactions};
use pdfcraft_cos::{Document, SaveOptions, write_full};

fn findings_json(f: &[AuditFinding]) -> serde_json::Value {
    serde_json::Value::Array(
        f.iter()
            .map(|x| serde_json::json!({"page": x.page + 1, "kind": x.kind.clone().id(), "rect": x.rect, "covered_text": x.covered_text}))
            .collect(),
    )
}

/// Audit a PDF: {"ok":true,"pages":N,"findings":[...]} or {"ok":false,"error":"..."}.
pub fn audit_json(bytes: &[u8], password: Option<&str>) -> serde_json::Value {
    let doc = match Document::open_with_password(Arc::new(bytes.to_vec()), password) {
        Ok(d) => d,
        Err(e) => return serde_json::json!({"ok": false, "stage": "open", "error": e.to_string()}),
    };
    match audit_redactions(&doc) {
        Ok(f) => serde_json::json!({"ok": true, "findings": findings_json(&f)}),
        Err(e) => serde_json::json!({"ok": false, "stage": "audit", "error": e.to_string()}),
    }
}

/// Turn every finding the user picked (indexes into the audit list; None = all) into a real
/// redaction: add a /Redact mark over the cover and apply every mark. Returns (report, new bytes).
pub fn fix(bytes: &[u8], password: Option<&str>, pick: Option<&[usize]>) -> (serde_json::Value, Vec<u8>) {
    let mut doc = match Document::open_with_password(Arc::new(bytes.to_vec()), password) {
        Ok(d) => d,
        Err(e) => return (serde_json::json!({"ok": false, "stage": "open", "error": e.to_string()}), Vec::new()),
    };
    let found = match audit_redactions(&doc) {
        Ok(f) => f,
        Err(e) => return (serde_json::json!({"ok": false, "stage": "audit", "error": e.to_string()}), Vec::new()),
    };
    let mut added = 0usize;
    for (i, f) in found.iter().enumerate() {
        if pick.is_some_and(|p| !p.contains(&i)) {
            continue;
        }
        if f.kind.clone().id() == "unapplied-mark" {
            continue; // already a /Redact mark: apply() below handles it
        }
        let shape = Shape::Redact { quads: vec![rect_quad(f.rect)], overlay: String::new(), look: Default::default() };
        let style = Style::default_for(&shape);
        let na = NewAnnotation { page: f.page, shape, style, contents: String::new(), author: "redcheck".into() };
        let meta = Meta { date: None, id: format!("redcheck-{i}") };
        if let Err(e) = add_annotation(&mut doc, &na, &meta) {
            return (serde_json::json!({"ok": false, "stage": "mark", "error": e.to_string()}), Vec::new());
        }
        added += 1;
    }
    let report = match pdfcraft_redact::apply(&mut doc, None) {
        Ok(r) => r,
        Err(e) => return (serde_json::json!({"ok": false, "stage": "apply", "error": e.to_string()}), Vec::new()),
    };
    let out = match write_full(&doc, &SaveOptions::default()) {
        Ok(b) => b,
        Err(e) => return (serde_json::json!({"ok": false, "stage": "save", "error": e.to_string()}), Vec::new()),
    };
    // Check our own work: re-open the saved bytes and audit again.
    let after = audit_json(&out, password);
    let rep = serde_json::json!({
        "ok": true, "marks_added": added, "marks_applied": report.marks, "glyphs_removed": report.glyphs,
        "pages_changed": report.pages, "images_removed": report.images_removed, "images_cleared": report.images_cleared,
        "paths_removed": report.paths_removed, "annotations_removed": report.annotations, "metadata_removed": report.metadata,
        "after": after, "bytes": out.len()
    });
    (rep, out)
}

// ---------- wasm exports (wasm-bindgen) ----------
#[cfg(target_arch = "wasm32")]
mod web {
    use wasm_bindgen::prelude::*;
    use std::cell::RefCell;
    thread_local! { static LAST: RefCell<String> = RefCell::new(String::new()); }
    fn pw(s: &str) -> Option<&str> { if s.is_empty() { None } else { Some(s) } }
    /// Audit: returns JSON text.
    #[wasm_bindgen]
    pub fn audit(bytes: &[u8], password: &str) -> String { super::audit_json(bytes, pw(password)).to_string() }
    /// Fix: returns the new PDF bytes (empty on failure); the JSON report is in last_report().
    #[wasm_bindgen]
    pub fn fix(bytes: &[u8], password: &str, picks: &str) -> Vec<u8> {
        let p: Option<Vec<usize>> = if picks.is_empty() { None } else { Some(picks.split(',').filter_map(|x| x.trim().parse().ok()).collect()) };
        let (rep, out) = super::fix(bytes, pw(password), p.as_deref());
        LAST.with(|l| *l.borrow_mut() = rep.to_string());
        out
    }
    #[wasm_bindgen]
    pub fn last_report() -> String { LAST.with(|l| l.borrow().clone()) }
}
