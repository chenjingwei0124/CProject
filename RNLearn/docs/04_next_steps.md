# 04 学完之后

14 课学完，你已经能独立写一个带导航、状态管理、本地存储和测试的小应用了。接下来往哪走？

## 1. 先把综合项目做“完整”

第 12 课的待办清单还有不少可以加的东西，挑几个做一遍，比直接学新框架更有收获：

- 用 `FlatList` 替换当前的手动渲染，加上滑动删除（`react-native-gesture-handler` 的 `Swipeable`）
- 增加编辑标题：点击文字变成 `TextInput`
- 增加“重要”标记和排序
- 把主题切换做成应用内按钮（提示：给 `ThemeProvider` 加一个可覆盖的 `mode`）
- 导出 / 导入数据（分享按钮，`expo-sharing`）

## 2. 深入官方文档

课程只覆盖了最常用的部分，官方文档是最好的下一步：

- Expo 文档：https://docs.expo.dev
- React Native 文档：https://reactnative.dev/docs/getting-started
- Expo Router 文档：https://docs.expo.dev/router/introduction

建议带着问题去查：例如“怎么用相机？”“怎么发通知？”，一条条在文档里找答案。

## 3. 常用 Expo 模块

这些是实际项目里最常用到的，遇到需求时按需安装（`npx expo install <包名>`）：

| 需求 | 模块 |
| --- | --- |
| 相机 / 扫码 | `expo-camera` |
| 选择图片 / 文件 | `expo-image-picker`、`expo-document-picker` |
| 本地通知 | `expo-notifications` |
| 分享 | `expo-sharing` |
| 打开外部链接 | `expo-linking`、`expo-web-browser` |
| 定位 | `expo-location` |
| 震动 / 触感反馈 | `expo-haptics` |
| 状态栏控制 | `expo-status-bar`（已安装） |
| 图标 | `@expo/vector-icons` |

## 4. 进阶主题

| 主题 | 关键词 | 什么时候需要 |
| --- | --- | --- |
| 高级动画 | `react-native-reanimated` | 手势驱动的动画、共享元素过渡 |
| 手势 | `react-native-gesture-handler` | 滑动、拖拽、长按菜单 |
| 导航进阶 | Tabs、Drawer、嵌套路由 | 多标签页、侧边栏 |
| 数据请求 | TanStack Query、SWR | 缓存、自动重试、失效刷新 |
| 全局状态 | Zustand、Redux Toolkit | 多个页面共享的数据 |
| 表单 | React Hook Form + Zod | 复杂表单和校验 |
| 样式方案 | NativeWind、Tamagui | 喜欢 Tailwind 或组件库的写法 |
| 离线存储 | SQLite（`expo-sqlite`） | 数据量大、需要查询和索引 |
| 推送通知 | `expo-notifications` + 服务端 | 真正要从服务器推送消息 |
| 端到端测试 | Maestro、Detox | 自动跑完整用户流程 |

## 5. 发布上线

1. 注册 Expo 账号，安装 EAS CLI：`npx eas-cli@latest login`
2. 配置 `eas.json`，执行 `npx eas-cli@latest build`
3. Android 打包成 AAB 上传到 Google Play，iOS 打包成 IPA 上传到 App Store Connect
4. 更新只需 `npx eas-cli@latest update` 推送热更新（需注意应用商店的规则）

在真正提交商店之前，至少完成一次完整的 `build` 流程，确认签名、图标、启动图都没问题。

## 6. 还可以做的练习

- **做一个天气应用**：调用免费天气 API，处理定位权限和错误状态。
- **做一个记事本**：列表 + 详情 + 编辑 + 搜索 + 本地持久化。
- **做一个番茄钟**：计时逻辑、后台状态恢复、通知提醒。
- **把一个网页项目搬到 RN**：体验两者差异，是最好的对比学习。

## 7. 保持手感

- 每周至少写一个小功能，哪怕只有一屏。
- 遇到报错，先把完整信息读一遍，再搜索第一行错误。
- 写代码时多问一句：“这个逻辑能不能抽成纯函数？以后能不能测试？”

祝学习顺利。
