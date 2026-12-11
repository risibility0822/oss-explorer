fn main() {
    let a: Vec<String> = std::env::args().collect();
    println!("{}", fcmini::run(&a[1], a[2] == "1", a[3].parse().unwrap(), a[4].parse().unwrap(), 10.0));
}
