# 02 从 C 语言到 Rust：对照笔记

如果你已经学过 C 语言（比如做过本仓库的 `CLearn` 教程），这一页帮你把已有知识迁移过来，同时标出容易踩坑的差异。

## 1. 直观对照表

| C 语言 | Rust | 说明 |
| --- | --- | --- |
| `int x = 1;` | `let x: i32 = 1;` | 默认不可变，改值要 `let mut x` |
| `printf("%d\n", x);` | `println!("{}", x);` | 编译期检查格式串 |
| `malloc` / `free` | `Box::new` / 离开作用域自动释放 | 无需手动释放，也没有悬垂指针 |
| 指针 `int *p` | 引用 `&i32`、可变引用 `&mut i32` | 编译器保证引用始终有效 |
| `struct Point { int x; }` | `struct Point { x: i32 }` | 方法写在 `impl` 块里 |
| 函数 `int add(int a, int b)` | `fn add(a: i32, b: i32) -> i32` | 签名必须写类型 |
| `const int N = 10;` | `const N: u32 = 10;` | 常量必须有类型 |
| `enum Color { RED, GREEN }` | `enum Shape { Circle(f64), Rect(f64, f64) }` | Rust 枚举可以带数据 |
| `switch` | `match` | 必须穷尽，且可解构 |
| `NULL` | `Option<T>::None` | 空值必须显式处理 |
| 错误码 `-1` / `errno` | `Result<T, E>` | 错误是类型系统的一部分 |
| `typedef struct` | 一般不需要 | Rust 类型名直接可用 |
| `#include` + 头文件 | `mod` + `use` | 模块与可见性系统 |
| `size_t` | `usize` | 常用于下标和长度 |
| 宏 `#define MAX(a,b)` | 宏与泛型函数 | Rust 泛型通常能替代宏 |

## 2. 五个关键差异

### （1）变量默认不可变

C 语言里什么都能改；Rust 默认只读，要改必须声明 `mut`。这不是限制，而是让编译器帮你发现“本来不打算改却改了”的 bug。

### （2）所有权与自动释放

C 语言需要自己 `malloc`/`free`；Rust 给每个值规定了唯一所有者：

- 值被赋给另一个变量会**转移所有权（move）**，原变量不能再使用；
- 不想转移就借用 `&x` 或克隆 `x.clone()`；
- 所有者离开作用域，值自动释放——不需要 `free`。

第一次遇到“use of moved value”错误时，可以对比 C 语言中 `free(p)` 之后再用 `p` 的未定义行为——Rust 在编译期就拦住了它。

### （3）没有隐式类型转换

C 语言 `int` 和 `double` 会自动转换；Rust 必须写 `as`，并且有符号/无符号之间的转换必须显式处理，避免意外的符号扩展。

### （4）错误必须显式处理

C 语言依赖返回值和 `errno`，忘了检查就会出问题；Rust 把错误放进返回值类型 `Result<T, E>` 里，`match` 或 `?` 强制你面对它。对于“空值”用 `Option<T>` 替代 `NULL`，编译器会提醒你处理 `None`。

### （5）资源释放不靠手工

C 语言没有 RAII（需要手动 `free` / `fclose`）；Rust 的 `Drop` trait 会在值离开作用域时自动执行清理：`File` 关闭文件、`MutexGuard` 释放锁、`Box` 释放内存。

## 3. 常见“C 语言思维”陷阱

| 你可能会写 | 为什么在 Rust 里不这样写 | 正确写法 |
| --- | --- | --- |
| `if (x)` | 条件必须是 `bool` | `if x != 0` |
| `int a, b = 0;` | 不支持一次声明多个不同类型的变量 | 每个变量单独 `let` |
| 用指针遍历数组 | 用切片 `&[T]` 或迭代器 | `for x in &arr` |
| `char s[] = "hi";` | 字符串是 UTF-8 的 `String`/`&str` | `let s = "hi";` |
| `x++`、`x--` | Rust 没有自增自减运算符 | `x += 1;` |
| 无初始化的变量 | 变量必须先初始化才能使用 | 先赋初值，或用 `Option` |
| 用 `NULL` 表达“没有值” | 没有空指针 | `Option<T>` |
| 传指针修改外部变量 | 用 `&mut` 引用 | `fn inc(x: &mut i32)` |
| `goto` | 没有 goto | 用循环标签或提取函数 |
| 数组越界碰运气 | 索引越界会 panic，`.get()` 返回 `Option` | 用 `get` 或遍历 |

## 4. 一个例子对比

C 语言：

```c
#include <stdio.h>
#include <stdlib.h>
int *make_squares(int n) {
    int *arr = malloc(sizeof(int) * n);
    if (!arr) return NULL;
    for (int i = 0; i < n; i++) arr[i] = i * i;
    return arr;
}
int main(void) {
    int *a = make_squares(5);
    printf("%d\n", a[4]);
    free(a);
    return 0;
}
```

Rust：

```rust
fn make_squares(n: usize) -> Vec<u32> {
    (0..n as u32).map(|i| i * i).collect()
}

fn main() {
    let a = make_squares(5);
    println!("{}", a[4]);
    // 不需要 free：a 离开 main 时自动释放
}
```

可以看到：Rust 版本不需要 `malloc`/`free`、不需要判空、不需要处理失败路径（内存不足时 Rust 会 abort 而非返回空指针）；索引越界会立即 panic 而不是越界访问。

## 5. 下一步

如果你愿意把 C 语言小练习用 Rust 重写一遍，进步会很快。例如：

- 把 `CLearn/modules/04_control_flow/control_flow.c` 改写成 Rust 版；
- 把单链表练习用 `Box` 或 `Option<Box<Node>>` 实现（第 11 章有帮助）。
