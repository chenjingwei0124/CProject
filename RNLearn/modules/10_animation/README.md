# 10 动画基础

> 阶段：进阶篇 ｜ 示例代码：[src/lessons/10_animation.tsx](../../src/lessons/10_animation.tsx)

## 本章目标

- 用 `Animated.Value` 表示一个可动画的数值
- 用 `Animated.timing` / `Animated.loop` 驱动动画
- 用 `interpolate` 把数值映射成颜色、透明度、位移
- 了解 `useNativeDriver` 的意义

## 最核心的三个概念

```tsx
const opacity = useRef(new Animated.Value(0)).current;

Animated.timing(opacity, {
  toValue: 1,
  duration: 400,
  useNativeDriver: true,
}).start();
```

1. **Animated.Value**：初始值 0，之后由动画驱动变化
2. **Animated.timing**：让值从当前值平滑过渡到目标值
3. **useNativeDriver: true**：把动画交给原生层执行，更流畅；只能用于 `opacity`、`transform` 等非布局属性

## 循环动画

```tsx
useEffect(() => {
  const loop = Animated.loop(
    Animated.sequence([
      Animated.timing(scale, { toValue: 1.2, duration: 600, useNativeDriver: true }),
      Animated.timing(scale, { toValue: 1, duration: 600, useNativeDriver: true }),
    ])
  );
  loop.start();
  return () => loop.stop();   // 卸载时停止，避免内存泄漏
}, [scale]);
```

## interpolate：数值映射

```tsx
const rotate = progress.interpolate({
  inputRange: [0, 1],
  outputRange: ['0deg', '360deg'],
});
```

`inputRange` 和 `outputRange` 长度必须一致；还可以用 `extrapolate: 'clamp'` 防止数值超出范围。

## 组合动画

| 方法 | 作用 |
| --- | --- |
| `Animated.sequence([...])` | 依次执行 |
| `Animated.parallel([...])` | 同时执行 |
| `Animated.stagger(100, [...])` | 错开 100ms 依次执行 |
| `Animated.loop(anim)` | 循环播放 |

## 常见用法：淡入

```tsx
const opacity = useRef(new Animated.Value(0)).current;

useEffect(() => {
  Animated.timing(opacity, { toValue: 1, duration: 300, useNativeDriver: true }).start();
}, [opacity]);

return <Animated.View style={{ opacity }}>...</Animated.View>;
```

注意要用 `Animated.View` 而不是普通的 `View`。

## 手感建议

- 动画时长 200～400ms 最自然，太慢显得卡
- 有交互反馈时，先动后改数据，或者同时进行
- 如果要做手势驱动的复杂动画，下一步去学 `react-native-reanimated`（本项目已安装）

## 练习

1. 做一个点击后放大再缩小的按钮。
2. 做一个进度条：宽度从 0% 动画到 100%。
3. 列表项进入时依次淡入（提示：`Animated.stagger`）。
