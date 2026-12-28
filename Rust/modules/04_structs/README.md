# 04 结构体与方法

## 本章目标

- 三种结构体：具名字段、元组结构体、单元结构体
- `impl` 块：方法（有 `self` 参数）与关联函数（没有 `self`）
- 字段初始化简写、结构体更新语法
- `#[derive(...)]` 自动派生 `Debug`、`Clone`、`PartialEq` 等

## 要点

```rust
#[derive(Debug, Clone, PartialEq)]
struct Rectangle {
    width: u32,
    height: u32,
}

impl Rectangle {
    fn new(width: u32, height: u32) -> Self {  // 关联函数：Rectangle::new(...)
        Self { width, height }                 // 字段初始化简写
    }

    fn area(&self) -> u32 { self.width * self.height }   // 方法：&self 只读借用
    fn scale(&mut self, k: u32) { ... }                  // 方法：&mut self 可以修改
    fn into_square(self) -> Self { ... }                 // 方法：self 消耗自身
}
```

| 参数 | 含义 | 调用后能否继续用原变量 |
| --- | --- | --- |
| `&self` | 共享借用 | 能 |
| `&mut self` | 可变借用 | 能（但在借用期间不能再用） |
| `self` | 取得所有权 | 不能（已被消费） |

### 结构体更新语法

```rust
let r2 = Rectangle { width: 10, ..r1.clone() };
```

### 派生说明

| 派生 | 作用 |
| --- | --- |
| `Debug` | 可以用 `{:?}` / `{:#?}` 打印 |
| `Clone` | 可以使用 `.clone()` |
| `PartialEq` | 可以用 `==` / `!=` |
| `PartialOrd` | 可以比较大小 |

## 运行

```sh
cargo run --bin m04_structs
```

## 练习题

1. 给 `Rectangle` 加一个方法 `is_square(&self) -> bool`。
2. 定义 `struct Circle { radius: f64 }` 并实现 `area(&self) -> f64` 和 `circumference(&self) -> f64`。
3. 为 `Rectangle` 实现 `Display`（`std::fmt::Display`），输出形如 `30x50`，然后在 `main` 中用 `println!("{}", rect)` 打印。
4. 把 `Point` 改成一个带 `x: i32, y: i32` 的具名字段结构体，实现 `new`、`translate(&mut self, dx: i32, dy: i32)` 和 `distance_squared(&self) -> i32`。
