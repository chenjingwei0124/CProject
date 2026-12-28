# 01 核心组件与样式

> 阶段：基础篇 ｜ 示例代码：[src/lessons/01_core_components.tsx](../../src/lessons/01_core_components.tsx)

## 本章目标

- 熟悉 View / Text / Image / ScrollView 四个基础组件
- 掌握 RN 的 Flex 布局（默认方向和 Web 不同）
- 会用 StyleSheet 组织样式、处理平台差异

## 四个基础组件

| 组件 | 类比 Web | 用途 |
| --- | --- | --- |
| `View` | div | 布局容器 |
| `Text` | span / p | 显示文字，只有它才能放文字 |
| `Image` | img | 图片，必须显式给宽高 |
| `ScrollView` | 可滚动容器 | 内容超出一屏时可以滚动 |

```tsx
<ScrollView contentContainerStyle={{ padding: 16 }}>
  <Image source={{ uri: 'https://example.com/a.png' }} style={{ width: 120, height: 120 }} />
  <Text>一段文字</Text>
</ScrollView>
```

注意 `Image` 不能像 `<img>` 那样自动撑开，必须指定宽高，或者用 `flex`。加载本地图片用 `require('@/assets/...')`。

## Flex 布局：和 Web 最大的区别

RN 的容器默认是**纵向排列**的（Web 是横向）：

```tsx
const styles = StyleSheet.create({
  row: {
    flexDirection: 'row',    // 想横排就写这个
    alignItems: 'center',    // 交叉轴居中
    justifyContent: 'space-between', // 主轴两端对齐
    gap: 12,
  },
});
```

常见属性：`flex`（占满剩余空间）、`flexWrap`、`padding` / `margin`、`borderRadius`。

## 样式写法

```tsx
const styles = StyleSheet.create({
  card: {
    backgroundColor: colors.surface,
    padding: 16,
    borderRadius: 12,
    borderWidth: StyleSheet.hairlineWidth,
  },
});
```

- 写法是驼峰：`fontSize`、`backgroundColor`、`borderTopLeftRadius`
- 值用数字，不要带 `px`
- 多个样式合并用数组：`style={[styles.card, { padding: 24 }]}`，后面的覆盖前面的

## 平台差异

```tsx
import { Platform, StyleSheet } from 'react-native';

const styles = StyleSheet.create({
  box: {
    padding: Platform.select({ ios: 16, android: 20, default: 16 }),
  },
});
```

- `Platform.OS` 判断当前平台
- 阴影写法不同：iOS 用 `shadowColor / shadowOpacity`，Android 用 `elevation`
- 本项目里的阴影和颜色都统一放在 `src/theme`，不要在页面里硬编码

## 尺寸单位

RN 里数字就是**密度无关像素（dp）**，不是物理像素，所以在高分屏上大小观感一致。屏幕宽度用 `useWindowDimensions()` 获取（第 11 课详解）。

## 练习

1. 做一个横向排列的三张卡片，间距 12，每张占等宽。
2. 用 `Image` 显示一张网络图片，给它一个圆形样式（`borderRadius` 设为宽的一半）。
3. 把一段文字的字体大小、颜色改成从主题读取而不是写死的数字。
