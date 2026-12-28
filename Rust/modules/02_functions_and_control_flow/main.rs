//! # 02 函数与流程控制
//!
//! 本章目标：
//! 1. 函数签名、返回值、表达式与语句
//! 2. `if` / `else` / `else if`
//! 3. `loop` / `while` / `for`
//! 4. `break` 返回值、`continue`
//! 5. `match` 初步（下一章还有专门的枚举与模式匹配）

/// 求和函数：最后一个表达式就是返回值（不写 return 也可以）
fn add(a: i32, b: i32) -> i32 {
    a + b
}

/// 判断奇偶，返回布尔值
fn is_even(n: i32) -> bool {
    n % 2 == 0
}

/// 用循环求阶乘
fn factorial(n: u64) -> u64 {
    let mut result = 1;
    let mut i = 2;
    while i <= n {
        result *= i;
        i += 1;
    }
    result
}

/// 用 loop 找出第一个大于 limit 的平方数
fn first_square_above(limit: u32) -> u32 {
    let mut n = 1;
    loop {
        let square = n * n;
        if square > limit {
            // loop 的 break 可以带一个值，作为整个循环表达式的值
            break square;
        }
        n += 1;
    }
}

fn fizzbuzz(n: u32) -> String {
    match (n % 3, n % 5) {
        (0, 0) => "FizzBuzz".to_string(),
        (0, _) => "Fizz".to_string(),
        (_, 0) => "Buzz".to_string(),
        _ => n.to_string(),
    }
}

fn classify_score(score: u32) -> &'static str {
    if score >= 90 {
        "优秀"
    } else if score >= 75 {
        "良好"
    } else if score >= 60 {
        "及格"
    } else {
        "不及格"
    }
}

fn main() {
    // 表达式与语句：let x = 5 是语句；5 是表达式
    let sum = add(3, 4);
    println!("3 + 4 = {}", sum);
    assert_eq!(sum, 7);

    // if 也可以作为表达式给变量赋值（所有分支类型必须一致）
    let n = 7;
    let parity = if is_even(n) { "偶数" } else { "奇数" };
    println!("{} 是{}", n, parity);

    // 条件必须是 bool，不能像 C 一样写 if (n)
    for score in [95, 80, 65, 40] {
        println!("分数 {} -> {}", score, classify_score(score));
    }

    // while
    println!("5! = {}", factorial(5));
    assert_eq!(factorial(5), 120);

    // loop + break 带值
    println!("第一个大于 100 的平方数是 {}", first_square_above(100));
    assert_eq!(first_square_above(100), 121);

    // for + 范围
    let mut total = 0;
    for i in 1..=10 {
        total += i;
    }
    println!("1 到 10 的和 = {}", total);
    assert_eq!(total, 55);

    // 反向范围与步长需要用 rev / step_by
    println!("倒计时：");
    for i in (1..=3).rev() {
        println!("  {}", i);
    }

    // continue：跳过偶数
    print!("1..=10 中的奇数：");
    for i in 1..=10 {
        if i % 2 == 0 {
            continue;
        }
        print!("{} ", i);
    }
    println!();

    // 循环标签：跳出外层循环
    'outer: for i in 1..=3 {
        for j in 1..=3 {
            if i * j == 6 {
                println!("找到第一个 i*j=6：i={} j={}", i, j);
                break 'outer;
            }
        }
    }

    // 简单综合：FizzBuzz
    let output: Vec<String> = (1..=15).map(fizzbuzz).collect();
    println!("FizzBuzz 1..=15: {}", output.join(", "));
    assert_eq!(output[14], "FizzBuzz");

    println!("第 02 章全部断言通过。");
}
