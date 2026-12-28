# RustLearn 常用命令
# 用法：
#   make build                 编译全部示例
#   make run BIN=m03_ownership 运行指定示例
#   make test                  运行全部测试
#   make list                  列出所有示例名称
#   make clean                 清理编译产物

CARGO ?= cargo
BIN ?= m00_hello_world

.PHONY: build run list test check clean

build:
	$(CARGO) build

run:
	$(CARGO) run --bin $(BIN)

check:
	$(CARGO) check --all-targets

test:
	$(CARGO) test

# 从 Cargo.toml 中提取所有 bin 名称
list:
	@echo "可运行的示例："
	@grep -A1 '^\[\[bin\]\]' Cargo.toml | grep '^name' | sed 's/name = //; s/"//g; s/^/  /' || true

clean:
	$(CARGO) clean
