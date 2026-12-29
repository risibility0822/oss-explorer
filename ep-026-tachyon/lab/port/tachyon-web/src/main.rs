//! 對答案用的原生版：同一個 ask()，每行一筆查詢（query<TAB>country），每行輸出一個 JSON。
fn main() {
    let w = tachyon_web::open(&std::env::args().nth(1).expect("index")).expect("open");
    for l in std::io::stdin().lines().map_while(Result::ok) {
        let (q, c) = l.split_once('\t').unwrap_or((&l, ""));
        println!("{}", tachyon_web::ask(&w, q, c, 10));
    }
}
