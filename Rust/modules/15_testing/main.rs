//! # 15 测试
//!
//! 本章目标：
//! 1. `#[test]` 单元测试与 `assert!` / `assert_eq!` / `assert_ne!`
//! 2. 测试模块的常见组织方式：`#[cfg(test)] mod tests`
//! 3. 测试 panic 行为：`#[should_panic]`
//! 4. 用 `Result` 返回值的测试
//! 5. `cargo test` 运行方式；集成测试在 tests/ 目录
//!
//! 运行：`cargo test --bin m15_testing` 或 `cargo test`

/// 被测试的函数：判断一个数是否为质数
pub fn is_prime(n: u64) -> bool {
    if n < 2 {
        return false;
    }
    if n == 2 {
        return true;
    }
    if n % 2 == 0 {
        return false;
    }
    let mut i = 3;
    while i * i <= n {
        if n % i == 0 {
            return false;
        }
        i += 2;
    }
    true
}

/// 被测试的函数：求平均值，空切片返回 None
pub fn average(values: &[f64]) -> Option<f64> {
    if values.is_empty() {
        return None;
    }
    Some(values.iter().sum::<f64>() / values.len() as f64)
}

/// 可能 panic 的函数（演示 should_panic 测试）
pub fn must_positive(n: i32) -> i32 {
    if n <= 0 {
        panic!("要求正数，收到 {}", n);
    }
    n * 2
}

/// 文档注释里的代码块也可以作为测试运行（`cargo test` 对 lib 生效）
/// 示例：计算平方
/// ```
/// fn square(x: i32) -> i32 { x * x }
/// assert_eq!(square(3), 9);
/// ```
pub fn _doc_only() {}

fn main() {
    println!("15 章主要是测试，直接运行 main 只会做一点演示。");
    println!("请运行：cargo test --bin m15_testing");
    println!("is_prime(97) = {}", is_prime(97));
    println!("average([1.0, 2.0, 3.0]) = {:?}", average(&[1.0, 2.0, 3.0]));
    println!("must_positive(5) = {}", must_positive(5));
}

// 测试模块：只有 cargo test 时才编译
#[cfg(test)]
mod tests {
    // use super::* 把父模块的所有内容引入测试模块
    use super::*;

    #[test]
    fn test_is_prime_small() {
        assert!(!is_prime(0));
        assert!(!is_prime(1));
        assert!(is_prime(2));
        assert!(is_prime(3));
        assert!(!is_prime(4));
        assert!(is_prime(5));
    }

    #[test]
    fn test_is_prime_larger() {
        assert!(is_prime(97));
        assert!(!is_prime(100));
        assert!(!is_prime(561)); // 卡迈克尔数，验证不是伪素数
        assert!(is_prime(7919));
    }

    #[test]
    fn test_average() {
        assert_eq!(average(&[2.0, 4.0]), Some(3.0));
        assert_eq!(average(&[]), None);
        let avg = average(&[1.0, 2.0, 3.0, 4.0]).unwrap();
        assert!((avg - 2.5).abs() < 1e-9);
    }

    #[test]
    fn test_assert_ne() {
        // 演示 assert_ne!
        assert_ne!(is_prime(4), true);
    }

    #[test]
    #[should_panic(expected = "要求正数")]
    fn test_must_positive_panics() {
        // 传负数会触发 panic，且 panic 信息里包含“要求正数”
        must_positive(-1);
    }

    #[test]
    fn test_returning_result() -> Result<(), String> {
        // 返回 Result 的测试：Err 时失败，并能打印错误信息
        if is_prime(13) {
            Ok(())
        } else {
            Err("13 应该是质数".to_string())
        }
    }

    #[test]
    #[ignore = "演示被忽略的测试，运行 cargo test -- --ignored 可执行"]
    fn test_ignored_example() {
        assert_eq!(2 + 2, 4);
    }
}
