//! # 05 枚举与模式匹配
//!
//! 本章目标：
//! 1. 枚举可以携带数据
//! 2. `match` 必须穷尽所有分支
//! 3. `Option<T>` 与 `Result<T, E>`
//! 4. `if let` / `while let` / `let ... else`
//! 5. 用枚举模拟一个简单的表达式求值器

#[derive(Debug, PartialEq)]
enum Shape {
    Circle(f64),              // 圆：半径
    Rectangle(f64, f64),      // 矩形：宽、高
    Triangle { base: f64, height: f64 }, // 三角形：底、高
}

impl Shape {
    fn area(&self) -> f64 {
        match self {
            // match 解构枚举里携带的数据
            Shape::Circle(radius) => std::f64::consts::PI * radius * radius,
            Shape::Rectangle(w, h) => w * h,
            Shape::Triangle { base, height } => 0.5 * base * height,
        }
    }
}

#[derive(Debug)]
enum Token {
    Number(i64),
    Plus,
    Minus,
    Star,
    Slash,
}

// 用枚举模拟一个极简表达式：数字 运算符 数字
#[derive(Debug)]
enum Expr {
    Num(f64),
    Binary(char, Box<Expr>, Box<Expr>),
}

fn eval(expr: &Expr) -> f64 {
    match expr {
        Expr::Num(n) => *n,
        Expr::Binary(op, left, right) => {
            let l = eval(left);
            let r = eval(right);
            match op {
                '+' => l + r,
                '-' => l - r,
                '*' => l * r,
                '/' => l / r,
                _ => panic!("不支持的运算符：{}", op),
            }
        }
    }
}

fn describe_option(x: Option<i32>) -> String {
    match x {
        Some(v) if v > 0 => format!("正数 {}", v),
        Some(0) => "零".to_string(),
        Some(v) => format!("负数 {}", v),
        None => "什么也没有".to_string(),
    }
}

fn main() {
    let shapes = vec![
        Shape::Circle(2.0),
        Shape::Rectangle(3.0, 4.0),
        Shape::Triangle { base: 6.0, height: 2.0 },
    ];
    for s in &shapes {
        println!("{:?} 的面积 = {:.2}", s, s.area());
    }
    assert!((shapes[1].area() - 12.0).abs() < 1e-9);
    assert!((shapes[2].area() - 6.0).abs() < 1e-9);

    // Option 处理可能缺失的值
    let values = vec![Some(5), Some(0), Some(-3), None];
    for v in values {
        println!("{:?} -> {}", v, describe_option(v));
    }

    // if let：只关心一个分支时更简洁
    let config = Some("debug");
    if let Some(mode) = config {
        println!("运行模式：{}", mode);
    }

    // while let：持续取出值
    let mut stack = vec![1, 2, 3];
    while let Some(top) = stack.pop() {
        print!("{} ", top);
    }
    println!();

    // let ... else：不匹配就提前返回/发散（Rust 1.65+）
    fn unwrap_or_default(maybe: Option<i32>) -> i32 {
        let Some(v) = maybe else {
            return 0;
        };
        v * 2
    }
    assert_eq!(unwrap_or_default(Some(21)), 42);
    assert_eq!(unwrap_or_default(None), 0);
    println!("let..else 测试通过");

    // 模式匹配还可以用于元组、范围、| 多分支
    for n in 0..=10 {
        let label = match n {
            0 => "零",
            1..=5 => "小",
            6 | 7 => "中",
            _ => "大",
        };
        print!("{}:{label} ", n);
    }
    println!();

    // 解构元组和结构体
    let (a, b) = (1, 'x');
    println!("元组解构：{} {}", a, b);

    // Option 常用方法
    let x: Option<i32> = Some(10);
    println!("unwrap_or(0) = {}", x.unwrap_or(0));
    println!("map: {:?}", x.map(|v| v * 2));
    println!("is_some = {}", x.is_some());
    let none: Option<i32> = None;
    println!("none.unwrap_or_else = {}", none.unwrap_or_else(|| -1));

    // 表达式求值器：2 + 3 * 4
    let expr = Expr::Binary(
        '+',
        Box::new(Expr::Num(2.0)),
        Box::new(Expr::Binary(
            '*',
            Box::new(Expr::Num(3.0)),
            Box::new(Expr::Num(4.0)),
        )),
    );
    println!("(2 + 3 * 4) = {}", eval(&expr));
    assert_eq!(eval(&expr), 14.0);

    // token 列举：再用 match 把 token 翻译成可读描述
    let tokens = [
        Token::Number(1),
        Token::Plus,
        Token::Number(2),
        Token::Star,
        Token::Number(3),
        Token::Minus,
        Token::Slash,
    ];
    println!("token 数量 = {}", tokens.len());
    let desc: Vec<String> = tokens
        .iter()
        .map(|t| match t {
            Token::Number(n) => format!("数字({n})"),
            Token::Plus => "+".to_string(),
            Token::Minus => "-".to_string(),
            Token::Star => "*".to_string(),
            Token::Slash => "/".to_string(),
        })
        .collect();
    println!("token 列表：{}", desc.join(" "));
    assert_eq!(desc.len(), 7);

    println!("第 05 章全部断言通过。");
}
