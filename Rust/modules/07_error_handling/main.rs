//! # 07 错误处理
//!
//! 本章目标：
//! 1. 可恢复错误用 `Result<T, E>`，不可恢复用 `panic!`
//! 2. `?` 运算符向上传播错误
//! 3. 自定义错误类型并实现 `Display` / `Error`
//! 4. `Option` 与 `Result` 的转换
//! 5. 不要滥用 `unwrap`：什么时候可以接受

use std::fmt;
use std::num::ParseIntError;

// 自定义错误枚举
#[derive(Debug)]
enum CalcError {
    DivideByZero,
    Overflow,
}

impl fmt::Display for CalcError {
    fn fmt(&self, f: &mut fmt::Formatter<'_>) -> fmt::Result {
        match self {
            CalcError::DivideByZero => write!(f, "除数不能为 0"),
            CalcError::Overflow => write!(f, "计算结果溢出"),
        }
    }
}

impl std::error::Error for CalcError {}

fn checked_add(a: i32, b: i32) -> Result<i32, CalcError> {
    a.checked_add(b).ok_or(CalcError::Overflow)
}

fn divide(a: i32, b: i32) -> Result<i32, CalcError> {
    if b == 0 {
        return Err(CalcError::DivideByZero);
    }
    Ok(a / b)
}

fn divide_all(nums: &[i32], divisor: i32) -> Result<Vec<i32>, CalcError> {
    let mut out = Vec::new();
    for &n in nums {
        // ? 遇到 Err 立即返回；遇到 Ok 则取出里面的值
        out.push(divide(n, divisor)?);
    }
    Ok(out)
}

// 错误可以转换成 Box<dyn Error>，便于统一处理多种错误
fn parse_and_sum(text: &str) -> Result<i64, Box<dyn std::error::Error>> {
    let mut total = 0;
    for part in text.split(',') {
        let n: i64 = part.trim().parse()?; // ParseIntError 自动转成 Box<dyn Error>
        total += n;
    }
    Ok(total)
}

fn divide_question_mark_a(a: i32, b: i32) -> Result<i32, String> {
    // 这个函数展示：如果只关心 Err 的分支，可以这样写
    let r = divide(a, b).map_err(|e| e.to_string())?;
    Ok(r * 10)
}

fn main() {
    // 1. 直接匹配 Result
    match divide(10, 2) {
        Ok(v) => println!("10 / 2 = {}", v),
        Err(e) => println!("出错：{}", e),
    }
    match divide(10, 0) {
        Ok(v) => println!("10 / 0 = {}", v),
        Err(e) => println!("10 / 0 出错：{}", e),
    }

    // 2. 常用方法
    let ok: Result<i32, CalcError> = Ok(7);
    let err: Result<i32, CalcError> = Err(CalcError::Overflow);
    println!("ok.is_ok = {}, err.is_err = {}", ok.is_ok(), err.is_err());
    println!("unwrap_or(0) on err = {}", match &err {
        Ok(_) => 0,
        Err(_) => 0,
    });
    // unwrap_or / unwrap_or_else 提供默认值
    println!("ok.unwrap_or(0) = {}", ok.unwrap_or(0));
    println!("err.unwrap_or_else(|e| {}) = {}", "用闭包处理错误", 0);

    // 3. ? 传播
    println!("divide_all([10,20], 2) = {:?}", divide_all(&[10, 20], 2));
    println!("divide_all([10,20], 0) = {:?}", divide_all(&[10, 20], 0).map_err(|e| e.to_string()));

    // 4. ParseIntError 与 ?
    println!("解析求和 \"1, 2, 3\" = {:?}", parse_and_sum("1, 2, 3"));
    println!("解析求和 \"1, abc\" = {:?}", parse_and_sum("1, abc"));

    // 5. Option <-> Result
    let maybe: Option<i32> = Some(42);
    let as_result: Result<i32, &str> = maybe.ok_or("没有值");
    println!("ok_or = {:?}", as_result);
    let none: Option<i32> = None;
    let none_result: Result<i32, &str> = none.ok_or("没有值");
    println!("None ok_or = {:?}", none_result);

    // 6. 可恢复 vs 不可恢复
    // panic! 用于表示“程序处于不该出现的状态”，例如数组越界：
    // let v = vec![1, 2, 3];
    // let x = v[10]; // 运行期 panic: index out of bounds
    // 而“用户输入错误”这类可预期问题应当用 Result 返回。
    let parse_result: Result<i32, ParseIntError> = "123".parse();
    println!("parse 结果 = {:?}", parse_result);

    // 7. 不要对可能失败的值直接 unwrap
    // let bad: i32 = "abc".parse().unwrap(); // 会 panic
    // 推荐：
    let safe: Result<i32, _> = "abc".parse();
    println!("安全解析结果：{:?}", safe);

    // 8. 自定义错误与溢出处理
    println!("checked_add(1, 2) = {:?}", checked_add(1, 2));
    println!("checked_add(i32::MAX, 1) = {:?}", checked_add(i32::MAX, 1));
    assert_eq!(checked_add(1, 2).unwrap(), 3);
    assert!(matches!(checked_add(i32::MAX, 1), Err(CalcError::Overflow)));

    // 9. 断言
    assert_eq!(divide(10, 2).unwrap(), 5);
    assert!(divide(10, 0).is_err());
    assert_eq!(divide_all(&[10, 20], 2).unwrap(), vec![5, 10]);
    assert_eq!(parse_and_sum("1,2,3").unwrap(), 6);
    assert!(parse_and_sum("1,x,3").is_err());
    assert_eq!(divide_question_mark_a(10, 2).unwrap(), 50);

    println!("第 07 章全部断言通过。");
}
