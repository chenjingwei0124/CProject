# 02 交互、状态与事件

> 阶段：基础篇 ｜ 示例代码：[src/lessons/02_state_and_events.tsx](../../src/lessons/02_state_and_events.tsx)

## 本章目标

- 用 `Pressable` 给组件加点击能力
- 用 `useState` 保存会变化的数据
- 理解“不可变更新”和条件渲染

## useState：让数据变化反映到界面

```tsx
const [count, setCount] = useState(0);
```

- `count` 是当前值，`setCount` 是修改函数
- 调用 `setCount` 后组件会重新渲染
- 基于旧值计算时用函数式更新：`setCount((value) => value + 1)`，避免连续更新时读到旧值

**不可变更新**是核心规则：数组和对象不能直接改，要创建新副本。

```tsx
// 错：界面不会更新
todos.push(newTodo);

// 对
setTodos([...todos, newTodo]);

// 改其中一项
setTodos(todos.map((t) => (t.id === id ? { ...t, done: !t.done } : t)));
```

## Pressable：处理点击

```tsx
<Pressable
  onPress={() => setCount((value) => value + 1)}
  style={({ pressed }) => [styles.button, pressed && styles.pressed]}
>
  <Text>点我</Text>
</Pressable>
```

- `onPress` 接收函数：`onPress={() => ...}`，不是直接调用
- `style` 支持函数，拿到 `pressed` 状态可以做按下反馈
- 还有 `onLongPress`、`onPressIn` / `onPressOut`

## 事件回调和参数

```tsx
function handleSelect(id: string) {
  setSelected(id);
}

<Pressable onPress={() => handleSelect('item-1')}>
  <Text>选中</Text>
</Pressable>
```

列表里循环渲染时，用内层箭头函数把当前项的参数传进去。

## 条件渲染

```tsx
{count > 0 ? <Text>当前：{count}</Text> : <Text>还没有点击</Text>}

{loading && <ActivityIndicator />}
```

注意别在 JSX 里直接写 `0 && <View />`（会渲染出 0），写成 `count > 0 && ...`。

## 常见坑

| 现象 | 原因 |
| --- | --- |
| 点了没反应 | 把 `onPress={handleClick()}` 带括号直接调用了 |
| 状态改了界面不动 | 直接改了原数组 / 原对象 |
| `Too many re-renders` | 渲染过程中调用了 `setState` |

## 练习

1. 增加一个“减一”按钮，数值不能小于 0。
2. 做一个开关：点击按钮在“已关闭 / 已开启”之间切换，并按状态显示不同颜色。
3. 做三个标签切换的 Tab，点击哪个就显示对应内容。
