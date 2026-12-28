//! # 06 常用集合
//!
//! 本章目标：
//! 1. `Vec<T>`：动态数组
//! 2. `String` 与 `&str` 的常用操作
//! 3. `HashMap<K, V>`：键值映射
//! 4. `HashSet<T>` 与 `BTreeMap<K, V>` 简单了解

use std::collections::{BTreeMap, HashMap, HashSet};

fn main() {
    // ---------- Vec ----------
    let mut v: Vec<i32> = Vec::new();
    v.push(10);
    v.push(20);
    v.push(30);
    println!("v = {:?} 长度 {} ", v, v.len());

    // vec! 宏
    let mut nums = vec![5, 3, 8, 1, 9];
    println!("nums = {:?}", nums);

    // 访问
    println!("nums[0] = {}", nums[0]);
    // 安全访问：get 返回 Option
    println!("get(10) = {:?}", nums.get(10));

    // 修改
    nums[1] = 30;
    println!("修改后 = {:?}", nums);

    // 遍历
    let mut sum = 0;
    for n in &nums {
        sum += n;
    }
    println!("总和 = {}", sum);
    assert_eq!(sum, 53); // 5 + 30 + 8 + 1 + 9

    // 排序
    nums.sort();
    println!("从小到大：{:?}", nums);
    assert_eq!(nums, vec![1, 5, 8, 9, 30]);

    // 删除
    let removed = nums.remove(0);
    println!("删除了 {}，剩下 {:?}", removed, nums);

    // ---------- String ----------
    let mut s = String::from("你好");
    s.push_str("，世界");
    s.push('!');
    println!("s = {} 字节 {} 字符数 {}", s, s.len(), s.chars().count());

    // 拼接：+ 会获取左操作数所有权
    let s1 = String::from("Rust");
    let s2 = String::from("语言");
    let s3 = s1 + " " + &s2; // s1 被移动，s2 仍可借用
    println!("拼接：{}", s3);
    // println!("{}", s1); // 错误：s1 已移动

    // format! 不会获取任何参数所有权
    let name = String::from("小明");
    let greeting = format!("{}，欢迎!{}", name, s2);
    println!("{} {}", greeting, name);

    // 遍历字符
    println!("逐字符：");
    for (i, ch) in "abc".chars().enumerate() {
        println!("  {} -> {}", i, ch);
    }

    // 字符串反转
    let reversed: String = "Rust".chars().rev().collect();
    println!("Rust 反转 = {}", reversed);
    assert_eq!(reversed, "tsuR");

    // 判断与查找
    println!("contains = {}", s3.contains("语言"));
    println!("starts_with = {}", s3.starts_with("Rust"));

    // ---------- HashMap ----------
    let mut scores: HashMap<String, u32> = HashMap::new();
    scores.insert(String::from("小明"), 90);
    scores.insert(String::from("小红"), 85);

    // entry API：键不存在时插入，存在时修改
    scores.entry(String::from("小明")).or_insert(0); // 已存在，不覆盖
    scores.entry(String::from("小刚")).or_insert(78); // 不存在，插入
    for (key, value) in &scores {
        println!("{} 的分数：{}", key, value);
    }
    println!("小红的分数：{:?}", scores.get("小红"));

    // 统计词频
    let text = "the quick brown fox jumps over the lazy dog the fox";
    let mut word_count: HashMap<&str, i32> = HashMap::new();
    for word in text.split_whitespace() {
        *word_count.entry(word).or_insert(0) += 1;
    }
    println!("the 出现次数 = {}", word_count["the"]);
    assert_eq!(word_count["the"], 3);
    assert_eq!(word_count["fox"], 2);

    // 按值排序后查看出现次数
    let mut pairs: Vec<_> = word_count.iter().collect();
    pairs.sort_by(|a, b| b.1.cmp(a.1).then(a.0.cmp(b.0)));
    println!("出现最多的前三：{:?}", &pairs[..3]);

    // 删除
    scores.remove("小刚");

    // ---------- HashSet ----------
    let mut set = HashSet::new();
    set.insert(1);
    set.insert(2);
    set.insert(2); // 重复插入无效
    println!("HashSet = {:?}", set);
    assert_eq!(set.len(), 2);
    assert!(set.contains(&1));

    // ---------- BTreeMap：按 key 排好序 ----------
    let mut bt = BTreeMap::new();
    bt.insert("banana", 3);
    bt.insert("apple", 5);
    bt.insert("cherry", 2);
    println!("BTreeMap 有序输出：{:?}", bt);

    println!("第 06 章全部断言通过。");
}
