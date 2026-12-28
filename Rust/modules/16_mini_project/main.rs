//! # 16 综合项目：命令行待办清单（Todo）
//!
//! 把前面学到的知识串起来：
//! - 结构体与枚举（`Todo`、`Command`）
//! - 集合（`Vec`）
//! - 错误处理（`Result` + 自定义错误）
//! - 借用与所有权
//! - 文件读写（持久化到文本文件）
//! - 迭代器与闭包
//! - 模式匹配
//!
//! 运行方式：
//! ```sh
//! cargo run --bin m16_mini_project                       # 无参数：自动演示一遍
//! cargo run --bin m16_mini_project -- add "学习所有权"
//! cargo run --bin m16_mini_project -- list
//! cargo run --bin m16_mini_project -- done 1
//! cargo run --bin m16_mini_project -- remove 1
//! cargo run --bin m16_mini_project -- clear
//! ```
//!
//! 数据默认保存在系统临时目录下的 `rustlearn_todo.txt`，可通过环境变量
//! `RUSTLEARN_TODO_FILE` 指定其他路径。

use std::env;
use std::fmt;
use std::fs;
use std::path::PathBuf;

// ---------- 数据模型 ----------
#[derive(Debug, Clone, PartialEq)]
struct Todo {
    id: u32,
    title: String,
    done: bool,
}

#[derive(Debug, PartialEq)]
enum Command {
    Add(String),
    List,
    Done(u32),
    Remove(u32),
    Clear,
    Help,
}

#[derive(Debug)]
enum AppError {
    Io(std::io::Error),
    Parse(String),
    NotFound(u32),
    InvalidArgs(String),
}

impl fmt::Display for AppError {
    fn fmt(&self, f: &mut fmt::Formatter<'_>) -> fmt::Result {
        match self {
            AppError::Io(e) => write!(f, "文件读写失败：{}", e),
            AppError::Parse(msg) => write!(f, "数据格式错误：{}", msg),
            AppError::NotFound(id) => write!(f, "找不到编号为 {} 的待办", id),
            AppError::InvalidArgs(msg) => write!(f, "参数有误：{}", msg),
        }
    }
}

impl From<std::io::Error> for AppError {
    fn from(e: std::io::Error) -> Self {
        AppError::Io(e)
    }
}

type AppResult<T> = Result<T, AppError>;

// ---------- 命令解析 ----------
fn parse_command(args: &[String]) -> AppResult<Command> {
    let Some(first) = args.first() else {
        return Ok(Command::Help);
    };
    match first.as_str() {
        "add" => {
            // 把后面所有参数用空格连起来作为标题
            let title = args[1..].join(" ").trim().to_string();
            if title.is_empty() {
                Err(AppError::InvalidArgs("add 后面需要标题".to_string()))
            } else {
                Ok(Command::Add(title))
            }
        }
        "list" | "ls" => Ok(Command::List),
        "done" => {
            let id = parse_id(args.get(1))?;
            Ok(Command::Done(id))
        }
        "remove" | "rm" => {
            let id = parse_id(args.get(1))?;
            Ok(Command::Remove(id))
        }
        "clear" => Ok(Command::Clear),
        "help" | "-h" | "--help" => Ok(Command::Help),
        other => Err(AppError::InvalidArgs(format!("未知命令：{other}"))),
    }
}

fn parse_id(arg: Option<&String>) -> AppResult<u32> {
    let Some(s) = arg else {
        return Err(AppError::InvalidArgs("缺少编号".to_string()));
    };
    s.parse::<u32>()
        .map_err(|_| AppError::InvalidArgs(format!("编号必须是数字：{s}")))
}

// ---------- 存储：文本格式，每行 "id|done|title" ----------
fn store_path() -> PathBuf {
    match env::var("RUSTLEARN_TODO_FILE") {
        Ok(p) if !p.trim().is_empty() => PathBuf::from(p),
        _ => env::temp_dir().join("rustlearn_todo.txt"),
    }
}

fn load(path: &PathBuf) -> AppResult<Vec<Todo>> {
    if !path.exists() {
        return Ok(Vec::new());
    }
    let content = fs::read_to_string(path)?;
    let mut todos = Vec::new();
    for (i, line) in content.lines().enumerate() {
        if line.trim().is_empty() {
            continue;
        }
        let mut parts = line.splitn(3, '|');
        let id = parts.next().ok_or_else(|| AppError::Parse(format!("第 {} 行缺少 id", i + 1)))?;
        let done = parts.next().ok_or_else(|| AppError::Parse(format!("第 {} 行缺少状态", i + 1)))?;
        let title = parts.next().ok_or_else(|| AppError::Parse(format!("第 {} 行缺少标题", i + 1)))?;
        let todo = Todo {
            id: id.parse().map_err(|_| AppError::Parse(format!("第 {} 行 id 非法", i + 1)))?,
            title: title.to_string(),
            done: done == "1",
        };
        todos.push(todo);
    }
    Ok(todos)
}

fn save(path: &PathBuf, todos: &[Todo]) -> AppResult<()> {
    let mut text = String::new();
    for t in todos {
        text.push_str(&format!("{}|{}|{}\n", t.id, if t.done { 1 } else { 0 }, t.title));
    }
    fs::write(path, text)?;
    Ok(())
}

// ---------- 业务操作 ----------
fn next_id(todos: &[Todo]) -> u32 {
    todos.iter().map(|t| t.id).max().unwrap_or(0) + 1
}

