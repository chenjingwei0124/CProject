# 12 综合项目：待办清单

> 阶段：综合篇 ｜ 示例代码：[src/lessons/12_capstone_todo.tsx](../../src/lessons/12_capstone_todo.tsx)

## 本章目标

- 把前 11 课的知识组合成一个完整功能
- 学会“业务逻辑抽成纯函数、界面只管展示”的分层写法
- 实现持久化、筛选、动画三件事

## 先设计，再写代码

业务逻辑放在 `src/course/todoStore.ts`，都是**纯函数**：

| 函数 | 作用 |
| --- | --- |
| `addTodo(list, title)` | 新增一条，返回新数组 |
| `toggleTodo(list, id)` | 切换完成状态 |
| `removeTodo(list, id)` | 删除一条 |
| `clearCompleted(list)` | 清除已完成 |
| `filterTodos(list, filter)` | 按 `all` / `active` / `completed` 筛选 |
| `countActive(list)` | 统计未完成数量 |
| `serializeTodos` / `deserializeTodos` | 序列化与读取容错 |

界面组件只管：调函数 → `setState` → 渲染。这样逻辑可以单独测，测试文件在 `src/course/__tests__/todoStore.test.ts`，后续也容易复用。

## 数据结构

```ts
export type Todo = {
  id: string;
  title: string;
  done: boolean;
  createdAt: number;
};
```

id 用 `Date.now().toString(36)` 加随机数生成，避免同一毫秒创建两条时重复。

## 界面组合

- **输入行**：`TextInput` + “添加”按钮（输入为空不添加）
- **筛选栏**：全部 / 未完成 / 已完成 三个按钮
- **列表**：`FlatList` 渲染 `TodoRow`，每行有勾选和删除
- **底部**：统计剩余数量 + “清除已完成”
- **空状态**：列表为空时显示提示

```tsx
const [todos, setTodos] = useState<Todo[]>([]);
const [filter, setFilter] = useState<TodoFilter>('all');

const visible = filterTodos(todos, filter);
```

注意：`visible` 是从 `todos` 和 `filter` 算出来的，**不要另用一个 state 存它**，否则容易出现两处数据不一致。

## 持久化

存储键 `'rnlearn:12:todos'`。写法与第 11 课一样：挂载时读取、变化时保存、读取加 try/catch；并且首次读取完成前不保存。

## 动画

新增的待办项淡入出现：

```tsx
const opacity = useRef(new Animated.Value(0)).current;

useEffect(() => {
  Animated.timing(opacity, { toValue: 1, duration: 250, useNativeDriver: true }).start();
}, [opacity]);

return <Animated.View style={{ opacity }}>...</Animated.View>;
```

## 练习

1. 给待办加“编辑标题”功能：点击标题变成输入框，回车保存。
2. 加一个“重要”标记，并把它排在列表前面。
3. 用 `SectionList` 按日期分组显示。
4. 给删除加一个左滑手势（提示：`react-native-gesture-handler` 的 `Swipeable`）。
5. 为 `todoStore.ts` 补一个测试：清空已完成后再统计未完成数是否为 0。
