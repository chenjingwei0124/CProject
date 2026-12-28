# 10 闭包与迭代器

## 本章目标

- 闭包的三种捕获方式与 `Fn` / `FnMut` / `FnOnce`
- `move` 闭包、返回闭包（`impl Fn`）
- 迭代器适配器：`map`、`filter`、`enumerate`、`zip`、`take`、`skip`、`chain`、`flat_map`
- 消费者：`collect`、`sum`、`product`、`fold`、`count`、`any`、`all`、`find`、`max`
- 实现 `Iterator` trait 自定义迭代器

## 要点

### 闭包

```rust
let add_one = |x: i32| x + 1;          // 不捕获环境
let threshold = 10;
let is_big = |n: i32| n > threshold;    // 不可变借用捕获
let mut count = 0;
let mut inc = || count += 1;            // 可变借用捕获（FnMut）
let take = move || data.len();           // move：取得所有权
```

| trait | 能做什么 | 对应捕获 |
| --- | --- | --- |
| `Fn` | 可多次调用，只读环境 | 不可变借用 |
| `FnMut` | 可多次调用，能修改环境 | 可变借用 |
| `FnOnce` | 只能调用一次（会消耗捕获的值） | 取得所有权 |

函数参数写 `F: Fn(i32) -> i32` 最常用；需要修改环境时写 `FnMut`；只用一次可写 `FnOnce`。

### 迭代器是惰性的

适配器（`map`、`filter` 等）只返回新的迭代器，**不执行任何计算**；只有调用 `collect`、`sum`、`for` 循环等消费者时才真正遍历。

```rust
let evens: Vec<i32> = (1..=10).filter(|x| x % 2 == 0).map(|x| x * x).collect();
```

### 常用适配器速查

| 方法 | 作用 |
| --- | --- |
| `map(f)` | 每个元素变换 |
| `filter(pred)` | 保留满足条件的元素 |
| `filter_map(f)` | 变换 + 过滤（`f` 返回 `Option`） |
| `enumerate()` | 附带下标 `(i, item)` |
| `zip(other)` | 两个迭代器配对 |
| `take(n)` / `skip(n)` | 取前 n 个 / 跳过前 n 个 |
| `chain(other)` | 连接两个迭代器 |
| `flat_map(f)` | 变换并展平嵌套结构 |
| `rev()` | 反转（需要双端迭代器） |

### 自定义迭代器

```rust
impl Iterator for Counter {
    type Item = u32;
    fn next(&mut self) -> Option<u32> {
        // 返回 Some(下一个值)，没有更多时返回 None
    }
}
```

实现 `Iterator` 后，所有标准库适配器方法都能使用（`map`、`filter`、`collect`...）。

## 运行

```sh
cargo run --bin m10_closures_and_iterators
```

## 练习题

1. 用迭代器链计算 `1..=100` 中既能被 3 整除又能被 5 整除的数的和。
2. 写一个函数 `word_lengths(text: &str) -> Vec<(String, usize)>`，返回每个单词及其长度，按长度降序排序。
3. 实现 `Fibonacci` 迭代器，生成前 10 个斐波那契数并收集到 `Vec<u64>`。
4. 用 `fold` 实现一个 `count_positive` 函数，统计切片中正数的个数。
5. 写一个返回闭包的函数 `make_adder(n: i32) -> impl Fn(i32) -> i32`，返回 `move |x| x + n`。
