//! # 03 所有权、借用与切片
//!
//! 这是 Rust 最核心、也最与众不同的概念。本章目标：
//! 1. 所有权转移（move）
//! 2. `clone` 复制堆上数据
//! 3. 不可变借用 `&T` 与可变借用 `&mut T`
//! 4. 借用规则：同一时刻要么多个不可变借用，要么一个可变借用
//! 5. 字符串切片 `&str`、悬垂引用由编译器阻止

fn takes_ownership(s: String) -> String {
    // s 进入函数时所有权被移入，函数结束时 s 被释放
    println!("函数拿到：{}", s);
    s // 把所有权返回给调用者
}

fn borrows(s: &String) {
    // 只读借用，不会夺走所有权
    println!("借用查看：{}（长度 {}）", s, s.len());
}

fn mutates(s: &mut String) {
    // 可变借用，可以修改内容
    s.push_str("，Rust 很有趣");
}

fn calculate_length(s: &str) -> usize {
    // 使用 &str 参数比 &String 更通用：String、字面量都能传
    s.len()
}

fn first_word(s: &str) -> &str {
    let bytes = s.as_bytes();
    for (i, &b) in bytes.iter().enumerate() {
        if b == b' ' {
            return &s[..i];
        }
    }
    s
}

fn dangle_prevented_compile_error() -> &'static str {
    // 下面这段代码无法通过编译：
    // fn dangle() -> &String {
    //     let s = String::from("hi");
    //     &s   // 错误：s 在函数结束时被丢弃，返回的引用会悬垂
    // }
    // 返回静态生命周期的字符串字面量是允许的
    "编译器会阻止悬垂引用"
}

fn main() {
    // 1. 所有权转移
    let s1 = String::from("hello");
    let s2 = s1; // 所有权从 s1 转移到 s2
    // println!("{}", s1); // 编译错误：s1 的值已被移动
    println!("移动后 s2 = {}", s2);

    // 2. 深拷贝
    let s3 = s2.clone();
    println!("clone 后 s2 = {}, s3 = {}", s2, s3);
    assert_eq!(s2, s3);

    // 3. 移动进函数并交还
    let s4 = String::from("来自 main 的问候");
    let s5 = takes_ownership(s4);
    // println!("{}", s4); // 错误：s4 已移动
    println!("交还回来：{}", s5);

    // 4. 借用
    let mut s6 = String::from("Hello");
    borrows(&s6);
    mutates(&mut s6);
    println!("修改后：{}", s6);
    assert!(s6.contains("Rust"));

    // 5. &str 与 String
    let literal: &str = "我是字面量";
    let owned: String = String::from("我是堆上的 String");
    println!("长度：{} {}", calculate_length(literal), calculate_length(&owned));

    // 6. 切片：不复制数据，只引用其中一段
    let sentence = String::from("hello rust world");
    let word = first_word(&sentence);
    println!("第一个单词是：{}", word);
    assert_eq!(word, "hello");

    // 字符串按字节范围切片：&s[start..end]，左闭右开
    let slice = &sentence[6..10];
    println!("&sentence[6..10] = {}", slice);
    assert_eq!(slice, "rust");

    // 5. 借用检查：下面代码（已注释）通不过编译，读一读错误信息很有价值
    // let mut v = vec![1, 2, 3];
    // let r1 = &v;          // 不可变借用
    // let r2 = &mut v;      // 编译错误：已有不可变借用时不能再可变借用
    // println!("{} {}", r1, r2);

    // 同一时刻多个不可变借用是允许的
    let x = vec![1, 2, 3];
    let r1 = &x;
    let r2 = &x;
    println!("两个不可变借用：{} {}", r1[0], r2[2]);

    // NLL（非词法生命周期）：最后一次使用借用后，可变借用即可生效
    let mut y = vec![1, 2, 3];
    let r = &y;
    println!("借用读一次：{}", r[0]);
    y.push(4); // 此时 r 不再使用，所以 push 合法
    println!("push 后 y = {:?}", y);

    println!("{}", dangle_prevented_compile_error());
    println!("第 03 章全部断言通过。");
}
