# 12 并发编程

## 本章目标

- 使用 `std::thread::spawn` 创建线程，用 `join` 等待并获取返回值
- `move` 闭包把数据带入线程
- `mpsc` 通道在线程间传递消息
- `Arc<Mutex<T>>` 共享可变状态
- 了解 `Send` 与 `Sync` 的作用

## 要点

### 线程

```rust
let handle = thread::spawn(|| {
    // 子线程执行的代码
    100  // 线程的返回值
});
let result = handle.join().expect("子线程 panic 了");
```

- `join()` 阻塞等待线程结束，返回 `Result<T, Box<dyn Any>>`；子线程 panic 时 `join` 返回 `Err`。

### `move` 闭包与所有权

- 线程可能在 `main` 结束后继续运行，所以闭包捕获的数据需要 `move` 进去以保证线程安全。
- 基本类型实现了 `Copy`，`move` 后原变量仍可用；`Vec`、`String` 等移动后原变量失效。

### 消息传递 `mpsc`

```rust
let (tx, rx) = mpsc::channel();
let tx2 = tx.clone();              // 可以有多个发送端
thread::spawn(move || tx.send("消息").unwrap());
thread::spawn(move || tx2.send("消息2").unwrap());
for msg in rx { ... }              // 所有发送端都 drop 后循环结束
```

- “多个生产者，单个消费者”。
- 多条消息的到达顺序不确定。

### 共享状态 `Arc<Mutex<T>>`

```rust
let counter = Arc::new(Mutex::new(0));
let c = Arc::clone(&counter);
let h = thread::spawn(move || {
    let mut num = c.lock().unwrap();  // 获取锁
    *num += 1;
});  // MutexGuard 离开作用域自动解锁
```

- `Mutex<T>` 保证同一时刻只有一个线程能访问内部的 T；锁会被自动释放（RAII）。
- `Arc<T>` 是跨线程的引用计数共享指针。`Rc<T>` 不是线程安全的，`Arc` 是原子引用计数。
- `lock()` 返回 `Result`：如果持锁线程 panic 会导致“中毒”（Poisoned）。

### `Send` 与 `Sync`

- `Send`：类型的所有权可以安全地跨线程转移。
- `Sync`：类型的共享引用可以安全地在多个线程中使用。
- 编译器会根据 `Send`/`Sync` 自动阻止不安全的并发代码；`Rc` 不满足 `Send`，所以不能跨线程使用。

## 运行

```sh
cargo run --bin m12_concurrency
```

## 练习题

1. 开 4 个线程分别计算 `1..=1000` 分成四段的和，用 `join` 汇总结果。
2. 使用通道实现“生产者—多个消费者”：两个生产者各发送 10 条消息，主线程统计总条数。
3. 用 `Arc<Mutex<Vec<String>>>` 实现 10 个线程各自往同一个 `Vec` 中压入自己的线程编号，验证最后长度是 10。
4. 把一个用 `Rc<RefCell<i32>>` 写的单线程程序改成用 `Arc<Mutex<i32>>` 的多线程版本。
