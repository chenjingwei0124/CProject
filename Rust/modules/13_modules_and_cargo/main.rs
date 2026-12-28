//! # 13 模块与 Cargo 工程
//!
//! 本章目标：
//! 1. 多文件模块：`mod xxx;` + 独立文件
//! 2. 模块嵌套：`mod` 目录结构
//! 3. `pub` 可见性：私有（默认）、`pub`、`pub(crate)`
//! 4. `use` 与路径别名
//! 5. `cargo` 常用命令了解

// 声明子模块，Rust 会去找同目录下的 greetings.rs 和 math/mod.rs
mod greetings;
mod math;

// use 把深层路径引入当前作用域
use greetings::{
    formal::greet_formal, // 嵌套模块里的函数
    greet_informal,
};
use math::geometry::{circle_area, Rectangle};
use math::arithmetic::add;

fn main() {
    // ---------- 1. 调用同级模块 ----------
    println!("{}", greet_informal("小明"));
    println!("{}", greet_formal("王教授"));

    // ---------- 2. 调用嵌套模块 ----------
    println!("3 + 4 = {}", add(3, 4));
    println!("3 * 4 = {}", math::arithmetic::multiply(3, 4));
    println!("12 / 4 = {:?}", math::arithmetic::divide(12, 4));
    println!("12 / 0 = {:?}", math::arithmetic::divide(12, 0));
    println!("半径 2 的圆面积 = {:.2}", circle_area(2.0));

    // ---------- 3. 结构体来自子模块 ----------
    let rect = Rectangle::new(4.0, 5.0);
    println!("矩形 {} 面积 = {:.1}", rect.describe(), rect.area());
    assert_eq!(rect.area(), 20.0);

    // ---------- 4. 完整路径调用（不使用 use 时） ----------
    println!("完整路径调用：{}", math::arithmetic::subtract(10, 3));
    assert_eq!(math::arithmetic::subtract(10, 3), 7);

    // 私有函数不能从外部调用：greetings::secret() 无法访问
    // （greetings.rs 里的 secret 没有 pub）

    // ---------- 5. 可见性示例 ----------
    // math::arithmetic 模块本身 pub，里面的 pub fn 才能被外部访问。
    // math 的 inner_helper 是 pub(crate)：包内可见、包外不可见。

    // ---------- 6. Cargo 常用命令 ----------
    // cargo new 项目名           新建项目
    // cargo build                编译（debug）
    // cargo build --release      优化编译
    // cargo run --bin 名称       运行某个二进制
    // cargo test                 运行测试
    // cargo check                只做类型检查，不生成产物
    // cargo fmt                  代码格式化
    // cargo clippy               静态检查与建议
    // cargo add 依赖名           添加依赖并写入 Cargo.toml
    // cargo doc --open           生成并打开文档

    println!("第 13 章全部断言通过。");
}
