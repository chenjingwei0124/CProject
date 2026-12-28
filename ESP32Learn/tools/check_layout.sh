#!/bin/sh

set -eu

course_dir=$(CDPATH= cd -- "$(dirname -- "$0")/.." && pwd)
module_dir="$course_dir/modules/${MODULE:-00_hello_world}"

if [ ! -d "$module_dir" ]; then
    echo "错误：模块不存在：$module_dir" >&2
    echo "可用模块：" >&2
    find "$course_dir/modules" -mindepth 1 -maxdepth 1 -type d -print | sort >&2
    exit 1
fi

for required_file in CMakeLists.txt main/CMakeLists.txt; do
    if [ ! -f "$module_dir/$required_file" ]; then
        echo "错误：缺少 $module_dir/$required_file" >&2
        exit 1
    fi
done

if [ ! -f "$module_dir/main/main.c" ]; then
    echo "错误：缺少 $module_dir/main/main.c" >&2
    exit 1
fi

echo "模块结构检查通过：$module_dir"
