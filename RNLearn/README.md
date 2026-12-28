# RNLearn：React Native + Expo 中文实践课程

一套可以直接运行、逐课修改的 React Native 入门教程。课程基于 **Expo SDK 58 + React Native 0.88 + TypeScript**，用 **Expo Router** 做页面导航，手机、模拟器和浏览器都能跑。

每一课都是一个真实页面：左侧是运行效果，右侧是说明卡片。配套的讲义在 `modules/<课号>/README.md`，包含本节要点、代码拆解和练习题。

## 你需要准备

- 一台电脑（macOS / Windows / Linux 都行）
- Node.js 20 以上（开发时使用 24.x）
- 手机安装 [Expo Go](https://expo.dev/go)，或安装 Android Studio / Xcode 模拟器
- JavaScript 基础：变量、函数、数组、对象。会一点 React（JSX、组件、useState）更好，不会也没关系——第 02 课会讲

> 不想装模拟器？直接 `npm run web` 在浏览器里学，前 11 课都能看，只有设备相关的 API 会有差异。

## 学习路线

| 课号 | 主题 | 核心知识 | 讲义 |
| --- | --- | --- | --- |
| 00 | Hello World | 工程结构、app 目录、Text / View、Fast Refresh | [README](modules/00_hello_world/README.md) |
| 01 | 核心组件与样式 | View / Text / Image、StyleSheet、Flex 布局 | [README](modules/01_core_components/README.md) |
| 02 | 交互、状态与事件 | Pressable、useState、条件渲染 | [README](modules/02_state_and_events/README.md) |
| 03 | 列表与数据 | FlatList、keyExtractor、空状态、下拉刷新 | [README](modules/03_lists/README.md) |
| 04 | 表单与输入框 | TextInput、受控输入、键盘避让、表单校验 | [README](modules/04_forms/README.md) |
| 05 | 网络请求与加载状态 | fetch、useEffect、加载 / 错误态、AbortController | [README](modules/05_data_fetching/README.md) |
| 06 | 组件拆分与 Props | 组件抽离、Props 类型、children 组合 | [README](modules/06_components_and_props/README.md) |
| 07 | Hooks 进阶 | useReducer、useMemo、useCallback、useRef、自定义 Hook | [README](modules/07_hooks_deep_dive/README.md) |
| 08 | 页面导航与路由 | Stack 导航、Link、router、动态路由、路由参数 | [README](modules/08_navigation/README.md) |
| 09 | 主题与深色模式 | Context、useColorScheme、设计令牌 | [README](modules/09_theming/README.md) |
| 10 | 动画基础 | Animated、interpolate、useNativeDriver、循环动画 | [README](modules/10_animation/README.md) |
| 11 | 本地存储与设备适配 | AsyncStorage、JSON 序列化、安全区、屏幕尺寸 | [README](modules/11_storage_and_device/README.md) |
| 12 | 综合项目：待办清单 | 状态设计、组件组合、持久化、动画 | [README](modules/12_capstone_todo/README.md) |
| 13 | 测试、调试与发布 | Jest、Testing Library、调试手段、构建发布 | [README](modules/13_testing_and_shipping/README.md) |

前 6 课是**基础篇**，7～11 课是**进阶篇**，最后 2 课是**综合篇**。建议按编号顺序学，每节先让代码跑起来，再读讲义，最后动手完成练习。

## 第一次运行

```sh
cd RNLearn
npm install
npm start
```

启动后终端会显示一个二维码和一组快捷键：

| 按键 | 作用 |
| --- | --- |
| `a` | 在 Android 模拟器 / 真机上打开 |
| `i` | 在 iOS 模拟器上打开（仅 macOS） |
| `w` | 在浏览器中打开 |
| `j` | 打开 React Native DevTools 调试器 |
| `r` | 重新加载 |
| `m` | 打开开发者菜单 |

也可以直接运行：

```sh
npm run android   # Android
npm run ios       # iOS 模拟器
npm run web       # 浏览器
```

用手机上的 Expo Go 扫二维码即可在真机运行（手机和电脑在同一 Wi-Fi 下）。

## 目录结构

```text
RNLearn/
├── app.json                 # Expo 应用配置（名称、图标、插件…）
├── package.json             # 依赖与脚本（start / test / typecheck…）
├── tsconfig.json            # TypeScript 配置（含 @/ 路径别名）
├── src/
│   ├── app/                 # 路由目录：文件即页面
│   │   ├── _layout.tsx      # 根布局：主题 + Stack 导航
│   │   ├── index.tsx        # 首页：课程列表
│   │   └── lesson/[slug].tsx# 课程详情页（动态路由）
│   ├── lessons/             # 每课的示例页面（00～13）
│   ├── components/          # 公共组件：Screen / Card / AppButton / LessonLayout
│   ├── course/              # 课程元数据与纯函数逻辑（含单元测试）
│   ├── theme/               # 设计令牌与主题 Context
│   └── ...
├── modules/                 # 每课讲义 + 练习题
├── docs/                    # 环境搭建、学习计划、排错手册
└── assets/                  # 图标、图片
```

**看懂 `src/app` 就懂了一半 Expo Router**：`src/app/index.tsx` 对应路径 `/`，`src/app/lesson/[slug].tsx` 对应 `/lesson/任意字符串`。每课真正的代码在 `src/lessons/<slug>.tsx`。

## 常用命令

```sh
npm start           # 启动开发服务器
npm run android     # 在 Android 上运行
npm run ios         # 在 iOS 上运行
npm run web         # 在浏览器里运行
npm run typecheck   # TypeScript 类型检查
npm test            # 运行单元测试和组件测试
npm run export:web  # 导出静态网页版
```

## 配套文档

- [00 环境搭建](docs/00_environment.md)：从零装好 Node、Expo 和运行环境
- [01 学习计划](docs/01_learning_plan.md)：按天数安排的路线和自测问题
- [02 React Native 与 Web 的区别](docs/02_rn_vs_web.md)：写给会一点前端的人
- [03 常见问题与排错](docs/03_troubleshooting.md)：红屏、白屏、真机连不上、Metro 缓存…
- [04 下一步](docs/04_next_steps.md)：学完之后继续深入的方向

## 约定

- 代码注释和讲义全部用中文；变量名、组件名保持英文。
- 公共组件文件名用大驼峰（如 `AppButton.tsx`），组件名也用大驼峰；课程示例文件以课号开头（如 `03_lists.tsx`）。
- 所有颜色、间距都从 `src/theme` 取，不把色值写死在页面里。
- 纯函数逻辑放 `src/course/`，界面放 `src/lessons/`，这样逻辑可以被测试。
