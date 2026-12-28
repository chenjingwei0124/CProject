//! # 10 闭包与迭代器
//!
//! 本章目标：
//! 1. 闭包的三种捕获方式：`Fn`、`FnMut`、`FnOnce`
//! 2. `move` 闭包与 `move |x|`
//! 3. 迭代器的适配器：`map`、`filter`、`enumerate`、`zip`、`take`、`skip`、`chain`、`flat_map`
//! 4. 消费者：`collect`、`sum`、`fold`、`count`、`any`、`all`、`find`、`max`
//! 5. 自定义迭代器（实现 `Iterator` trait）

#[derive(Debug, Clone, Copy)]
struct Counter {
    count: u32,
    max: u32,
}

impl Counter {
    fn new(max: u32) -> Self {
        Counter { count: 0, max }
    }
}

impl Iterator for Counter {
    type Item = u32;

    fn next(&mut self) -> Option<Self::Item> {
        if self.count < self.max {
            self.count += 1;
            Some(self.count)
        } else {
            None
        }
    }
}

// 返回闭包的函数：必须用 impl Fn
fn make_multiplier(factor: i32) -> impl Fn(i32) -> i32 {
    move |x| x * factor
}

fn main() {
    // ---------- 闭包基础 ----------
    let add_one = |x: i32| x + 1;
    println!("add_one(5) = {}", add_one(5));
    assert_eq!(add_one(5), 6);

    // 闭包可以捕获环境变量（引用捕获）
    let threshold = 10;
    let is_big = |n: i32| n > threshold;
    println!("15 比 10 大吗？{}", is_big(15));

    // 可变捕获：FnMut
    let mut count = 0;
    let mut increment = || {
        count += 1;
    };
    increment();
    increment();
    println!("increment 两次后 count = {}", count);
    assert_eq!(count, 2);

    // move 闭包：取得被捕获变量的所有权
    let data = vec![1, 2, 3];
    let take_ownership = move || data.len();
    println!("move 闭包捕获的 data 长度 = {}", take_ownership());
    // println!("{:?}", data); // 错误：data 已被移入闭包

    // 工厂函数返回闭包
    let double = make_multiplier(2);
    let triple = make_multiplier(3);
    println!("double(4) = {}, triple(4) = {}", double(4), triple(4));
    assert_eq!(double(4), 8);
    assert_eq!(triple(4), 12);

    // 闭包作为参数（Fn / FnMut / FnOnce）
    fn apply<F: Fn(i32) -> i32>(f: F, x: i32) -> i32 {
        f(x)
    }
    println!("apply(add_one, 7) = {}", apply(add_one, 7));

    // ---------- 迭代器适配器 ----------
    let nums = vec![1, 2, 3, 4, 5, 6, 7, 8, 9, 10];

    // map：映射
    let doubled: Vec<i32> = nums.iter().map(|x| x * 2).collect();
    println!("每个乘以 2：{:?}", doubled);

    // filter：过滤
    let evens: Vec<i32> = nums.iter().copied().filter(|x| x % 2 == 0).collect();
    println!("偶数：{:?}", evens);
    assert_eq!(evens, vec![2, 4, 6, 8, 10]);

    // 链式组合：1..=10 中奇数的平方和
    let sum_of_odd_squares: i32 = (1..=10)
        .filter(|x| x % 2 == 1)
        .map(|x| x * x)
        .sum();
    println!("奇数的平方和 = {}", sum_of_odd_squares);
    assert_eq!(sum_of_odd_squares, 165);

    // enumerate：带下标
    for (i, v) in ["a", "b", "c"].iter().enumerate() {
        print!("{}:{} ", i, v);
    }
    println!();

    // zip：把两个迭代器配对
    let names = ["小明", "小红", "小刚"];
    let scores = [90, 85, 78];
    let pairs: Vec<(&str, i32)> = names.iter().copied().zip(scores).collect();
    println!("zip 结果：{:?}", pairs);

    // take / skip / chain
    let first_three: Vec<i32> = nums.iter().copied().take(3).collect();
    let skip_three: Vec<i32> = nums.iter().copied().skip(3).take(3).collect();
    let chained: Vec<i32> = first_three.iter().copied().chain(skip_three.iter().copied()).collect();
    println!("take 3: {:?}, skip 3 take 3: {:?}", first_three, skip_three);
    println!("chain: {:?}", chained);

    // flat_map：展平
    let words = ["hello rust", "learn rust"];
    let all_words: Vec<&str> = words.iter().flat_map(|s| s.split_whitespace()).collect();
    println!("flat_map: {:?}", all_words);

    // 消费者方法
    let total: i32 = nums.iter().sum();
    let product = (1..=5).product::<i32>();
    println!("sum = {}, product(1..=5) = {}", total, product);
    assert_eq!(total, 55);
    assert_eq!(product, 120);

    // fold：自定义累积
    let factorial = (1..=5).fold(1, |acc, x| acc * x);
    println!("fold 算 5! = {}", factorial);
    assert_eq!(factorial, 120);

    let count_big = nums.iter().filter(|&&x| x > 5).count();
    println!("大于 5 的个数 = {}", count_big);

    println!("存在偶数吗？{}", nums.iter().any(|x| x % 2 == 0));
    println!("全是正数吗？{}", nums.iter().all(|x| *x > 0));
    println!("第一个大于 7 的数：{:?}", nums.iter().find(|&&x| x > 7));
    println!("最大值：{:?}", nums.iter().max());
    assert_eq!(nums.iter().max(), Some(&10));

    // 惰性：迭代器适配器本身不执行，直到被消费
    let lazy = nums.iter().map(|x| {
        // 实际上这段会在 collect 时才执行
        x + 1
    });
    println!("适配器是惰性的，collect 后才计算：{:?}", lazy.collect::<Vec<_>>());

    // ---------- 自定义迭代器 ----------
    let sum: u32 = Counter::new(5).sum();
    println!("Counter(1..=5) 之和 = {}", sum);
    assert_eq!(sum, 15);

    let squares: Vec<u32> = Counter::new(5).filter(|n| n % 2 == 1).map(|n| n * n).collect();
    println!("Counter 中奇数的平方：{:?}", squares);
    assert_eq!(squares, vec![1, 9, 25]);

    println!("第 10 章全部断言通过。");
}
