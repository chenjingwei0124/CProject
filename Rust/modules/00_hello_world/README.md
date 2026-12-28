# 00 Hello World

## 本章目标

- 认识一个 Rust 程序的最小结构：`fn main()` 是入口
- 理解 `println!`、`eprintln!`、`format!` 的区别
- 会写简单的函数并调用

## 要点

| 概念 | 说明 |
| --- | --- |
| `fn main()` | 程序从 `main` 开始执行，没有返回值（返回 `()`） |
| `println!("...")` | 打印到标准输出并换行，末尾的 `!` 表示它是**宏** |
| `eprintln!("...")` | 打印到标准错误（stderr） |
| `format!("...")` | 不打印，返回一个 `String` |
| `assert_eq!(a, b)` | 断言相等，不成立会 panic |

### 格式化占位符

```rust
println!("{}", 42);          // 默认 Display
println!("{:?}", (1, 2));     // Debug，调试用，适合元组/数组/结构体
println!("{:#?}", value);     // 美化版 Debug（多行）
println!("{:.2}", 3.14159);   // 保留两位小数
println!("{0} {1} {0}", "a", "b"); // 按位置引用参数
```

### 字符串字面量

- `"hello"` 的类型是 `&str`（字符串切片），本身不可变。
- 需要动态修改字符串时用 `String::from("hello")` 或 `"hello".to_string()`，第 03 章会细讲所有权。

## 运行

```sh
cargo run --bin m00_hello_world
```

## 练习题

1. 修改 `greet` 函数，让它在名字为空字符串时返回单独的“你好！”（提示：`if name.is_empty()`）。
2. 增加一个函数 `add(a: i32, b: i32) -> i32`，在 `main` 中调用并打印结果。
3. 用 `println!` 的格式参数打印一张 3 行的简单表格（姓名、年龄、城市）。
