# 05 枚举与模式匹配

## 本章目标

- 枚举的变体可以携带数据（元组风格或具名字段风格）
- `match` 表达式：必须穷尽所有可能，可以解构数据、加守卫条件
- `Option<T>` 处理“可能没有值”
- `if let`、`while let`、`let ... else`
- 用递归枚举 + `Box` 表示树形结构（这章先见到 `Box` 的用法，第 11 章细讲）

## 要点

### 枚举携带数据

```rust
#[derive(Debug)]
enum Shape {
    Circle(f64),                          // 元组风格
    Rectangle(f64, f64),
    Triangle { base: f64, height: f64 },  // 具名字段风格
}
```

### `match`

```rust
match shape {
    Shape::Circle(r) => PI * r * r,              // 解构出 r
    Shape::Rectangle(w, h) => w * h,
    Shape::Triangle { base, height } => 0.5 * base * height,
}
```

- 分支必须覆盖所有可能，否则编译报错；不想逐个列举时用 `_ => ...`。
- 可以匹配字面量、范围（`1..=5`）、多个模式（`6 | 7`）、守卫条件（`Some(v) if v > 0`）。
- `match` 是表达式，每个分支返回的值类型必须一样。

### `Option<T>`

```rust
enum Option<T> { Some(T), None }   // 标准库定义（简化）
```

- 用 `Option` 表达“有值/无值”，编译器强制你在使用前处理 `None`，避免空指针问题。
- 常用方法：`unwrap_or`、`map`、`and_then`、`is_some/is_none`、`ok_or`。

### 其他模式匹配语法

| 写法 | 用途 |
| --- | --- |
| `if let Some(x) = opt { ... }` | 只关心一个分支 |
| `while let Some(x) = iter.next()` | 循环直到模式不匹配 |
| `let Some(x) = opt else { return; };` | 不匹配时提前返回（1.65+） |
| `let (a, b) = tuple;` | 解构元组 |
| `[first, .., last]` | 解构数组/切片 |

## 运行

```sh
cargo run --bin m05_enums_and_pattern_matching
```

## 练习题

1. 给 `Shape` 增加一个 `Perimeter` 变体（或新增枚举），计算各形状的周长，并补充测试。
2. 给 `describe_option` 增加分支：处理 `Some(v)` 为偶数的情况（提示：用 `Some(v) if v % 2 == 0 =>`）。
3. 扩展表达式求值器：增加 `%`（取余）运算符，并支持解析 `Expr::Num` 的负数。
4. 用枚举 `TrafficLight { Red, Yellow, Green }` 实现 `next(&self) -> TrafficLight` 和 `duration_seconds(&self) -> u32`。
