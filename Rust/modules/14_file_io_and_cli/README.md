# 14 文件读写与命令行参数

## 本章目标

- 读取整个文本文件：`fs::read_to_string`
- 写入文本文件：`fs::write`、追加：`OpenOptions::append`
- 按行读取：`BufReader::new(file).lines()`
- 路径处理与元数据：`Path`/`PathBuf`、`exists`、`metadata`
- 读取命令行参数：`std::env::args`
- 用 `Result` + `?` 统一处理 I/O 错误

## 要点

### 读写文件

```rust
use std::fs::{self, File, OpenOptions};
use std::io::{BufRead, BufReader, Write};

// 写（覆盖）
fs::write("a.txt", "hello\n")?;

// 追加
let mut f = OpenOptions::new().append(true).open("a.txt")?;
writeln!(f, "more")?;

// 读全文
let text = fs::read_to_string("a.txt")?;

// 按行读
let reader = BufReader::new(File::open("a.txt")?);
for (i, line) in reader.lines().enumerate() {
    let line = line?; // 每一行都可能出错
    println!("{}: {}", i, line);
}
```

### I/O trait 的导入

- 按行读取需要 `use std::io::BufRead;`
- 写字符串需要 `use std::io::Write;`
- 忘记 `use` 时会出现“no method named `lines`/`write_fmt` found”之类的报错——这是第 07 章学的 trait 在起作用。

### 路径

- 用 `Path`/`PathBuf` 而不是字符串拼接路径，跨平台更安全。
- `dir.join("file.txt")` 拼接路径；`Path::display()` 用于打印；`exists()` 判断存在。
- `std::env::temp_dir()` 返回系统临时目录。

### 命令行参数

```rust
let args: Vec<String> = std::env::args().skip(1).collect();
```

- `args[0]` 是程序名，`skip(1)` 取用户参数。
- 使用 `cargo run` 时，程序参数要放在 `--` 之后：

```sh
cargo run --bin m14_file_io_and_cli -- 小明 18
```

### 错误处理

- 示例 `main` 返回 `Result<(), Box<dyn std::error::Error>>`，函数体内的 `?` 遇到错误会自动转成 `Box<dyn Error>` 并向上报告。
- 对“预期可能失败”的操作（例如读不存在的文件），用 `match` 给出可读提示。

## 运行

```sh
cargo run --bin m14_file_io_and_cli
cargo run --bin m14_file_io_and_cli -- 小明 18
```

> 示例会在系统临时目录下创建并清理 `rustlearn_demo` 文件夹，不会污染项目目录。

## 练习题

1. 写一个函数 `count_lines(path: &Path) -> io::Result<usize>`，统计文件的行数。
2. 写一个函数 `copy_file(src: &Path, dst: &Path) -> io::Result<u64>`，复制文件并返回复制的字节数。
3. 实现一个简单的命令行程序：第一个参数是文件路径，输出该文件的单词数和字符数（类似 `wc` 的简化版）。
4. 写一个函数 `find_lines(path: &Path, keyword: &str) -> io::Result<Vec<String>>`，返回包含关键字的行。
