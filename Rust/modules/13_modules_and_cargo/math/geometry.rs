//! geometry 子模块：几何计算

use super::format_number;

pub fn circle_area(radius: f64) -> f64 {
    std::f64::consts::PI * radius * radius
}

#[derive(Debug)]
pub struct Rectangle {
    width: f64,
    height: f64,
}

impl Rectangle {
    pub fn new(width: f64, height: f64) -> Self {
        Rectangle { width, height }
    }

    pub fn area(&self) -> f64 {
        self.width * self.height
    }

    pub fn describe(&self) -> String {
        format!(
            "{} x {}",
            format_number(self.width),
            format_number(self.height)
        )
    }
}

#[cfg(test)]
mod tests {
    use super::*;

    #[test]
    fn test_rectangle_area() {
        let r = Rectangle::new(3.0, 4.0);
        assert_eq!(r.area(), 12.0);
    }
}
