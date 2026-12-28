//! # 11 智能指针
//!
//! 本章目标：
//! 1. `Box<T>`：把数据放到堆上，常用于递归类型
//! 2. `Rc<T>`：单线程共享所有权的引用计数
//! 3. `RefCell<T>`：内部可变性，把借用检查推迟到运行期
//! 4. `Rc<RefCell<T>>`：共享且可变的常见组合
//! 5. `Deref` 与 `Drop` trait 的直观理解

use std::cell::RefCell;
use std::rc::Rc;

// 用 Box 定义递归类型：链表
#[derive(Debug)]
enum List {
    Cons(i32, Box<List>),
    Nil,
}

// 用 Rc 共享的树节点（多父节点场景）
#[derive(Debug)]
struct Node {
    value: i32,
    children: Vec<Rc<Node>>,
}

// 内部可变性：计数器
#[derive(Debug)]
struct Counter {
    value: RefCell<i32>,
}

impl Counter {
    fn new() -> Self {
        Counter { value: RefCell::new(0) }
    }
    fn increment(&self) {
        // borrow_mut 取得可变借用，运行期检查
        *self.value.borrow_mut() += 1;
    }
    fn get(&self) -> i32 {
        *self.value.borrow()
    }
}

// Deref：让自定义类型能像引用一样使用
struct MyBox<T>(T);

impl<T> std::ops::Deref for MyBox<T> {
    type Target = T;
    fn deref(&self) -> &T {
        &self.0
    }
}

// Drop：离开作用域时自动执行清理
struct Droppable {
    name: &'static str,
}

impl Drop for Droppable {
    fn drop(&mut self) {
        println!("  [Drop] 释放 {}", self.name);
    }
}

/// 递归计算链表的元素之和：演示如何用模式匹配遍历 Box 递归类型
fn list_sum(list: &List) -> i32 {
    match list {
        List::Cons(value, next) => value + list_sum(next),
        List::Nil => 0,
    }
}

/// 递归累加树的节点值：演示 Rc 共享节点的遍历
fn sum_node_values(node: &Node) -> i32 {
    node.value
        + node
            .children
            .iter()
            .map(|child| sum_node_values(child))
            .sum::<i32>()
}

fn main() {
    // ---------- Box ----------
    let b = Box::new(5);
    println!("Box 里的值 = {}", b);
    assert_eq!(*b, 5);

    // 递归类型：Box 提供已知大小
    let list = List::Cons(1, Box::new(List::Cons(2, Box::new(List::Cons(3, Box::new(List::Nil))))));
    println!("链表：{:?}", list);
    println!("链表元素之和 = {}", list_sum(&list));
    assert_eq!(list_sum(&list), 6);

    // ---------- Rc ----------
    let shared = Rc::new(String::from("共享数据"));
    println!("初始强引用数 = {}", Rc::strong_count(&shared)); // 1
    let cloned = Rc::clone(&shared); // 只增加计数，不复制数据
    println!("clone 后强引用数 = {}", Rc::strong_count(&shared)); // 2
    println!("shared = {}, cloned = {}", shared, cloned);
    {
        let _third = Rc::clone(&shared);
        println!("块内引用数 = {}", Rc::strong_count(&shared)); // 3
    }
    println!("块外引用数 = {}", Rc::strong_count(&shared)); // 2
    assert_eq!(Rc::strong_count(&shared), 2);

    // 多个子节点共享同一节点
    let leaf = Rc::new(Node { value: 10, children: vec![] });
    let root = Node {
        value: 1,
        children: vec![Rc::clone(&leaf), Rc::clone(&leaf)],
    };
    println!("树：{:?}", root);
    println!("树节点值之和 = {}", sum_node_values(&root)); // 1 + 10 + 10 = 21（leaf 被两个父引用共享）
    assert_eq!(sum_node_values(&root), 21);
    println!("leaf 被共享 {} 次", Rc::strong_count(&leaf));

    // ---------- RefCell：内部可变性 ----------
    let counter = Counter::new();
    // 注意 counter 不是 mut，但通过 RefCell 仍可修改内部值
    counter.increment();
    counter.increment();
    counter.increment();
    println!("计数器 = {}", counter.get());
    assert_eq!(counter.get(), 3);

    // Rc<RefCell<T>>：共享 + 可修改
    let shared_counter = Rc::new(RefCell::new(0));
    let c1 = Rc::clone(&shared_counter);
    let c2 = Rc::clone(&shared_counter);
    *c1.borrow_mut() += 10;
    *c2.borrow_mut() += 5;
    println!("共享计数器 = {}", shared_counter.borrow());
    assert_eq!(*shared_counter.borrow(), 15);

    // 运行期借用规则：同时两个可变借用会 panic（注释掉以免中断）
    // let mut x = shared_counter.borrow_mut();
    // let y = shared_counter.borrow_mut(); // 运行期 panic: already borrowed
    // 规范做法是用作用域限制借用区间：
    {
        let mut x = shared_counter.borrow_mut();
        *x += 1;
    } // x 在这里释放
    println!("再次借用成功：{}", shared_counter.borrow());
    assert_eq!(*shared_counter.borrow(), 16);

    // ---------- Deref ----------
    let mb = MyBox(String::from("通过 Deref 当字符串用"));
    println!("MyBox 长度 = {}", mb.len()); // 自动解引用调用 String::len
    println!("MyBox 内容 = {}", &*mb);
    assert_eq!(mb.len(), "通过 Deref 当字符串用".len());

    // ---------- Drop ----------
    println!("进入作用域前");
    let _d = Droppable { name: "资源 A" };
    println!("离开作用域前");
    // 离开块后自动打印 [Drop] 释放 资源 A

    println!("第 11 章全部断言通过。");
}
