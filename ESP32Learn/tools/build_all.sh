#!/bin/sh

set -eu

if ! command -v idf.py >/dev/null 2>&1; then
    echo "找不到 idf.py，请先激活 ESP-IDF 环境。" >&2
    exit 1
fi

course_dir=$(CDPATH= cd -- "$(dirname -- "$0")/.." && pwd)

for project in "$course_dir"/modules/*; do
    [ -d "$project" ] || continue
    echo "==> 构建 $(basename "$project")"
    (cd "$project" && idf.py build)
done

echo "全部模块构建完成。"
