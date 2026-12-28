# 02 React Native 与 Web 的区别

如果你写过网页（HTML + CSS + JS），学 React Native 最快的方式是对照它和 Web 的异同。这一页就是一张“翻译表”。

## 组件对照

| Web | React Native | 说明 |
| --- | --- | --- |
| `<div>` | `<View>` | 容器，默认 `flexDirection: column` |
| `<span>` / `<p>` | `<Text>` | RN 里**所有文字必须放在 Text 里**，不能直接写在 View 里 |
| `<img>` | `<Image>` | 必须显式指定宽高，或用 flex 撑开 |
| `<input>` | `<TextInput>` | 受控组件，用 `value` + `onChangeText` |
| `<button>` | `<Pressable>` | RN 没有 button，Pressable 是推荐的点击组件 |
| `<ul>` + `<li>` | `<FlatList>` | 长列表用 FlatList，不要 map 后全量渲染 |
| `<a href>` | `<Link href>` | 来自 expo-router |
| `<form>` | 无 | 直接收集 state，自己校验和提交 |
| `overflow: auto` 的 div | `<ScrollView>` | 可滚动容器 |

## 样式对照

| Web CSS | React Native | 备注 |
| --- | --- | --- |
| `display: block/flex` | 只有 Flex | 所有 View 默认都是 Flex 容器 |
| `flex-direction: row`（默认） | `flexDirection: column`（默认） | **最容易踩的坑**：RN 默认竖排 |
| `width: 50%` | 支持百分比 | 也可以用 `flex: 1` 按比例分配 |
| `px` 单位 | 数字（无单位） | 实际是 dp / pt，会按屏幕密度缩放 |
| `font-size: 16px` | `fontSize: 16` | 其余样式同理去掉单位 |
| `border: 1px solid #ddd` | `borderWidth: 1` + `borderColor` | 没有简写属性 |
| `background-color` | `backgroundColor` | RN 样式属性一律小驼峰 |
| `box-shadow` | Android 用 `elevation`，iOS 用 `shadowColor/shadowOpacity/shadowRadius/shadowOffset` | 或直接用边框 |
| 全局 CSS / class | `StyleSheet.create({...})` | 通过 `style={styles.xxx}` 使用 |
| 媒体查询 | `useWindowDimensions()` | 在 JS 里按宽度判断 |

## 事件对照

| Web | React Native |
| --- | --- |
| `onClick` | `onPress` |
| `onChange` | `onChangeText`（TextInput） |
| `onSubmit` | `onSubmitEditing`（TextInput）或按钮的 `onPress` |
| `event.preventDefault()` | 一般不需要，没有默认表单提交行为 |
| 事件冒泡 `stopPropagation` | Pressable 默认不冒泡，触控体系完全不同 |

## 没有的东西

- **DOM**：没有 `document`、没有 `window`、没有 `querySelector`。不要写 `document.title = 'xxx'`，用 expo-router 的 `<Stack.Screen options={{ title }} />`。
- **CSS 框架**：Tailwind、Bootstrap 不能直接用（有 NativeWind 这类方案，但本课程不依赖）。
- **`<a>` 链接**：用 `<Link>`，或者 `Linking.openURL()` 打开外部浏览器。
- **`localStorage`**：用 `AsyncStorage`（异步）代替，第 11 课讲。

## 平台差异

用 `Platform` 模块区分当前平台：

```ts
import { Platform } from 'react-native';

if (Platform.OS === 'ios') {
  // iOS 特有逻辑，例如键盘避让用 behavior="padding"
} else if (Platform.OS === 'android') {
  // Android 特有逻辑
} else if (Platform.OS === 'web') {
  // 浏览器
}
```

有的组件也可以按平台写不同文件，例如 `use-color-scheme.web.ts` 和 `use-color-scheme.ts`，Metro 打包时会自动选对应平台的文件。本课程没有用到这个技巧，知道有这回事即可。

## 一句话总结

React Native = **React 的写法 + 移动端的组件 + 类似 CSS 但只有 Flex 的样式系统**。
把 `div` 想成 `View`，把 `span` 想成 `Text`，把 CSS 里的 kebab-case 属性和单位去掉，就能看懂课程里 80% 的代码。
