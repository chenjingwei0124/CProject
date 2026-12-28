# 15 测试

## 本章目标

- 用 `#[test]` 编写单元测试，用 `assert!` / `assert_eq!` / `assert_ne!` 断言
- 组织测试模块：`#[cfg(test)] mod tests`
- 测试 panic：`#[should_panic(expected = "...")]`
- 返回 `Result` 的测试
- 忽略测试与指定运行

## 要点

### 基本写法

```rust
pub fn is_prime(n: u64) -> bool { ... }

#[cfg(test)]
mod tests {
    use super::*;

    #[test]
    fn test_is_prime() {
        assert!(is_prime(7));
        assert_eq!(is_prime(4), false);
        assert_ne!(is_prime(4), true);
    }
}
```

- `#[cfg(test)]`：只有 `cargo test` 时才编译测试模块。
- `use super::*;` 引入父模块的函数以便测试（包括私有函数，测试代码和被测试代码在同一个文件里时可以测私有函数）。
- `#[test]` 标记测试函数，函数不能有参数，返回值是 `()`（或 `Result<(), E>`）。

### 运行测试

```sh
cargo test                          # 运行所有测试
cargo test --bin m15_testing         # 只运行第 15 章的测试
cargo test --bin m15_testing test_is_prime   # 按名称过滤
cargo test -- --ignored             # 运行被 #[ignore] 标记的测试
cargo test -- --nocapture           # 显示测试中的打印输出
```

### 断言

| 宏 | 作用 |
| --- | --- |
| `assert!(cond)` | 条件为真 |
| `assert_eq!(a, b)` | 相等 |
| `assert_ne!(a, b)` | 不相等 |

`assert_eq!` 失败时会打印左右两边的值，比 `assert!(a == b)` 更有用。

### 测试 panic

```rust
#[test]
#[should_panic(expected = "要求正数")]
fn test_must_positive_panics() {
    must_positive(-1);
}
```

`expected` 是 panic 消息中应包含的子串。

### 返回 `Result` 的测试

```rust
#[test]
fn test_returning_result() -> Result<(), String> {
    if is_prime(13) { Ok(()) } else { Err("13 应该是质数".to_string()) }
}
```

### 测试的组织

- 单元测试：写在与被测试代码同一个文件的 `#[cfg(test)] mod tests` 里。
- 集成测试：放在项目根目录的 `tests/` 目录下，只能测试库（lib）的公有 API。本教程是二进制示例，暂时用单元测试即可。

## 运行

```sh
cargo test --bin m15_testing
cargo run --bin m15_testing
```

## 练习题

1. 为 `average` 增加一个测试：输入包含负数的情况。
2. 写一个函数 `factorial(n: u64) -> Result<u64, String>`，对溢出返回 `Err`，并写测试验证正常情况和溢出情况。
3. 为 `is_prime` 写一个测试，验证 `11` 到 `29` 之间的质数是 `[11, 13, 17, 19, 23, 29]`。
4. 给函数写一个 `#[should_panic(expected = "...")]` 测试，验证除数为 0 时 `divide(1, 0)` 的行为（可先写一个会 panic 的 `divide_unchecked`）。
