# 03 常见问题与排错

按“现象 → 原因 → 解决”的顺序整理。遇到红屏先别慌，把错误信息从第一行开始读完，80% 的问题都能自己定位。

## 启动与环境

### `npm install` 很慢或超时

- 检查网络；公司网络可以试试换镜像源：`npm config set registry https://registry.npmmirror.com`
- 不要用代理软件过度拦截 npm 的 HTTPS 连接
- 删除 `node_modules` 和 `package-lock.json` 后重装一次

### `npm start` 报端口被占用

```sh
npx expo start --port 8082
```

或者结束占用 8081 端口的进程（`lsof -i :8081` 查 PID）。

### 修改了代码但界面没变化

1. 确认保存了文件（编辑器的“自动保存”开了吗）
2. 在终端按 `r` 强制重新加载
3. 还是不行：`npx expo start --clear` 清缓存再启动

### `Unable to resolve module ...`

通常有三种原因：

- 包没装：`npx expo install <包名>`（Expo 会选和 SDK 匹配的版本）
- 路径写错：本项目用 `@/` 别名指向 `src/`，比如 `@/components/Card`
- 新装了包但 Metro 缓存没更新：重启并加 `--clear`

## 真机与 Expo Go

### 手机扫码后一直转圈 / 提示网络不可用

- 确认手机和电脑连接的是**同一个 Wi-Fi**（不是手机热点、也不是访客网络）
- 有些校园网 / 公司网络会隔离设备，改用隧道模式：

```sh
npx expo start --tunnel
```

（首次使用会提示安装 `@expo/ngrok`，按提示回车即可。）

### Expo Go 提示 SDK 版本不匹配

本项目使用 **Expo SDK 58**。Expo Go 商店版一般会跟随最新 SDK 版本；如果提示不兼容：

- 更新手机上的 Expo Go 到最新版；
- 或者改用**模拟器** / 浏览器方式学习。

### Android 真机调试连不上

先运行 `adb devices` 看设备是否被识别；没识别的话检查数据线（有些线只能充电）、USB 调试开关、以及电脑上的驱动。

## 界面与样式

### 红屏 `Text strings must be rendered within a <Text> component`

在 `View` 里直接写了文字。所有文字都要包在 `<Text>` 里；注释请用 `{/* ... */}`。

### 红屏 `Objects are not valid as a React child`

把对象直接当子元素渲染了，比如 `{someObject}`。改成 `{someObject.name}` 或 `{JSON.stringify(someObject)}`，也可以用 `{String(x)}`。

### 列表不显示 / 高度为 0

- `FlatList` 如果没有父容器高度，可能被撑成 0。给它一个固定高度，或让父容器 `flex: 1`。
- 本课程的 `03_lists.tsx` 里给列表容器写了 `height: 420`，方便在 ScrollView 里展示。

### `Image` 不显示

RN 的 `Image` 不会像 Web `<img>` 那样自动撑开，必须显式给宽高（或 `flex`），还要写 `resizeMode`。

### 样式“没生效”

- 写成了 CSS 的 `font-size`，应该是 `fontSize`
- 写成了 `px`，应该是数字
- 多个样式合并要用数组：`style={[styles.a, styles.b, { color }]}`，不是对象合并

### 在浏览器里看着正常，手机上错位

最常见的是 **SafeArea**：手机顶部有状态栏、刘海、灵动岛，要用 `SafeAreaView`。本课程所有页面已经通过 `Screen` 组件统一处理了。

## 状态与渲染

### 红屏 `Too many re-renders`

在渲染过程中调用了 `setState`，例如 `onPress={handleClick()}` 多写了括号，或者顶层的 `if` 里直接 `setState`。把括号去掉，或把逻辑放到 `useEffect` / 事件回调里。

### 点了按钮状态没变？

- 检查是不是直接改了数组 / 对象（`todos.push(x)`），必须创建新数组：`setTodos([...todos, x])`
- 检查事件有没有绑定对：`onPress={handleAdd}`，不是 `onPress={handleAdd()}`

### `Warning: Can't perform a React state update on an unmounted component`

异步请求完成后组件已经卸载了。用 `AbortController` 取消请求（第 05 课示例），或用 `let cancelled = false` 标记（第 11 课示例）。

### 列表 key 警告 `Each child in a list should have a unique "key" prop`

在 `map` 里渲染元素时加 `key`。`FlatList` 用 `keyExtractor`。不要用数组下标当 key（顺序变化时会有问题）。

## 网络请求

### 真机上 fetch 报错，但浏览器正常

先检查手机网络。有些网站在真机上会因 CORS 或证书问题失败，可以先换 `https://jsonplaceholder.typicode.com/posts?_limit=5` 测试一下。本课程第 05 课在请求失败时会降级显示示例数据，不会卡住学习。

### Android 9+ 默认禁止明文 HTTP

只能访问 HTTPS 接口。本地测试请用 `http://10.0.2.2:xxxx`（Android 模拟器访问宿主机）并配置 `usesCleartextTraffic`，或直接用 HTTPS。本课程所有接口都是 HTTPS。

## 测试与类型检查

### `npm test` 报 `Cannot find module '@/...'`

确认 `package.json` 里 Jest 配置使用了 `jest-expo` 预设（已配置），它会读取 `tsconfig.json` 的路径别名。

### 组件测试报 `render function has not been called`

`@testing-library/react-native` v14 的 `render` 是**异步函数**，需要 `await render(...)`，再通过 `screen.getByText(...)` 查询。

### `npm run typecheck` 报 JSX 文本里的符号错误

在 JSX 文本里直接写 `{`、`>` 等字符会被当成语法。用表达式包起来：`{'a > b'}`，或者写 `&gt;`。

## 还是解决不了？

1. 把完整报错复制下来，搜第一行（不是后面那一堆调用栈）
2. 运行 `npx expo-doctor`，它会检查依赖版本是否匹配
3. 清理重来：

```sh
rm -rf node_modules .expo
npm install
npx expo start --clear
```
