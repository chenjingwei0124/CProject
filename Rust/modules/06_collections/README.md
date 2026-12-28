# 06 常用集合

## 本章目标

- `Vec<T>`：动态数组的增删改查与遍历
- `String` 的拼接、遍历字符、常见判断
- `HashMap<K, V>`：插入、查找、entry API、遍历
- `HashSet<T>` 与 `BTreeMap<K, V>` 简单了解

## 要点

### `Vec<T>`

```rust
let mut v: Vec<i32> = Vec::new();
v.push(1);                 // 追加
v[0] = 10;                 // 修改（下标越界会 panic）
v.get(10);                 // 安全访问，返回 Option<&T>
v.len(); v.is_empty();     // 长度 / 是否为空
v.pop();                   // 弹出末尾，返回 Option<T>
v.remove(0);               // 删除指定下标
v.sort();                  // 排序（元素需实现 Ord）
let s: i32 = v.iter().sum(); // 迭代器求和
```

### `String`

- `String` 是 UTF-8 编码的可增长字符串，底层是 `Vec<u8>`。
- 按字节切片 `&s[a..b]` 时，范围必须落在字符边界上，否则 panic。
- 遍历字符用 `s.chars()`，遍历字节用 `s.bytes()`，`s.len()` 返回的是**字节数**。
- `+` 会获取左操作数的所有权；`format!` 不获取任何参数的所有权，推荐使用。

### `HashMap<K, V>`

```rust
let mut map = HashMap::new();
map.insert("a".to_string(), 1);
map.entry("a".to_string()).or_insert(0); // 键存在则不覆盖
*map.entry("b".to_string()).or_insert(0) += 1; // 统计计数常用写法
map.get("a");          // Option<&V>
map.remove("a");
for (k, v) in &map { } // 遍历顺序不确定
```

- `HashMap` 的遍历顺序是随机的（未定义顺序）；需要有序时用 `BTreeMap`。

## 运行

```sh
cargo run --bin m06_collections
```

## 练习题

1. 给定一组整数，用 `Vec` 求最大值、最小值和平均值（用 `iter().max()` 等或手动遍历均可）。
2. 写一个函数 `dedup_sort(v: &mut Vec<i32>)`：排序并去除重复元素。
3. 输入一段英文文本，用 `HashMap` 统计每个字母（不区分大小写）出现次数，按次数降序输出。
4. 用 `HashMap<String, Vec<i32>>` 存储每个学生的多门成绩，计算每个学生的平均分并按平均分排序输出。
