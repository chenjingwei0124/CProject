# 07 错误处理

## 本章目标

- 可恢复错误用 `Result<T, E>`，不可恢复错误用 `panic!`
- 用 `?` 向上传播错误
- 自定义错误类型：`Display` + `std::error::Error`
- `Option` 与 `Result` 互相转换
- 知道什么时候不该用 `unwrap()`

## 要点

### `Result<T, E>`

```rust
enum Result<T, E> {
    Ok(T),
    Err(E),
}
```

- `Ok` 表示成功，里面是成功值；`Err` 表示失败，里面是错误原因。
- 处理方式：`match`、`if let Ok(...)`、组合子（`map`、`map_err`、`and_then`、`unwrap_or`）。
- 只有确认不会失败时才用 `unwrap()` / `expect("原因")`；否则用 `match` 或 `?`。

### `?` 运算符

```rust
fn parse_and_sum(text: &str) -> Result<i64, Box<dyn std::error::Error>> {
    let mut total = 0;
    for part in text.split(',') {
        let n: i64 = part.trim().parse()?;  // Err 时直接返回，Ok 时取值
        total += n;
    }
    Ok(total)
}
```

- `?` 遇到 `Err(e)` 会立即 `return Err(From::from(e))`，所以要求错误类型实现了 `From` 转换。
- 如果函数里可能有多种错误类型，可以返回 `Result<_, Box<dyn std::error::Error>>`，让错误自动装箱。

### 自定义错误

```rust
#[derive(Debug)]
enum CalcError { DivideByZero, Overflow }

impl fmt::Display for CalcError { ... }
impl std::error::Error for CalcError {}
```

- 实现 `Display` 才能友好打印；实现 `Error` 才能和其他错误一起用于 `?` / `Box<dyn Error>`。

### panic 的使用场景

- 程序逻辑不该到达的状态（如数组越界、违反不变式）；
- 示例/测试中的断言；
- 不用于可预期的错误（用户输入错误、文件不存在、网络失败等）。

## 运行

```sh
cargo run --bin m07_error_handling
```

## 练习题

1. 给 `CalcError` 增加一个 `NegativeSqrt` 变体，写一个 `checked_sqrt(x: f64) -> Result<f64, CalcError>`。
2. 写一个函数 `parse_student(text: &str) -> Result<(String, u32), String>`，解析 `"小明,18"` 这样的字符串，对缺字段、年龄非法等情况返回可读错误信息。
3. 把 `divide_all` 改成：遇到错误的元素时跳过它而不是整体失败（提示：用 `filter_map` 或 `match`）。
4. 写一个自定义错误枚举 `FileError { NotFound, PermissionDenied }`，为它实现 `Display` 与 `Error`，并用 `?` 在函数中传播。
