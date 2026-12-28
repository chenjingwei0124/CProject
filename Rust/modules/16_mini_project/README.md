# 16 综合项目：命令行待办清单

## 项目目标

把前面学到的知识组合成一个完整可用的命令行小工具：

| 知识点 | 在项目中的使用 |
| --- | --- |
| 结构体与枚举 | `Todo`、`Command`、`AppError` |
| 集合 | `Vec<Todo>` |
| 错误处理 | `AppResult` + `?` + 自定义 `Display` |
| 借用与所有权 | 函数参数 `&mut Vec<Todo>`、`&PathBuf` |
| 模式匹配 | 命令解析与执行 |
| 迭代器 | `max`、`find`、`position`、`filter`、`map`、`join` |
| 文件读写 | 文本格式持久化 `id|done|title` |
| 测试 | 命令解析、业务操作、渲染 |

## 功能

```text
add <标题>     添加待办
list           查看列表（含完成进度）
done <编号>    标记完成
remove <编号>  删除待办
clear          清空全部
help           帮助
```

## 运行

```sh
# 不带参数：自动演示完整流程（使用临时文件，不污染项目）
cargo run --bin m16_mini_project

# 命令行操作
cargo run --bin m16_mini_project -- add "学习所有权"
cargo run --bin m16_mini_project -- list
cargo run --bin m16_mini_project -- done 1
cargo run --bin m16_mini_project -- remove 1

# 运行测试
cargo test --bin m16_mini_project
```

### 数据文件位置

- 默认：系统临时目录下的 `rustlearn_todo.txt`（macOS 通常是 `/var/folders/.../T/` 下，Linux 通常是 `/tmp/`）
- 可用环境变量指定：

```sh
RUSTLEARN_TODO_FILE=./my_todos.txt cargo run --bin m16_mini_project -- add "自定义路径"
```

## 代码结构（`main.rs`）

1. **数据模型**：`Todo`、`Command`、`AppError`
2. **命令解析**：`parse_command` 把字符串参数转为 `Command`
3. **存储层**：`load` / `save`，文本格式每行 `id|done|title`
4. **业务层**：`run` 执行命令并打印结果
5. **演示与入口**：`demo`（无参数时运行）与 `main` / `real_main`
6. **测试**：命令解析、增删改查、渲染格式

## 练习题（在理解代码后，尝试自己扩展）

1. **优先级**：给 `Todo` 增加 `priority: Priority`（`High`/`Medium`/`Low`），支持 `add -h 标题` 这样的参数，`list` 时按优先级排序。
2. **修改标题**：增加 `edit <编号> <新标题>` 命令。
3. **撤销完成**：增加 `undo <编号>` 把任务改回未完成。
4. **统计命令**：增加 `stats`，输出总数、已完成数、未完成数和完成率。
5. **更健壮的存储**：处理标题中包含 `|` 的情况（提示：转义或改用其他格式）。
6. **交互模式**：不带命令行参数时不跑演示，而是循环读取用户输入（`stdin().read_line`），直到输入 `quit`。
7. **写更多测试**：为 `parse_id`、`save/load` 往返、`next_id` 编写单元测试。
