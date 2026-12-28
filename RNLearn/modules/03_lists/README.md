# 03 列表与数据：FlatList

> 阶段：基础篇 ｜ 示例代码：[src/lessons/03_lists.tsx](../../src/lessons/03_lists.tsx)

## 本章目标

- 用 `FlatList` 渲染列表数据
- 正确使用 `keyExtractor`
- 处理空列表、分隔线和下拉刷新

## 为什么不用 map

```tsx
// 数据很少时可以
{items.map((item) => <Text key={item.id}>{item.title}</Text>)}
```

数据多了以后，`map` 会一次性把全部元素创建出来。`FlatList` 是**虚拟列表**，只渲染屏幕上可见的部分，性能好得多。

## FlatList 基本用法

```tsx
<FlatList
  data={items}
  keyExtractor={(item) => item.id}
  renderItem={({ item }) => <Text>{item.title}</Text>}
  ItemSeparatorComponent={() => <View style={styles.separator} />}
  ListEmptyComponent={<Text>暂无数据</Text>}
  refreshing={refreshing}
  onRefresh={handleRefresh}
/>
```

| 属性 | 说明 |
| --- | --- |
| `data` | 数组数据 |
| `renderItem` | 每项怎么渲染，参数是 `{ item, index }` |
| `keyExtractor` | 返回唯一字符串作为 key |
| `ListEmptyComponent` | `data` 为空时显示 |
| `ItemSeparatorComponent` | 每项之间的分隔线 |
| `refreshing` + `onRefresh` | 下拉刷新 |

## 常见坑

- **没给高度**：`FlatList` 放在没有高度的容器里可能显示为 0。父容器设 `flex: 1`，或者示例里那样给它固定高度。
- **不要嵌套在同方向的 ScrollView 里**：会出现滚动冲突。本课示例是用固定高度的小列表嵌在页面里的。
- **key 用下标**：顺序变化时会出错，一定要用唯一 id。

## 列表项组件化

当一行内容比较复杂时，把它拆成独立组件（第 06 课会展开）：

```tsx
function ItemRow({ title }: { title: string }) {
  return (
    <View style={styles.row}>
      <Text>{title}</Text>
    </View>
  );
}
```

## 练习

1. 把示例数据里的 `items` 增加 20 条，观察滚动是否流畅。
2. 给列表加一个“删除某项”的按钮，注意不可变更新。
3. 实现下拉刷新：刷新后把列表顺序倒过来。
4. 当列表为空时显示一个带图标的提示。
