//! # 12 并发编程
//!
//! 本章目标：
//! 1. `thread::spawn` 创建线程与 `join`
//! 2. `move` 闭包把数据带进线程
//! 3. `mpsc` 通道：线程间传递消息
//! 4. `Arc<Mutex<T>>`：多线程共享可变状态
//! 5. `Send` / `Sync` 简介

use std::sync::{mpsc, Arc, Mutex};
use std::thread;
use std::time::Duration;

fn main() {
    // ---------- 1. 创建线程并等待 ----------
    let handle = thread::spawn(|| {
        for i in 1..=3 {
            println!("子线程：{}", i);
            thread::sleep(Duration::from_millis(10));
        }
        100 // 线程的返回值
    });

    // 主线程同时干活
    for i in 1..=2 {
        println!("主线程：{}", i);
    }

    // join 等待子线程结束，并取回返回值
    let result = handle.join().expect("子线程 panic 了");
    println!("子线程返回：{}", result);
    assert_eq!(result, 100);

    // ---------- 2. move 闭包 ----------
    let data = vec![1, 2, 3, 4, 5];
    let data_len = data.len();
    let h = thread::spawn(move || {
        // data 的所有权被移入线程
        data.iter().sum::<i32>()
    });
    let sum = h.join().unwrap();
    println!("子线程求和 = {}", sum);
    assert_eq!(sum, 15);
    assert_eq!(data_len, 5);

    // ---------- 3. 通道：消息传递 ----------
    let (tx, rx) = mpsc::channel();
    let tx2 = tx.clone(); // 可以有多个发送端

    let t1 = thread::spawn(move || {
        for i in 0..3 {
            tx.send(format!("线程1消息{}", i)).unwrap();
        }
    });
    let t2 = thread::spawn(move || {
        for i in 0..3 {
            tx2.send(format!("线程2消息{}", i)).unwrap();
        }
    });

    // 原始 tx 已被移入线程，这里不需要再 drop；
    // 但注意 tx 被移动到 t1 的闭包里，所以所有发送端都结束时迭代器才会结束。
    t1.join().unwrap();
    t2.join().unwrap();

    // 收集所有消息（顺序不确定，所以只检查数量与内容）
    let mut messages: Vec<String> = Vec::new();
    for msg in rx {
        messages.push(msg);
    }
    println!("共收到 {} 条消息", messages.len());
    assert_eq!(messages.len(), 6);
    assert!(messages.iter().any(|m| m == "线程1消息0"));
    assert!(messages.iter().any(|m| m == "线程2消息2"));

    // ---------- 4. Arc<Mutex<T>>：共享可变状态 ----------
    let counter = Arc::new(Mutex::new(0));
    let mut handles = Vec::new();
    let thread_count = 10;
    let increments_per_thread = 100;

    for _ in 0..thread_count {
        let counter = Arc::clone(&counter);
        handles.push(thread::spawn(move || {
            for _ in 0..increments_per_thread {
                // lock 返回 MutexGuard，离开作用域自动解锁
                let mut num = counter.lock().unwrap();
                *num += 1;
            } // 这里释放锁
        }));
    }

    for h in handles {
        h.join().unwrap();
    }
    let final_count = *counter.lock().unwrap();
    println!("{} 个线程各加 {} 次，最终结果 = {}", thread_count, increments_per_thread, final_count);
    assert_eq!(final_count, thread_count * increments_per_thread);

    // 解释：send / sync
    // - String 等类型实现了 Send，可以跨线程转移所有权；
    // - Rc 没有实现 Send，不能跨线程传递（这就是要用 Arc 的原因）；
    // - i32 等实现了 Sync，可以在多个线程间共享不可变引用。
    println!("第 12 章全部断言通过。");
}
