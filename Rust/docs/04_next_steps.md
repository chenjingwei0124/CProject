# 04 进阶方向与练习题目

完成 17 个模块后，可以从下面的方向继续深入。

## 1. 巩固：把综合项目做厚

在第 16 章 `m16_mini_project` 的基础上尝试扩展，每完成一个都是很好的练习：

- **给待办加优先级**：`enum Priority { High, Medium, Low }`，`list` 时按优先级排序；
- **支持截止日期**：把字符串日期解析为年月日结构体，`list` 时标出过期任务；
- **支持标签**：`Vec<String>` 或 `HashSet<String>`，新增 `filter 标签` 命令；
- **改为 JSON 存储**：先手动实现简单的序列化/反序列化，之后再引入 `serde`；
- **增加交互模式**：不带参数时循环读取用户输入（`std::io::stdin().read_line`），类似 REPL；
- **添加更多测试**：把文件存取逻辑与业务逻辑分离后分别测试。

## 2. 深入标准库

- `std::collections`：`VecDeque`、`BinaryHeap`、`BTreeSet`；
- `std::io`：`Read`/`Write` trait、`BufReader`/`BufWriter`；
- `std::iter`：`Iterator` 的完整方法列表，学会组合使用；
- `std::fmt`：自定义 `Display`/`Debug` 输出；
- `std::path`：用 `Path`/`PathBuf` 处理路径，不要手工拼字符串。

## 3. 重要但本教程未覆盖的主题

| 主题 | 说明 | 建议入口 |
| --- | --- | --- |
| 闭包作为返回类型进阶 | `Box<dyn Fn(...)>` 与 `impl Fn` 的取舍 | 官方教材第 19 章 |
| 宏 | 声明宏 `macro_rules!` 与过程宏 | 官方教材第 20 章 |
| `unsafe` | 裸指针、`unsafe` 块、什么时候需要 | 官方教材第 20 章 |
| 异步编程 | `async/await`、`Future`、`tokio` | Rust Async Book |
| 错误处理库 | `thiserror`、`anyhow` | 各自文档 |
| 常用 crate | `serde`（序列化）、`clap`（命令行）、`regex`（正则）、`rand`（随机数）、`log`/`tracing`（日志） | crates.io |
| 零成本抽象与性能 | 迭代器为什么快、什么时候用 `unsafe` | 《Rust 程序设计语言》与性能分析工具 |

## 4. 练习题目

### 基础练习

1. **温度转换**：实现 `c_to_f(f64) -> f64` 与 `f_to_c(f64) -> f64`，`main` 里打印对照表。
2. **猜数字**（不依赖外部 crate）：用 `std::io::stdin` 读取输入，自己实现随机数（例如用时间戳做种子的线性同余生成器），最多 7 次机会并提示“大了/小了”。
3. **单词计数**：读入一段文本，用 `HashMap` 统计每个单词的出现次数，按次数从高到低输出前 5 个。
4. **矩阵乘法**：用 `Vec<Vec<f64>>` 或嵌套数组实现 2x2/3x3 矩阵乘法，写测试验证。

### 所有权与 trait 专项

5. **栈**：实现一个带 `push`/`pop`/`peek`/`len` 的泛型 `Stack<T>`，用 `Vec<T>` 作为底层存储，写单元测试。
6. **形状面积**：定义一个 `trait Shape { fn area(&self) -> f64; fn name(&self) -> &str; }`，实现圆形、矩形、三角形，并写一个函数接收 `Vec<Box<dyn Shape>>` 返回总面积。再实现一个 `impl fmt::Display for ...` 用于打印。
7. **图书管理**：`struct Book { title, author, isbn }` 和 `struct Library { books: Vec<Book> }`，实现添加、按 ISBN 查找、借出/归还（用 `Option<Book>` 表示已借出）。重点体会借用与所有权的取舍。

### 进阶练习

8. **表达式求值器**：把第 05 章的 `Expr` 扩展为解析字符串表达式（例如 `"1+2*3"`）并求值。提示：先写一个简单的词法分析器，把字符串切成 `Vec<Token>`，再写递归下降解析器。
9. **自定义迭代器**：实现 `Fibonacci` 迭代器，可以按需生成前 N 个斐波那契数，用 `take(n).collect()` 使用。
10. **多线程求和**：把一个大数组切分成若干块，每个线程（`std::thread::spawn`）计算一块的和，用 `Arc` 汇总结果，验证结果等于单线程 `iter().sum()`。

## 5. 推荐资源

- [The Rust Programming Language](https://doc.rust-lang.org/book/)（官方教材，有中文译本《Rust 程序设计语言》）
- [Rust by Example](https://doc.rust-lang.org/rust-by-example/)
- [Rustlings](https://github.com/rust-lang/rustlings)：通过修编译错误学习的小练习集
- [Rust 标准库文档](https://doc.rust-lang.org/std/)
- [The Rustonomicon](https://doc.rust-lang.org/nomicon/)：unsafe Rust 深入
- [This Week in Rust](https://this-week-in-rust.org/)：社区动态

学完后最好的巩固方式：**用 Rust 写一个你自己会用的小工具**——配置解析器、文件重命名器、文本统计工具、简单的 HTTP 客户端或 CLI 游戏都可以。
