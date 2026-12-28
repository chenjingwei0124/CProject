# 13 模块与 Cargo 工程

## 本章目标

- 多文件模块：`mod xxx;` + 独立文件
- 目录模块：`mod math;` 对应 `math/mod.rs`（或 `math.rs`）
- `pub` 可见性：默认私有、`pub`、`pub(crate)`
- `use` 引入路径、别名 `as`
- Cargo 包、依赖、常用命令

## 目录结构

```text
13_modules_and_cargo/
├── main.rs            # 入口，声明 mod greetings; mod math;
├── greetings.rs       # greetings 模块
└── math/
    ├── mod.rs         # math 模块入口，声明 pub mod arithmetic; pub mod geometry;
    ├── arithmetic.rs  # 子模块
    └── geometry.rs    # 子模块
```

## 要点

### 声明与查找

- `main.rs` 里写 `mod greetings;`，Rust 会找同目录的 `greetings.rs` 或 `greetings/mod.rs`。
- `math/mod.rs` 里写 `pub mod arithmetic;`，Rust 会找 `math/arithmetic.rs`。
- 模块路径用 `::` 分隔：`math::geometry::circle_area(2.0)`。

### 可见性

| 写法 | 可见范围 |
| --- | --- |
| 默认（不写） | 仅当前模块及子模块可见 |
| `pub` | 全局可见（对外暴露） |
| `pub(crate)` | 当前 crate 内可见，包外不可见 |
| `pub(super)` / `pub(in path)` | 父模块 / 指定路径可见 |

- 子模块可以访问父模块的私有项（用 `super::`）。
- 结构体的字段也各自有可见性，`pub struct` 的字段默认仍是私有的。

### `use`

```rust
use math::geometry::{circle_area, Rectangle}; // 引入多个项
use math::arithmetic::add as add_nums;        // 别名
use math::arithmetic::*;                      // 通配引入（慎用）
```

- `use` 只是缩短路径，不改变可见性。
- 函数习惯引入到调用处；模块/类型可保留完整路径以便区分。

### Cargo 常用命令

| 命令 | 作用 |
| --- | --- |
| `cargo new 名称` | 新建二进制项目（`--lib` 新建库项目） |
| `cargo build` | 编译 debug 版本到 `target/debug/` |
| `cargo build --release` | 编译优化版本到 `target/release/` |
| `cargo run --bin 名称 -- 参数...` | 编译并运行某个二进制，`--` 之后的参数传给程序 |
| `cargo check` | 只做类型检查，不生成可执行文件 |
| `cargo test` | 运行测试 |
| `cargo add 依赖` | 添加依赖并更新 `Cargo.toml` |
| `cargo fmt` / `cargo clippy` | 格式化 / 静态检查 |
| `cargo doc --open` | 生成并打开文档 |

### 关于依赖

本教程全部示例不依赖第三方 crate。以后使用外部库时，在 `Cargo.toml` 的 `[dependencies]` 中写入依赖（或 `cargo add`），Cargo 会自动下载并构建。

## 运行

```sh
cargo run --bin m13_modules_and_cargo
cargo test --bin m13_modules_and_cargo
```

> 本章是多文件模块，不能用 `rustc main.rs` 单独编译，必须通过 Cargo 运行。

## 练习题

1. 新建模块 `stats`（`stats.rs`），提供 `mean(&[f64]) -> Option<f64>`、`median`、`variance` 三个 `pub` 函数，在 `main` 中 `use stats::*;` 调用。
2. 在 `math` 下新增子模块 `trigonometry.rs`，提供 `sin`、`cos` 包装函数，并在 `main` 中通过 `math::trigonometry::sin` 调用。
3. 给 `greetings` 添加 `pub(crate) fn version() -> &'static str`，在 `main` 中调用它；再试把某个函数改成私有，看编译器如何报错。
4. 在 `Cargo.toml` 中新增一个 `[[bin]]` 条目，新建一个自己的 `modules/20_my_exercise/main.rs`，并用 `cargo run --bin m20_my_exercise` 运行。
