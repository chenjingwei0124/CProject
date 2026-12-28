//! # 09 生命周期
//!
//! 本章目标：
//! 1. 生命周期标注的作用：告诉编译器多个引用之间的存活关系
//! 2. 函数、结构体中的生命周期参数
//! 3. 生命周期省略规则
//! 4. `'static`
//! 5. 先理解：大多数时候编译器能自动推断，只有在有歧义时才需要手写

use std::fmt::Display;

/// 返回两个字符串切片中较长的一个。
/// `'a` 表示“返回值和两个入参活的一样久”。
fn longest<'a>(x: &'a str, y: &'a str) -> &'a str {
    if x.len() >= y.len() { x } else { y }
}

/// 结构体持有引用时必须标注生命周期
#[derive(Debug)]
struct ImportantExcerpt<'a> {
    part: &'a str,
}

impl<'a> ImportantExcerpt<'a> {
    fn level(&self) -> i32 { 3 }

    // 省略规则：&self 的生命周期自动赋给返回值
    fn announce_and_return_part(&self, announcement: &str) -> &str {
        println!("注意：{}", announcement);
        self.part
    }
}

/// 多个引用 + 泛型 + 生命周期一起使用
fn longest_with_an_announcement<'a, T>(x: &'a str, y: &'a str, ann: T) -> &'a str
where
    T: Display,
{
    println!("公告：{}", ann);
    longest(x, y)
}

/// 'static：存活于整个程序期间的引用（例如字符串字面量）
fn static_str() -> &'static str {
    "我活在整个程序期间"
}

/// 生命周期省略示例：输入只有一个引用时，输出默认和它同生命周期
fn first_word(s: &str) -> &str {
    s.split_whitespace().next().unwrap_or("")
}

/// 显式写出生命周期，与上面的省略写法是等价的
fn first_word_explicit<'a>(s: &'a str) -> &'a str {
    s.split_whitespace().next().unwrap_or("")
}

fn main() {
    // longest
    let s1 = String::from("hello world");
    let s2 = "hi";
    let longer = longest(&s1, s2);
    println!("较长的是：{}", longer);
    assert_eq!(longer, "hello world");

    // 生命周期不是“活多久”的注解，而是约束关系
    let a = "a very long string";
    let result;
    {
        let b = String::from("inner");
        // result 的生命周期受 b 约束；b 离开作用域后不能再使用 result
        result = longest(a, &b);
        println!("在块内使用 result = {}", result);
    }
    // println!("块外再用 result = {}", result); // 编译错误：b 已失效
    println!("块外只用 a（不受 b 约束）：{}", a);

    // 结构体持有引用
    let novel = String::from("Call me Ishmael. Some years ago...");
    let first_sentence = novel.split('.').next().unwrap();
    let excerpt = ImportantExcerpt { part: first_sentence };
    println!("摘录：{:?}，level = {}", excerpt, excerpt.level());
    println!("{}", excerpt.announce_and_return_part("这是一条公告"));

    // 泛型 + 生命周期
    let a = "short";
    let b = String::from("a much longer string");
    let r = longest_with_an_announcement(a, &b, 2024);
    println!("结果 = {}", r);
    assert_eq!(r, &b);

    // 'static
    let st = static_str();
    println!("{}", st);

    // 省略写法测试
    let sentence = "rust ownership is important";
    println!("{} / {}", first_word(sentence), first_word_explicit(sentence));
    assert_eq!(first_word(sentence), "rust");

    println!("第 09 章全部断言通过。");
}
