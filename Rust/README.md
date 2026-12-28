# RustLearn：Rust 语言中文模块化教程

这是一套面向初学者的 Rust 学习资料，包含**中文学习文档**和**可运行的示例代码**。内容按知识模块拆分，每个模块都是一个独立的可执行程序，全部代码只依赖 Rust 标准库，不引入任何第三方 crate，适合从零开始系统学习。

## 学习路线

| 模块 | 主题 | 核心内容 | 示例程序 |
| --- | --- | --- | --- |
| 00 | Hello World | 程序结构、`fn main`、`println!` | `m00_hello_world` |
| 01 | 变量与类型 | 不可变/可变、影子变量、标量、元组、数组、类型转换 | `m01_variables_and_types` |
| 02 | 函数与流程控制 | 函数返回值、`if` 表达式、`loop`/`while`/`for`、循环标签 | `m02_functions_and_control_flow` |
| 03 | 所有权与借用 | move、`clone`、`&T`/`&mut T`、借用规则、切片 | `m03_ownership` |
| 04 | 结构体 | 结构体、元组结构体、`impl`、方法、关联函数 | `m04_structs` |
| 05 | 枚举与模式匹配 | 带数据的枚举、`match`、`Option`、`if let` | `m05_enums_and_pattern_matching` |
| 06 | 常用集合 | `Vec`、`String`、`HashMap`、`HashSet`、`BTreeMap` | `m06_collections` |
| 07 | 错误处理 | `Result`、`?`、自定义错误、`Option` 转换 | `m07_error_handling` |
| 08 | 泛型与 trait | 泛型函数/结构体、trait、trait 对象、运算符重载 | `m08_generics_and_traits` |
| 09 | 生命周期 | 生命周期标注、结构体引用、省略规则、`'static` | `m09_lifetimes` |
| 10 | 闭包与迭代器 | 闭包捕获、`map`/`filter`/`fold`、自定义迭代器 | `m10_closures_and_iterators` |
| 11 | 智能指针 | `Box`、`Rc`、`RefCell`、`Deref`、`Drop` | `m11_smart_pointers` |
| 12 | 并发编程 | 线程、`join`、`mpsc` 通道、`Arc<Mutex<T>>` | `m12_concurrency` |
| 13 | 模块与工程 | 多文件模块、`pub` 可见性、`use`、Cargo 常用命令 | `m13_modules_and_cargo` |
| 14 | 文件与命令行 | 文件读写、按行处理、路径、命令行参数 | `m14_file_io_and_cli` |
| 15 | 测试 | `#[test]`、断言、`should_panic`、`Result` 测试 | `m15_testing` |
| 16 | 综合项目 | 命令行待办清单：结构体 + 枚举 + 错误处理 + 文件持久化 | `m16_mini_project` |

建议按编号依次学习。每个模块目录下都有 `main.rs`（带详细中文注释的示例代码）和 `README.md`（知识点总结与练习题）。

## 环境准备

需要 Rust 工具链。若尚未安装：

```sh
curl --proto '=https' --tlsv1.2 -sSf https://sh.rustup.rs | sh
```

按提示完成后，重新打开终端，执行：

```sh
source "$HOME/.cargo/env"
rustc --version
cargo --version
```

详细说明见 [环境搭建](docs/00_environment.md)。

## 运行示例

本项目本身就是一个 Cargo 包，所有模块都注册在 `Cargo.toml` 的 `[[bin]]` 中。

```sh
cd Rust

# 运行指定示例
cargo run --bin m00_hello_world
cargo run --bin m03_ownership

# 编译全部示例
cargo build

# 运行全部测试
cargo test

# 只运行第 15 章的测试
cargo test --bin m15_testing
```

也可以使用附带的 `Makefile`：

```sh
make build                  # 编译全部
make run BIN=m04_structs    # 运行指定示例
make test                   # 运行测试
make list                   # 列出所有示例名称
make clean                  # 清理编译产物
```

只想单独学习某一个文件时，可以直接用 `rustc`：

```sh
rustc modules/00_hello_world/main.rs -o /tmp/hello
/tmp/hello
```

> 注意：第 13 章是多文件模块示例，需要用 `cargo run --bin m13_modules_and_cargo` 运行，不能直接 `rustc` 单个文件。
>
> 第 14 章会在系统临时目录下创建并清理 `rustlearn_demo` 文件夹；第 16 章的命令行数据默认保存在系统临时目录的 `rustlearn_todo.txt`，可用环境变量 `RUSTLEARN_TODO_FILE` 指定其他路径。

## 目录结构

```text
Rust/
├── Cargo.toml              # 包配置，注册 17 个示例程序
├── Makefile                # 常用命令快捷方式
├── README.md               # 本文件
├── docs/                   # 配套学习文档
│   ├── 00_environment.md   # 环境搭建
│   ├── 01_learning_plan.md # 学习计划与方法
│   ├── 02_rust_vs_c.md     # 给 C 语言学习者的 Rust 对照笔记
│   ├── 03_troubleshooting.md # 常见编译错误与排查
│   └── 04_next_steps.md    # 进阶方向与练习题目
└── modules/                # 各章示例代码与说明
    ├── 00_hello_world/
    │   ├── main.rs
    │   └── README.md
    ├── 01_variables_and_types/
    │   └── ...
    └── 16_mini_project/
        ├── main.rs
        └── README.md
```

## 推荐练习方式

1. **先预测、再运行**：读代码时先猜一猜输出，再 `cargo run` 验证。
2. **主动制造编译错误**：把注释掉的“错误示例”取消注释，认真读编译器给出的错误信息和修复建议——这是学 Rust 最有效的方法。
3. **改一点、跑一次**：每次只改一个知识点，观察结果变化。
4. **完成每章练习**：每个模块的 `README.md` 末尾都有 2～3 道练习题。
5. **保持零警告**：每次修改后都看一眼编译输出，尽量让警告数为 0。

## 学习文档索引

- [00 环境搭建](docs/00_environment.md)
- [01 学习计划与学习方法](docs/01_learning_plan.md)
- [02 从 C 语言到 Rust：对照笔记](docs/02_rust_vs_c.md)
- [03 常见编译错误与排查](docs/03_troubleshooting.md)
- [04 进阶方向与练习题目](docs/04_next_steps.md)

## 官方资料

- [The Rust Programming Language（官方教材，有中文译本）](https://doc.rust-lang.org/book/)
- [Rust 标准库文档](https://doc.rust-lang.org/std/)
- [Rustlings：交互式小练习](https://github.com/rust-lang/rustlings)
- [Rust by Example](https://doc.rust-lang.org/rust-by-example/)
