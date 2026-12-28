//! # 00 Hello World
//!
//! 本章目标：
//! 1. 认识一个 Rust 程序的最小结构
//! 2. 学会 `println!` / `format!` 的基本用法
//! 3. 理解 `fn main()` 是程序入口

/// 一个普通的函数：接收名字，返回一句问候语。
/// `&str` 是字符串切片（后面第 03 章会详细讲），这里先照写即可。
fn greet(name: &str) -> String {
    // format! 会生成一个新字符串，而不是直接打印
    format!("你好，{}！欢迎学习 Rust。", name)
}

fn main() {
    // println! 带感叹号，说明它是一个“宏”，而不是普通函数。
    // 它在编译期检查格式化参数是否匹配。
    println!("Hello, Rust!");
    println!("你好，Rust!");

    // 调用上面定义的函数
    let message = greet("小明");
    println!("{}", message);

    // 格式化小实验
    let language: &str = "Rust";
    let year = 2015;
    println!("{} 自 {} 年发布 1.0 版本", language, year);
    println!("{:?} 可以打印各种值，比如元组：{:?}", language, (1, 2.5, 'A'));

    // 打印一行到标准错误（日志调试时常用）
    eprintln!("（这行写到标准错误 stderr，不影响标准输出 stdout）");

    // 用 assert 检查结果：不成立时程序会 panic
    assert_eq!(message, "你好，小明！欢迎学习 Rust。");
    assert!(language.len() == 4);
    println!("所有断言通过。");
}
