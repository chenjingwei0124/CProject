//! greetings 模块：演示模块与可见性

/// 非正式问候，`pub` 表示对外可见
pub fn greet_informal(name: &str) -> String {
    format!("嗨，{}！", name)
}

/// 私有函数：只能在 greetings 模块内部调用
fn secret() -> &'static str {
    "这是 greetings 模块的私有函数"
}

// 嵌套模块：对应目录或内联子模块
pub mod formal {
    /// 正式问候
    pub fn greet_formal(name: &str) -> String {
        // 子模块可以访问父模块的私有项吗？不能直接访问；需要 super::secret
        // 私有项对子模块是可见的（子模块可以访问祖先模块的私有项）
        let _note = super::secret();
        format!("您好，{}。很高兴见到您。", name)
    }
}

#[cfg(test)]
mod tests {
    use super::*;

    #[test]
    fn test_greeting() {
        assert!(greet_informal("A").contains("嗨"));
        assert!(formal::greet_formal("B").contains("您好"));
    }
}
