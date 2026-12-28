# 03 常见编译错误与排查

Rust 编译器报错时会给出错误代码（如 `E0382`）、定位、原因和修改建议。遇到报错别慌，按下面的方法阅读即可。需要更详细说明时可以运行：

```sh
rustc --explain E0382
```

## 1. 新手最常遇到的 8 个错误

### E0382：use of moved value（使用了已移动的值）

```rust
let s1 = String::from("hello");
let s2 = s1;
println!("{}", s1); // 错误：s1 的值被移动到 s2
```

**原因**：`String` 的所有权转移给了 `s2`，`s1` 不再有效。
**解决**：改用 `s1.clone()` 深拷贝；或让函数/变量借用 `&s1`；或调整顺序，在移动前用完。

### E0502：cannot borrow as mutable because it is also borrowed as immutable

```rust
let mut v = vec![1, 2, 3];
let r = &v;
v.push(4);          // 错误：v 还被 r 不可变借用着
println!("{}", r);
```

**原因**：同一作用域里同时存在不可变借用和可变借用。
**解决**：把 `println!("{}", r);` 提前，使 `r` 的最后一次使用在 `v.push` 之前（NLL 非词法生命周期），或先用完 `r` 再借用。

### E0499：cannot borrow as mutable more than once

```rust
let mut v = vec![1];
let a = &mut v;
let b = &mut v; // 错误：同时两个可变借用
```

**原因**：同一时刻只能有一个可变借用。
**解决**：用块 `{ }` 限定前一个借用的生命周期，或使用 `RefCell`（第 11 章，运行时检查）。

### E0308：mismatched types（类型不匹配）

```rust
let x: i32 = "42"; // 错误：期望 i32，实际是 &str
```

**原因**：Rust 不做隐式类型转换。
**解决**：显式转换：`"42".parse::<i32>().unwrap()`、`x as f64` 等。注意整数类型 `i32` 和 `i64` 也是不同类型。

### E0599：no method named xxx found（找不到方法）

常见原因：
- 类型不对，比如对 `&str` 调用只在 `String` 上有的 `push_str`；
- 忘记 `use` 某个 trait（例如 `.send()` 需要 `use std::sync::mpsc;`）；
- 迭代器上找不到 `.collect()` 的特殊方法，检查是否需要 `use itertools` 之类的第三方 trait。

### E0282：type annotations needed（需要类型标注）

```rust
let v = Vec::new(); // 不知道元素类型
```

**解决**：写 `let v: Vec<i32> = Vec::new();` 或在后续使用中明确类型，或 `Vec::<i32>::new()`。

### 借用与 `self` 相关的错误（E0507 / E0509）

例如在 `&self` 方法里试图移动字段：

```rust
struct S { name: String }
impl S {
    fn into_name(&self) -> String { self.name } // 错误：不能从借用中移出
}
```

**解决**：返回 `self.name.clone()`，或把方法改成接受 `self`（消耗自身）。

### 生命周期错误（E0106 / E0621）

```rust
fn longest(x: &str, y: &str) -> &str { // 错误：返回的引用和哪个输入同生命周期？
    if x.len() > y.len() { x } else { y }
}
```

**解决**：加上生命周期标注：

```rust
fn longest<'a>(x: &'a str, y: &'a str) -> &'a str { ... }
```

## 2. 运行期常见问题

| 现象 | 原因 | 解决 |
| --- | --- | --- |
| `index out of bounds` | 数组/`Vec` 下标越界，Rust 会 panic 而不是越界读 | 用 `.get(i)` 返回 `Option`，或用 `for` 遍历 |
| `attempt to add with overflow` | debug 模式整数溢出会 panic；release 模式回绕 | 用 `checked_add` / `wrapping_add` / `saturating_add` |
| `called Option::unwrap() on a None value` | 对 `None` 调了 `unwrap()` | 用 `match` / `unwrap_or` / `if let` |
| `called Result::unwrap() on an Err value` | 对 `Err` 调了 `unwrap()` | 用 `?` 或 `match` 处理错误 |
| `RefCell already borrowed` | 同时存在多个 `borrow_mut()` | 用 `{}` 缩短借用范围，或改用 `try_borrow_mut` |
| `PoisonError`（Mutex） | 某个线程拿到锁后 panic | 检查线程内部是否 panic，并确保 join 时处理 |

## 3. 编译器警告不是小事

常见警告与处理：

| 警告 | 含义 | 处理 |
| --- | --- | --- |
| `unused variable: x` | 变量未使用 | 用 `_x` 命名，或删除 |
| `unused mut` | 声明了 mut 但没改 | 去掉 `mut` |
| `dead_code` | 定义了但没被使用的函数/字段 | 示例代码里用 `#[allow(dead_code)]`，正式代码应删掉 |
| `unused_must_use` | 忽略了 `Result` 等返回值 | 用 `?`、`let _ = ...` 或 `.unwrap()`（确认安全时） |

## 4. 阅读报错的顺序

1. **先看第一个错误**：后面的错误往往是第一个错误引发的连锁反应。
2. 看错误代码与说明文字（`help:` 和 `note:` 通常直接告诉你修法）。
3. 看不懂时运行 `rustc --explain E代码`。
4. 再不行，把错误信息连同代码片段搜索或查阅官方文档。

## 5. 用工具帮忙

```sh
cargo check        # 只做类型检查，最快发现错误
cargo clippy       # 更严格的代码建议，如“参数是 &String 但应接受 &str”
cargo fmt          # 统一代码格式
```

## 6. 本教程里刻意保留的“错误示例”

各章注释掉的代码块不是可以随便取消注释的吗？请放心大胆试——它们就是用来让你感受编译器报错的：

| 模块 | 注释掉的错误 | 触发什么 |
| --- | --- | --- |
| `01_variables_and_types` | 给不可变变量赋值 | E0384 cannot assign twice |
| `01_variables_and_types` | `let overflow: u8 = 255 + 1;` | 编译期溢出错误 |
| `03_ownership` | 使用移动后的 `s1` | E0382 use of moved value |
| `03_ownership` | `&v` 与 `&mut v` 同时存在 | E0502 borrow checker |
| `09_lifetimes` | 块外使用受 `b` 约束的引用 | E0597 borrowed value does not live long enough |
| `11_smart_pointers` | 同时两次 `borrow_mut()` | 运行期 panic: already borrowed |

读报错、想原因、改回来——这是掌握所有权的捷径。
