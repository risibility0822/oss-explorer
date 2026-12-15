//! Native twin of the wasm module: `redcheck audit a.pdf` / `redcheck fix a.pdf out.pdf`.
fn main() {
    let a: Vec<String> = std::env::args().collect();
    let bytes = std::fs::read(&a[2]).expect("read");
    match a[1].as_str() {
        "audit" => println!("{}", redcheck::audit_json(&bytes, None)),
        "fix" => {
            let (rep, out) = redcheck::fix(&bytes, None, None);
            if !out.is_empty() { std::fs::write(&a[3], out).expect("write"); }
            println!("{rep}");
        }
        _ => eprintln!("usage"),
    }
}