fn render(todos: &[Todo]) -> String {
    if todos.is_empty() {
        return "（暂无待办）".to_string();
    }
    todos
        .iter()
        .map(|t| {
            let mark = if t.done { "[x]" } else { "[ ]" };
            format!("{} #{:<2} {}", mark, t.id, t.title)
        })
        .collect::<Vec<_>>()
        .join("\n")
}

fn run(todos: &mut Vec<Todo>, cmd: Command) -> AppResult<()> {
    match cmd {
        Command::Add(title) => {
            let id = next_id(todos);
            todos.push(Todo { id, title: title.clone(), done: false });
            println!("已添加 #{}：{}", id, title);
        }
        Command::List => {
            println!("{}", render(todos));
            let done = todos.iter().filter(|t| t.done).count();
            println!("进度：{}/{} 已完成", done, todos.len());
        }
        Command::Done(id) => {
            let todo = todos.iter_mut().find(|t| t.id == id).ok_or(AppError::NotFound(id))?;
            todo.done = true;
            println!("已完成 #{}：{}", id, todo.title);
        }
        Command::Remove(id) => {
            let pos = todos.iter().position(|t| t.id == id).ok_or(AppError::NotFound(id))?;
            let removed = todos.remove(pos);
            println!("已删除 #{}：{}", removed.id, removed.title);
        }
        Command::Clear => {
            todos.clear();
            println!("已清空全部待办");
        }
        Command::Help => {
            println!(
                "用法：\n  add <标题>   添加待办\n  list         查看列表\n  done <编号>   标记完成\n  remove <编号> 删除待办\n  clear        清空全部"
            );
        }
    }
    Ok(())
}

// ---------- 自动演示 ----------
fn demo() -> AppResult<()> {
    println!("=== 未传入命令行参数，自动演示 ===\n");
    let path = env::temp_dir().join("rustlearn_todo_demo.txt");
    if path.exists() {
        let _ = fs::remove_file(&path);
    }
    let mut todos = load(&path)?;

    let scripts: Vec<Vec<&str>> = vec![
        vec!["add", "学习所有权与借用"],
        vec!["add", "写一个猜数字游戏"],
        vec!["add", "阅读标准库文档"],
        vec!["list"],
        vec!["done", "2"],
        vec!["list"],
        vec!["remove", "1"],
        vec!["list"],
    ];
    for script in scripts {
        let args: Vec<String> = script.iter().map(|s| s.to_string()).collect();
        println!("$ todo {}", script.join(" "));
        let cmd = parse_command(&args)?;
        run(&mut todos, cmd)?;
        println!();
        save(&path, &todos)?;
    }

    // 验证持久化：重新从文件读取
    let reloaded = load(&path)?;
    assert_eq!(reloaded.len(), 2);
    assert!(reloaded.iter().any(|t| t.title == "写一个猜数字游戏" && t.done));
    println!("从文件重新读取：\n{}", render(&reloaded));

    let _ = fs::remove_file(&path);
    println!("\n演示完成，临时文件已清理。");
    Ok(())
}

fn main() {
    let args: Vec<String> = env::args().skip(1).collect();
    let result = if args.is_empty() {
        demo()
    } else {
        real_main(&args)
    };
    if let Err(e) = result {
        eprintln!("错误：{}", e);
        std::process::exit(1);
    }
}

fn real_main(args: &[String]) -> AppResult<()> {
    let path = store_path();
    let mut todos = load(&path)?;
    let cmd = parse_command(args)?;
    let is_mutating = !matches!(cmd, Command::List | Command::Help);
    run(&mut todos, cmd)?;
    if is_mutating {
        save(&path, &todos)?;
        println!("（已保存到 {}）", path.display());
    }
    Ok(())
}

// ---------- 测试 ----------
#[cfg(test)]
mod tests {
    use super::*;

    fn s(v: &[&str]) -> Vec<String> {
        v.iter().map(|x| x.to_string()).collect()
    }

    #[test]
    fn parse_add_command() {
        assert_eq!(parse_command(&s(&["add", "你好", "世界"])).unwrap(), Command::Add("你好 世界".to_string()));
        assert!(parse_command(&s(&["add"])).is_err());
    }

    #[test]
    fn parse_other_commands() {
        assert_eq!(parse_command(&s(&["list"])).unwrap(), Command::List);
        assert_eq!(parse_command(&s(&["done", "3"])).unwrap(), Command::Done(3));
        assert_eq!(parse_command(&s(&["remove", "2"])).unwrap(), Command::Remove(2));
        assert!(parse_command(&s(&["done", "abc"])).is_err());
        assert!(parse_command(&s(&["unknown"])).is_err());
    }

    #[test]
    fn add_done_remove_flow() {
        let mut todos = Vec::new();
        run(&mut todos, Command::Add("任务一".to_string())).unwrap();
        run(&mut todos, Command::Add("任务二".to_string())).unwrap();
        assert_eq!(todos.len(), 2);
        assert_eq!(todos[1].id, 2);
        run(&mut todos, Command::Done(1)).unwrap();
        assert!(todos[0].done);
        run(&mut todos, Command::Remove(2)).unwrap();
        assert_eq!(todos.len(), 1);
        assert!(matches!(run(&mut todos, Command::Done(99)), Err(AppError::NotFound(99))));
    }

    #[test]
    fn render_format() {
        let todos = vec![
            Todo { id: 1, title: "a".into(), done: true },
            Todo { id: 2, title: "b".into(), done: false },
        ];
        let text = render(&todos);
        assert!(text.contains("[x] #1  a"));
        assert!(text.contains("[ ] #2  b"));
    }
}
