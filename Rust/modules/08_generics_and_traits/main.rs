//! # 08 泛型与 trait
//!
//! 本章目标：
//! 1. 泛型函数与泛型结构体
//! 2. 定义 trait、实现 trait、trait 约束
//! 3. trait 作为参数与返回值（`impl Trait`、`dyn Trait`）
//! 4. 常用标准库 trait：`Display`、`Debug`、`PartialOrd`、`From`/`Into`
//! 5. trait 的默认方法与运算符重载

use std::fmt;

// ---------- 泛型函数 ----------
fn largest<T: PartialOrd + Copy>(list: &[T]) -> T {
    let mut largest = list[0];
    for &item in list.iter() {
        if item > largest {
            largest = item;
        }
    }
    largest
}

// ---------- 泛型结构体 ----------
#[derive(Debug)]
struct Pair<T> {
    first: T,
    second: T,
}

impl<T: PartialOrd + Copy> Pair<T> {
    fn bigger(&self) -> T {
        if self.first >= self.second { self.first } else { self.second }
    }
}

// ---------- trait 定义与实现 ----------
trait Shape {
    // 必须实现的方法
    fn name(&self) -> &str;
    fn area(&self) -> f64;

    // 默认方法：实现者可以不覆盖
    fn describe(&self) -> String {
        format!("{} 的面积是 {:.2}", self.name(), self.area())
    }
}

struct Circle { radius: f64 }
struct Square { side: f64 }

impl Shape for Circle {
    fn name(&self) -> &str { "圆形" }
    fn area(&self) -> f64 { std::f64::consts::PI * self.radius * self.radius }
    // 覆盖默认方法
    fn describe(&self) -> String {
        format!("圆形（半径 {}）面积 {:.2}", self.radius, self.area())
    }
}

impl Shape for Square {
    fn name(&self) -> &str { "正方形" }
    fn area(&self) -> f64 { self.side * self.side }
}

// trait 作为参数：impl Trait 写法
fn print_shape(shape: &impl Shape) {
    println!("{}", shape.describe());
}

// 等价写法：trait 约束
fn total_area<T: Shape>(shapes: &[T]) -> f64 {
    shapes.iter().map(|s| s.area()).sum()
}

// trait 对象：允许存放不同类型
fn print_all(shapes: &[Box<dyn Shape>]) {
    for s in shapes {
        println!("  {}", s.describe());
    }
}

// ---------- 为自定义类型实现标准库 trait ----------
#[derive(Debug, Clone, Copy, PartialEq, PartialOrd)]
struct Meter(f64);

impl fmt::Display for Meter {
    fn fmt(&self, f: &mut fmt::Formatter<'_>) -> fmt::Result {
        write!(f, "{} 米", self.0)
    }
}

// 实现 From，自动获得 Into
impl From<f64> for Meter {
    fn from(value: f64) -> Self {
        Meter(value)
    }
}

// 运算符重载：Add trait
impl std::ops::Add for Meter {
    type Output = Meter;
    fn add(self, rhs: Meter) -> Meter {
        Meter(self.0 + rhs.0)
    }
}

// 为泛型类型实现自己的 trait
trait Summary {
    fn summarize(&self) -> String;
}

impl<T: fmt::Display> Summary for Pair<T> {
    fn summarize(&self) -> String {
        format!("Pair({}, {})", self.first, self.second)
    }
}

fn main() {
    // 泛型函数
    println!("largest of [1, 5, 3] = {}", largest(&[1, 5, 3]));
    println!("largest of ['a', 'z', 'm'] = {}", largest(&['a', 'z', 'm']));
    assert_eq!(largest(&[1, 5, 3]), 5);
    assert_eq!(largest(&[1.5, 2.7, 0.3]), 2.7);

    // 泛型结构体
    let p = Pair { first: 10, second: 20 };
    println!("{:?} 中较大的是 {}，较小的是 {}", p, p.bigger(), if p.first < p.second { p.first } else { p.second });
    assert_eq!(p.bigger(), 20);

    // trait 方法
    let c = Circle { radius: 1.0 };
    let s = Square { side: 2.0 };
    println!("{}", c.describe());
    println!("{}", s.describe()); // 使用默认方法
    print_shape(&c);
    print_shape(&s);

    // 泛型 + trait 约束：同一类型元素
    let squares = vec![Square { side: 1.0 }, Square { side: 2.0 }];
    println!("总面积 = {:.2}", total_area(&squares));
    assert!((total_area(&squares) - 5.0).abs() < 1e-9);

    // trait 对象：混合不同类型
    let mixed: Vec<Box<dyn Shape>> = vec![
        Box::new(Circle { radius: 1.0 }),
        Box::new(Square { side: 3.0 }),
    ];
    println!("混合形状：");
    print_all(&mixed);

    // 标准库 trait
    let m = Meter(2.5);
    println!("Display: {}", m);
    println!("Debug: {:?}", m);
    let m2: Meter = 3.5.into(); // 借助 From 自动得到 Into
    let m3 = m + m2;
    println!("相加：{}", m3);
    assert_eq!(m3, Meter(6.0));
    assert!(Meter(1.0) < Meter(2.0));

    // 泛型类型上的自定义 trait
    let text_pair = Pair { first: "hello", second: "world" };
    println!("{}", text_pair.summarize());
    println!("{}", p.summarize());

    println!("第 08 章全部断言通过。");
}
