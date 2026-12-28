//! # 01 变量与基本类型
//!
//! 本章目标：
//! 1. 变量默认不可变，`mut` 才能修改
//! 2. 影子变量（shadowing）的用法
//! 3. 标量类型：整数、浮点、布尔、字符
//! 4. 复合类型：元组、数组
//! 5. 类型转换与字面量后缀

fn shadow_demo() {
    let x = 5;
    println!("初始 x = {}", x);

    // 影子变量：用 let 重新绑定同名变量，类型都可以变
    let x = x + 1;
    println!("影子后 x = {}", x);
    {
        // 内层块的影子只影响块内
        let x = x * 2;
        println!("内层块里 x = {}", x);
    }
    println!("离开块后 x = {}", x);
}

fn tuples_and_arrays() {
    // 元组：可以把不同类型放在一起，长度固定
    let person = ("小明", 18, 1.75);
    let (name, age, height) = person; // 解构
    println!("{} {}岁 身高{}米", name, age, height);
    // 通过索引访问，索引是常量
    println!("姓名 = {}", person.0);

    // 数组：元素类型相同，长度固定。
    // 注意：数组长度是类型的一部分，[i32; 3] 和 [i32; 4] 是两个类型。
    let scores: [i32; 4] = [90, 85, 77, 100];
    println!("第一门成绩 = {}", scores[0]);
    println!("数组长度 = {}", scores.len());
    println!("安全索引测试：",);
    let idx = 2;
    println!("scores[{}] = {}", idx, scores[idx]);
    // 越界索引会在运行期 panic（见 docs/05_troubleshooting.md）
}

fn scalar_types() {
    // 默认整数是 i32，默认浮点是 f64
    let default_int = 42;
    let default_float = 3.14;
    println!("默认整数 {} 默认浮点 {}", default_int, default_float);

    // 各种整型
    let a: i8 = -128;
    let b: u8 = 255;
    let c: i64 = 9_000_000_000; // 下划线只是可读分隔
    let d: usize = 100; // usize 常用于下标和长度
    let e: isize = -1;
    println!("i8={} u8={} i64={} usize={} isize={}", a, b, c, d, e);

    // 字面量后缀
    let hex = 0xff;
    let oct = 0o77;
    let bin = 0b1010_1010;
    let byte = b'A'; // u8
    println!("hex={} oct={} bin={} byte={}", hex, oct, bin, byte);

    // 布尔与字符
    let t: bool = true;
    let ch: char = '中'; // char 是 Unicode 标量，占 4 字节
    println!("bool={} char={} 字节数={}", t, ch, ch.len_utf8());
}

fn type_casting() {
    let i = 300_i32;
    // Rust 不会隐式转换，必须显式 as
    let small = i as u8; // 溢出截断，300 % 256 = 44
    println!("300 i32 as u8 = {}", small);

    let f = 3.99_f64;
    let truncated = f as i32; // 向零取整
    println!("3.99 as i32 = {}", truncated);

    let big = 'A' as u32; // 字符转码点
    println!("'A' 的码点是 {}", big);

    // 整数溢出：调试模式下会 panic，发布模式下回绕
    // let overflow: u8 = 255 + 1; // 这一行在 debug 编译时会 panic，所以注释掉
    let wrapped = 255_u8.wrapping_add(1);
    println!("u8 255 wrapping_add 1 = {}", wrapped);
}

fn main() {
    let immutable = 10;
    // immutable = 20; // 编译错误：不能给不可变变量赋值
    println!("不可变变量 = {}", immutable);

    let mut counter = 0;
    counter += 1;
    counter += 2;
    println!("可变变量 counter = {}", counter);

    // 常量：必须写类型，且值必须是编译期常量
    const MAX_SCORE: u32 = 100;
    println!("常量 MAX_SCORE = {}", MAX_SCORE);

    shadow_demo();
    tuples_and_arrays();
    scalar_types();
    type_casting();

    assert_eq!(counter, 3);
    assert_eq!(MAX_SCORE, 100);
    println!("第 01 章全部断言通过。");
}
