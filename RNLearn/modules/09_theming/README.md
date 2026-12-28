# 09 主题与深色模式

> 阶段：进阶篇 ｜ 示例代码：[src/lessons/09_theming.tsx](../../src/lessons/09_theming.tsx)

## 本章目标

- 用 Context 在组件树中共享主题数据
- 用 `useColorScheme` 跟随系统的深浅色
- 用“设计令牌”统一管理颜色、间距、字号
- 理解深色模式里的对比度问题

## 设计令牌

不要在各个页面里写死颜色。本项目的 `src/theme/palette.ts` 定义了：

```ts
export const palettes = {
  light: { background: '#f6f7f9', surface: '#ffffff', text: '#11181c', primary: '#2563eb', ... },
  dark:  { background: '#0f1115', surface: '#171a21', text: '#e6e8eb', primary: '#60a5fa', ... },
};

export const spacing = { xs: 4, sm: 8, md: 16, lg: 24, xl: 32 };
export const radius = { sm: 8, md: 12, lg: 20 };
export const fontSize = { sm: 13, md: 15, lg: 18, xl: 24 };
```

好处：改一个值，全站生效；并且语义化的名字（`background`、`surface`、`text`）让“这是背景还是卡片”一目了然。

## 用 Context 提供主题

`src/theme/index.tsx`：

```tsx
const ThemeContext = createContext<ThemeValue | null>(null);

export function ThemeProvider({ children }) {
  const scheme = useColorScheme();            // 'light' | 'dark' | null
  const mode = scheme === 'dark' ? 'dark' : 'light';
  const value = useMemo(() => ({ mode, colors: palettes[mode] }), [mode]);
  return <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>;
}

export function useTheme() {
  const value = useContext(ThemeContext);
  if (!value) throw new Error('useTheme 必须在 ThemeProvider 内使用');
  return value;
}
```

提示：

- Context 的默认值用 `null`，并在 `useTheme` 里抛错，这样用错地方时能立刻发现，而不是静默变白
- Provider 的 value 用 `useMemo` 包起来，避免每次渲染都让消费组件重新渲染
- 主题在 `src/app/_layout.tsx` 里包住整个应用

## 在组件里使用

```tsx
function MyCard() {
  const { colors, mode } = useTheme();
  return <View style={{ backgroundColor: colors.surface }} />;
}
```

注意：**能写到 StyleSheet 的静态样式不用每次重建**，颜色才在渲染时根据主题取。示例里用 `[styles.card, { backgroundColor: colors.surface }]` 这种写法。

## 深色模式的注意点

- 图片、图标在两种模式下都要看得清；必要时换一套图或加边框
- 阴影在深色下几乎看不见，改用细边框区分层级
- 状态栏文字颜色要跟着变：`<StatusBar style={mode === 'dark' ? 'light' : 'dark'} />`
- 不要只用颜色传达信息，配文字或图标

## 练习

1. 给主题增加一个 `accent` 颜色，并在示例页里使用它。
2. 加一个“仅浅色 / 仅深色 / 跟随系统”的三段切换，思考需要改哪里。
3. 把某个页面里写死的 `#fff` 找出来替换成主题颜色。
