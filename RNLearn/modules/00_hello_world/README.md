# 00 Hello World：第一个屏幕

> 阶段：基础篇 ｜ 示例代码：[src/lessons/00_hello_world.tsx](../../src/lessons/00_hello_world.tsx)

## 本章目标

- 看懂 Expo 工程里每个目录是干什么的
- 理解“文件即路由”：为什么 `src/app/index.tsx` 就是首页
- 写出第一个屏幕：`View` + `Text`
- 认识热更新（Fast Refresh）

## 工程里都有什么

| 路径 | 作用 |
| --- | --- |
| `src/app/` | 页面目录。每个文件就是一个路由，`_layout.tsx` 是全局外壳 |
| `src/lessons/` | 每课的示例页面组件 |
| `src/components/` | 通用组件（Screen、Card、AppButton、LessonLayout） |
| `src/course/` | 课程目录、待办逻辑、表单校验等纯函数 |
| `src/theme/` | 颜色、间距、字号等设计令牌 |
| `docs/` | 环境搭建、学习路线等文档 |
| `modules/` | 就是你现在读的讲义 |

`package.json` 里常用的脚本：

```sh
npm start          # 启动开发服务器
npm run web        # 在浏览器里预览
npm run typecheck  # TypeScript 类型检查
npm test           # 跑测试
```

## 第一个屏幕

React Native 没有 HTML 标签，最基本的两个组件是：

```tsx
import { View, Text, StyleSheet } from 'react-native';

export default function HomeScreen() {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>你好，React Native</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, alignItems: 'center', justifyContent: 'center' },
  title: { fontSize: 24, fontWeight: 'bold' },
});
```

要点：

- `View` 相当于盒子（像 Web 的 `div`，但不能直接放文字）
- 文字必须包在 `Text` 里
- 样式用 `StyleSheet.create`，属性是驼峰写法，单位是数字（无 px）
- 一个组件函数返回 JSX，这就是“屏幕”

## 路由是怎么工作的

Expo Router 用文件路径决定地址：

| 文件 | 地址 |
| --- | --- |
| `src/app/index.tsx` | `/` 首页 |
| `src/app/lesson/[slug].tsx` | `/lesson/某个课` 动态路由 |

首页读取课程目录渲染列表，点进去后 `[slug].tsx` 用 `useLocalSearchParams()` 拿到 `slug`，再到 `lessonRegistry` 里找到对应的组件渲染。

## 热更新

保存文件后，模拟器或手机上的界面会立刻更新，这叫 **Fast Refresh**。只有两种情况需要手动重新加载：改了 `app.json` 配置，或者新装了依赖。

## 练习

1. 修改 `src/lessons/00_hello_world.tsx` 里的一句话，保存后观察界面是否立即更新。
2. 给标题换个颜色（颜色从主题取，别直接写死）。
3. 在首页加一行说明文字，体会 `Text` 必须包在容器里的规则。
