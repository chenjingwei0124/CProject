//! # 04 结构体与方法
//!
//! 本章目标：
//! 1. 三种结构体：具名字段、元组结构体、单元结构体
//! 2. `impl` 块：方法与关联函数
//! 3. 字段初始化简写与结构体更新语法
//! 4. 派生 `Debug` / `Clone` / `PartialEq`

#[derive(Debug, Clone, PartialEq)]
struct Rectangle {
    width: u32,
    height: u32,
}

impl Rectangle {
    // 关联函数：没有 self，用 Type::new(...) 调用
    fn new(width: u32, height: u32) -> Self {
        // 字段初始化简写：变量名和字段名相同可省略 `: xxx`
        Self { width, height }
    }

    // 正方形构造器
    fn square(size: u32) -> Self {
        Self::new(size, size)
    }

    // 方法：第一个参数是 &self（共享借用）
    fn area(&self) -> u32 {
        self.width * self.height
    }

    // 方法：&mut self 可以修改自身
    fn scale(&mut self, factor: u32) {
        self.width *= factor;
        self.height *= factor;
    }

    // 方法：self 会消耗自身
    fn into_square(self) -> Self {
        let size = self.width.max(self.height);
        Self::square(size)
    }

    fn can_hold(&self, other: &Rectangle) -> bool {
        self.width >= other.width && self.height >= other.height
    }
}

// 元组结构体：字段没有名字，适合封装一个简单的值
#[derive(Debug)]
struct Point(i32, i32);

impl Point {
    fn distance_squared(&self) -> i32 {
        self.0 * self.0 + self.1 * self.1
    }
}

// 单元结构体：没有任何字段，常用于实现 trait 占位
#[derive(Debug)]
struct Marker;

fn main() {
    // 直接构造
    let rect = Rectangle {
        width: 30,
        height: 50,
    };
    println!("rect = {:?}", rect);
    println!("面积 = {}", rect.area());
    assert_eq!(rect.area(), 1500);

    // 关联函数构造
    let sq = Rectangle::square(20);
    println!("正方形：{:?} 面积 {}", sq, sq.area());
    assert_eq!(sq.area(), 400);

    // 比较
    println!("rect 能放下 sq 吗？{}", rect.can_hold(&sq));
    println!("sq 能放下 rect 吗？{}", sq.can_hold(&rect));
    assert!(rect.can_hold(&sq));
    assert!(!sq.can_hold(&rect));

    // 修改：需要 mut
    let mut box1 = Rectangle::new(2, 3);
    box1.scale(4);
    println!("放大 4 倍后：{:?}", box1);
    assert_eq!(box1.area(), 96);

    // 结构体更新语法：基于旧值创建新值
    let box2 = Rectangle {
        width: 10,
        ..box1.clone()
    };
    println!("box2 = {:?}", box2);

    // 消耗自身的方法
    let box3 = box2.into_square();
    println!("变成正方形：{:?}", box3);
    assert_eq!(box3.width, box3.height);

    // 元组结构体
    let p = Point(3, 4);
    println!("{:?} 到原点距离平方 = {}", p, p.distance_squared());
    assert_eq!(p.distance_squared(), 25);

    // 单元结构体
    let _m = Marker;
    println!("单元结构体 = {:?}", _m);

    // Debug 打印更友好的多行形式
    println!("美化输出：{:#?}", rect);

    println!("第 04 章全部断言通过。");
}
