//! math 模块：包含 arithmetic 与 geometry 两个子模块

pub mod arithmetic;
pub mod geometry;

/// 包内可见（pub(crate)）：本项目其他模块能用，外部项目不能用
pub(crate) fn format_number(x: f64) -> String {
    format!("{:.2}", x)
}
