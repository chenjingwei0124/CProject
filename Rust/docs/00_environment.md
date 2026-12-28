# 00 环境搭建

## 1. 安装 Rust 工具链

Rust 通过 `rustup` 管理工具链，包含：

- `rustc`：编译器
- `cargo`：包管理与构建工具
- `rustfmt`：代码格式化工具（默认组件）
- `clippy`：静态检查工具（可选但强烈推荐）

### macOS / Linux

```sh
curl --proto '=https' --tlsv1.2 -sSf https://sh.rustup.rs | sh
```

安装过程中会询问安装选项，直接按回车选择默认即可。想使用最小化安装（只装 `rustc` 和 `cargo`）可以：

```sh
curl --proto '=https' --tlsv1.2 -sSf https://sh.rustup.rs -o rustup-init.sh
sh rustup-init.sh -y --profile minimal --default-toolchain stable --no-modify-path
```

### Windows

到 [rustup.rs](https://rustup.rs) 下载安装包 `rustup-init.exe` 并运行；Windows 上还需要安装 Visual Studio 的“使用 C++ 的桌面开发”组件（MSVC 链接器）。

## 2. 让终端找到 cargo

默认安装脚本会尝试修改 shell 配置。如果安装后执行 `cargo --version` 提示“找不到命令”，手动加载环境：

```sh
source "$HOME/.cargo/env"
```

或把这一行加到 `~/.zshrc`（macOS 默认 zsh）或 `~/.bashrc` 中，之后新开终端自动生效。

验证安装：

```sh
rustc --version   # 例如 rustc 1.100.1 (20ddd0171 2026-11-25)
cargo --version   # 例如 cargo 1.100.1 (3acc79c0f 2026-11-05)
```

本教程代码在 **Rust 1.100.1（2021 edition）** 下验证通过，理论上 1.70 以上版本均可运行（`let ... else` 语法需要 1.65+）。

## 3. 安装推荐组件

```sh
rustup component add rustfmt clippy rust-src
```

- `cargo fmt`：自动格式化代码
- `cargo clippy`：比编译器更严格地指出可以写得更地道的代码
- `rust-src`：方便在编辑器里跳转查看标准库源码

## 4. 编辑器

推荐 **VS Code + rust-analyzer 插件**。

- 打开项目文件夹 `Rust/`（或任意一个 Cargo 项目根目录）后，rust-analyzer 会自动识别 `Cargo.toml`。
- 能获得：类型提示、鼠标悬停查看文档、跳转定义、保存时自动检查错误。
- 也可以使用 RustRover、Neovim + rust-analyzer 等。

## 5. 运行本教程

```sh
cd Rust

# 运行全部示例（编译 + 运行）
cargo build

# 运行指定模块
cargo run --bin m00_hello_world

# 运行测试
cargo test
```

第一次执行 `cargo build` 会稍微慢一些，因为要编译标准库所需的依赖；之后构建会走增量缓存，速度很快。

## 6. 编译模式：debug 与 release

- `cargo build` / `cargo run`：**debug 模式**，包含调试信息、不优化；整数溢出会 **panic**，编译快。
- `cargo build --release` / `cargo run --release`：**release 模式**，优化性能；整数溢出会 **回绕（wrapping）**，编译慢。

第 01 章关于溢出的例子就依赖这个差异，学习时建议主要使用 debug 模式。

## 7. 与目录约定有关的小提醒

- `target/` 目录是编译产物，体积较大，已被 `.gitignore` 忽略，可随时 `cargo clean` 删除。
- `Cargo.lock` 是依赖锁定文件，本教程无第三方依赖，不会生成额外的依赖内容。
- 示例程序用到的临时文件（第 14、16 章）都放在系统临时目录，不会污染项目目录。

## 8. 常见安装问题

| 现象 | 原因与处理 |
| --- | --- |
| `cargo: command not found` | 没有把 `~/.cargo/bin` 加入 PATH，执行 `source "$HOME/.cargo/env"` |
| 安装卡住/下载慢 | 检查网络；可配置国内镜像 `RUSTUP_DIST_SERVER`、`RUSTUP_UPDATE_ROOT`（见 rustup 文档） |
| Windows 链接时提示找不到 linker | 安装 Visual Studio 生成工具中的 MSVC 组件 |
| `error: linker 'cc' not found`（Linux） | 安装构建工具：Debian/Ubuntu 执行 `sudo apt install build-essential` |
