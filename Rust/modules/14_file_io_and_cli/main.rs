//! # 14 文件读写与命令行参数
//!
//! 本章目标：
//! 1. 读取整个文本文件：`fs::read_to_string`
//! 2. 写入文本文件：`fs::write`
//! 3. 按行读取与追加写入
//! 4. 路径处理与文件是否存在
//! 5. `std::env::args` 读取命令行参数
//! 6. 自定义错误用 `?` 统一处理
//!
//! 说明：示例文件写到系统临时目录下的 `rustlearn_demo` 文件夹，
//! 不影响项目目录，运行结束会清理。

use std::fs::{self, File, OpenOptions};
use std::io::{self, BufRead, BufReader, Write};
use std::path::{Path, PathBuf};

fn demo_dir() -> PathBuf {
    let mut dir = std::env::temp_dir();
    dir.push("rustlearn_demo");
    fs::create_dir_all(&dir).expect("无法创建临时目录");
    dir
}

fn write_demo(dir: &Path) -> io::Result<()> {
    let path = dir.join("notes.txt");

    // 1. 一次性写入字符串（会覆盖已有文件）
    fs::write(&path, "第一行：你好，文件！\n第二行：Rust I/O\n")?;
    println!("写入完成：{}", path.display());

    // 2. 追加写入
    let mut file = OpenOptions::new()
        .append(true) // 追加模式
        .open(&path)?;
    writeln!(file, "第三行：追加的内容")?;
    file.flush()?; // 确保缓冲区刷到磁盘

    // 3. 一次性读取
    let content = fs::read_to_string(&path)?;
    println!("--- 读取全文 ---");
    print!("{}", content);
    assert!(content.contains("第二行"));

    // 4. 按行读取
    let file = File::open(&path)?;
    let reader = BufReader::new(file);
    println!("--- 按行读取 ---");
    let mut line_count = 0;
    for (i, line) in reader.lines().enumerate() {
        let line = line?; // 每行单独处理 I/O 错误
        println!("第 {i} 行（从 0 开始）：{line}");
        line_count += 1;
    }
    assert_eq!(line_count, 3);

    // 5. 文件元数据与存在性
    println!("文件存在吗？{}", path.exists());
    let meta = fs::metadata(&path)?;
    println!("文件大小：{} 字节", meta.len());
    assert!(meta.is_file());

    Ok(())
}

fn list_dir(dir: &Path) -> io::Result<()> {
    println!("--- 目录内容 ---");
    for entry in fs::read_dir(dir)? {
        let entry = entry?;
        println!("  {}", entry.file_name().to_string_lossy());
    }
    Ok(())
}

fn sum_numbers(path: &Path) -> Result<i64, Box<dyn std::error::Error>> {
    let content = fs::read_to_string(path)?;
    let mut total = 0;
    for line in content.lines() {
        let n: i64 = line.trim().parse()?;
        total += n;
    }
    Ok(total)
}

fn command_line_part() {
    // 命令行参数：第一个是程序名，后面是用户参数
    let args: Vec<String> = std::env::args().collect();
    println!("--- 命令行参数 ---");
    println!("程序名：{}", args.first().map(String::as_str).unwrap_or("(未知)"));
    if args.len() > 1 {
        println!("收到的参数：{:?}", &args[1..]);
    } else {
        println!("没有额外参数。试试：cargo run --bin m14_file_io_and_cli -- 小明 18");
    }
}

fn main() -> Result<(), Box<dyn std::error::Error>> {
    let dir = demo_dir();
    write_demo(&dir)?;
    list_dir(&dir)?;

    // 解析一组数字并求和；错误统一用 ? 抛出
    let numbers_path = dir.join("numbers.txt");
    fs::write(&numbers_path, "10\n20\n30\n")?;
    let sum = sum_numbers(&numbers_path)?;
    println!("numbers.txt 求和 = {}", sum);
    assert_eq!(sum, 60);

    // 错误处理：文件不存在时展示可读错误，而不是 panic
    let missing = dir.join("not_exist.txt");
    match sum_numbers(&missing) {
        Ok(v) => println!("意外成功：{}", v),
        Err(e) => println!("读取不存在的文件，按预期报错：{}", e),
    }

    command_line_part();

    // 清理示例生成的临时文件
    fs::remove_dir_all(&dir)?;
    println!("已清理临时目录：{}", dir.display());

    println!("第 14 章全部断言通过。");
    Ok(())
}
