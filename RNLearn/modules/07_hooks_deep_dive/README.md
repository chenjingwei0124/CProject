# 07 Hooks 进阶

> 阶段：进阶篇 ｜ 示例代码：[src/lessons/07_hooks_deep_dive.tsx](../../src/lessons/07_hooks_deep_dive.tsx)

## 本章目标

- 复杂的多个状态用 `useReducer` 统一管理
- 会用 `useMemo`、`useCallback` 避免不必要的计算和重渲染
- 用 `useRef` 存“不会触发渲染”的值
- 写出自己的自定义 Hook

## useReducer

当一个页面有多个互相关联的状态时，`useReducer` 比一堆 `useState` 清楚得多：

```tsx
type State = { count: number; step: number; history: number[] };
type Action =
  | { type: 'increment' }
  | { type: 'decrement' }
  | { type: 'setStep'; value: number }
  | { type: 'reset' };

function reducer(state: State, action: Action): State {
  switch (action.type) {
    case 'increment':
      return { ...state, count: state.count + state.step, history: [...state.history, state.count + state.step] };
    case 'decrement':
      return { ...state, count: state.count - state.step };
    case 'setStep':
      return { ...state, step: action.value };
    case 'reset':
      return { count: 0, step: 1, history: [] };
  }
}

const [state, dispatch] = useReducer(reducer, { count: 0, step: 1, history: [] });
// 使用：dispatch({ type: 'increment' })
```

规则：reducer 必须是纯函数（不修改 state，只返回新 state）；所有状态变化都通过 dispatch 描述“发生了什么”。

## useMemo 与 useCallback

```tsx
// 只在 items 变化时重新计算
const total = useMemo(() => items.reduce((sum, item) => sum + item.price, 0), [items]);

// 保持函数引用稳定，避免子组件无谓重渲染
const handleAdd = useCallback(() => setItems((prev) => [...prev, { id: Date.now(), price: 10 }]), []);
```

- `useMemo` 缓存**计算结果**，`useCallback` 缓存**函数**
- 只在确实有性能问题时才用，不要什么都套一层
- 依赖数组写全：漏了会读到旧值，多了会频繁重算

## useRef

```tsx
const renderCount = useRef(0);
renderCount.current += 1; // 修改 .current 不会触发组件渲染

const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
useEffect(() => () => { if (timerRef.current) clearTimeout(timerRef.current); }, []);
```

- 存定时器、上一次的值、记录渲染次数
- 也可以在组件里引用真实 DOM / 原生视图节点（输入框聚焦等）

## 自定义 Hook

把重复的逻辑抽成以 `use` 开头的函数：

```tsx
function useCounter(initial = 0) {
  const [count, setCount] = useState(initial);
  const inc = useCallback(() => setCount((c) => c + 1), []);
  const reset = useCallback(() => setCount(initial), [initial]);
  return { count, inc, reset };
}
```

- 名字必须以 `use` 开头
- 内部可以调用其他 Hook
- 返回值尽量用小对象，方便解构和扩展

## 练习

1. 用 `useReducer` 实现一个支持“加 / 减 / 撤销上一步”的计数器。
2. 写一个 `useToggle(initial)` 自定义 Hook，返回 `[value, toggle, set]`。
3. 给列表增加“按名称排序”按钮，用 `useMemo` 计算排序结果。
