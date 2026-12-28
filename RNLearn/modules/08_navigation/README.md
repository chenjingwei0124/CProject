# 08 页面导航与路由

> 阶段：进阶篇 ｜ 示例代码：[src/lessons/08_navigation.tsx](../../src/lessons/08_navigation.tsx)

## 本章目标

- 理解 Expo Router 的“文件即路由”
- 用 `Link` 和 `router.push` 跳转页面
- 会用动态路由和路由参数
- 知道如何返回上一页、替换页面

## 文件即路由

本项目 `src/app` 下的结构：

```
src/app/
├── _layout.tsx          # 全局：主题 + Stack 导航器
├── index.tsx            # 路由 "/"
└── lesson/
    └── [slug].tsx       # 动态路由 "/lesson/:slug"
```

`[slug]` 这种带方括号的文件名就是**动态路由**，方括号里的名字会成为参数名。

## 跳转的两种方式

**声明式**，适合“链接”：

```tsx
import { Link } from 'expo-router';

<Link href="/lesson/00_hello_world">进入第一课</Link>
<Link href={{ pathname: '/lesson/[slug]', params: { slug: '00_hello_world' } }}>
  <Text>带参数跳转</Text>
</Link>
```

**命令式**，适合事件回调里跳：

```tsx
import { router } from 'expo-router';

<AppButton label="查看" onPress={() => router.push('/lesson/00_hello_world')} />
```

## 接收路由参数

```tsx
import { useLocalSearchParams } from 'expo-router';

const { slug } = useLocalSearchParams<{ slug: string }>();
```

本项目的 `src/app/lesson/[slug].tsx` 就是：拿到 `slug` → 在 `lessonRegistry` 中找到对应组件 → 渲染。找不到时显示“未找到该课程”的空状态。

## 栈导航的常用操作

```tsx
router.push('/lesson/02_state_and_events');  // 入栈，可返回
router.replace('/lesson/02_state_and_events'); // 替换当前页，返回时跳过它
router.back();                              // 返回上一页
router.prefetch('/lesson/02_state_and_events'); // 提前预加载
```

## 全局导航器

`src/app/_layout.tsx` 定义了 Stack：

```tsx
<Stack
  screenOptions={{
    headerStyle: { backgroundColor: colors.surface },
    headerTintColor: colors.text,
    contentStyle: { backgroundColor: colors.background },
  }}
>
  <Stack.Screen name="index" options={{ title: 'RNLearn' }} />
  <Stack.Screen name="lesson/[slug]" options={{ title: '课程详情' }} />
</Stack>
```

## 常见坑

- 跳转地址写成了相对文件路径（`/src/app/...`），应该是路由路径（`/lesson/...`）
- 路由参数在跳转时没传，接收页取到 `undefined`，要处理兜底
- 页面在 `src/app` 下但没注册 Stack 也能访问，会使用默认标题

## 练习

1. 给首页每课加一个“新窗口打开”的按钮（提示：`router.push` 之外研究一下 `router.replace` 的区别）。
2. 新增一个 `src/app/about.tsx` 页面，显示学习路线，并在首页添加入口。
3. 在课程详情页显示当前是第几课（提示：对照 `lessons` 数组的下标）。
