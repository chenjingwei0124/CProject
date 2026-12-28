# 08 泛型与 trait

## 本章目标

- 泛型函数、泛型结构体
- 定义 trait 并为其实现类型；trait 约束（`T: Trait` / `where`）
- `impl Trait`、`dyn Trait`（trait 对象）
- 常用标准库 trait：`Display`、`Debug`、`PartialEq`、`PartialOrd`、`From`/`Into`、`Add`
- 默认方法与运算符重载

## 要点

### 泛型

```rust
fn largest<T: PartialOrd + Copy>(list: &[T]) -> T { ... }
struct Pair<T> { first: T, second: T }
```

- 泛型在编译期单态化（monomorphization）：为每个具体类型生成专用代码，没有运行时开销。
- 需要在泛型上做什么操作，就在约束里声明对应的 trait：要比较，加 `PartialOrd`；要打印，加 `Display`。

### trait

```rust
trait Shape {
    fn name(&self) -> &str;       // 必须实现
    fn area(&self) -> f64;
    fn describe(&self) -> String {  // 默认实现，可覆盖
        format!("{} 面积 {:.2}", self.name(), self.area())
    }
}

impl Shape for Circle {
    fn name(&self) -> &str { "圆形" }
    fn area(&self) -> f64 { ... }
}
```

### `impl Trait` 与 `dyn Trait`

| 写法 | 含义 | 特点 |
| --- | --- | --- |
| `fn f(x: impl Shape)` / `fn f<T: Shape>(x: T)` | 静态分发 | 编译期单态化，性能好，但同一函数每次只能接收同一具体类型 |
| `&dyn Shape` / `Box<dyn Shape>` | 动态分发 | 可以存入不同类型，运行时通过虚表调用 |

### 标准库 trait

- `Display`（`{}`）与 `Debug`（`{:?}`）
- `PartialEq`（`==`）、`PartialOrd`（`<` 等）
- `From<T>` / `Into<U>`：类型转换；实现 `From` 会自动得到 `Into`
- `Add` 等运算符 trait 可以重载运算符
- `Clone`、`Copy`、`Default`、`Iterator`（第 10 章）

## 运行

```sh
cargo run --bin m08_generics_and_traits
```

## 练习题

1. 写一个泛型函数 `max_of_three<T: PartialOrd + Copy>(a: T, b: T, c: T) -> T`。
2. 定义 trait `Animal { fn name(&self) -> &str; fn sound(&self) -> &str; fn speak(&self) -> String { format!("{}说：{}", self.name(), self.sound()) } }`，实现 `Dog`、`Cat`，写一个函数接收 `Vec<Box<dyn Animal>>` 并逐一调用 `speak`。
3. 为 `Meter` 实现 `Sub`（`std::ops::Sub`）和 `Mul<f64>`，让 `Meter(5.0) * 2.0 == Meter(10.0)`。
4. 实现一个泛型结构体 `Stack<T>`，提供 `push`、`pop`、`peek`、`len` 方法（第 10 章/综合项目也会用到）。
5. 为你的自定义类型实现 `From<&str>` 并写出如何用 `.into()` 转换的示例。
