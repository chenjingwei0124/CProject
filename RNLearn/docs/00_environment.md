# 00 环境搭建

## 1. 安装 Node.js

Expo 和 React Native 的工具链都运行在 Node.js 上。要求 **Node 20 或更高版本**，推荐用 nvm 安装和管理版本。

### 用 nvm 安装（推荐）

```sh
# macOS / Linux
curl -o- https://raw.githubusercontent.com/nvm-sh/nvm/v0.40.3/install.sh | bash
# 重开终端后
nvm install 24
nvm use 24
```

Windows 请使用 [nvm-windows](https://github.com/coreybutler/nvm-windows/releases) 或直接从 [nodejs.org](https://nodejs.org) 下载 LTS 安装包。

验证：

```sh
node -v    # v20.x 或更高
npm -v
```

## 2. 获取课程代码并安装依赖

```sh
cd RNLearn
npm install
```

安装完成后，检查一下依赖是否完整：

```sh
npm run typecheck   # 应该没有报错
npm test            # 应该 3 个测试文件、19 个测试全部通过
```

## 3. 选择一种运行方式

Expo 的好处是同一份代码可以跑在很多地方。下面三种方式选一个就行，建议先用 **方式 A（浏览器）** 确认环境，再切到真机或模拟器。

### 方式 A：浏览器（最快，零额外安装）

```sh
npm run web
```

浏览器打开后会自动热更新。注意：浏览器里没有真正的原生手势、状态栏、键盘行为，所以第 10、11 课涉及设备和动画的部分建议还是用真机看效果。

### 方式 B：真机 + Expo Go（推荐学习用）

1. 在手机应用商店搜索并安装 **Expo Go**（iOS App Store / Android 应用商店）。
2. 电脑和手机连接**同一个 Wi-Fi**。
3. 在 `RNLearn` 目录运行 `npm start`，终端会出现一个二维码。
4. 用 Expo Go 扫二维码：
   - iOS：用系统相机扫码，点击弹出的通知；
   - Android：打开 Expo Go，使用内置扫码功能。
5. 修改代码保存后，手机上的画面会自动刷新。

> 第一次扫码如果提示“网络无法访问”，看 [03 常见问题与排错](03_troubleshooting.md) 里的 `--tunnel` 方案。

### 方式 C：模拟器

- **Android**：安装 [Android Studio](https://developer.android.com/studio)，在 Device Manager 里创建一个虚拟设备（建议选带 Google APIs 的镜像），启动后运行 `npm run android`。
- **iOS（仅 macOS）**：从 App Store 安装 Xcode，打开一次让它完成组件安装，然后运行 `npm run ios`。

## 4. 推荐的编辑器设置

课程是按 VS Code 的体验写的，安装以下扩展体验最好：

- ESLint（如果工程里启用了 `expo lint`）
- Prettier
- React Native Tools

项目里已经自带 `.vscode/extensions.json`，打开工程时 VS Code 会提示安装推荐扩展。

## 5. 常用命令速查

| 命令 | 作用 |
| --- | --- |
| `npm start` | 启动 Metro 开发服务器，显示二维码和快捷键 |
| `npm run android` | 在 Android 设备或模拟器上运行 |
| `npm run ios` | 在 iOS 模拟器上运行 |
| `npm run web` | 在浏览器中运行 |
| `npm run typecheck` | TypeScript 类型检查，不生成文件 |
| `npm test` | 运行 Jest 测试 |
| `npm run export:web` | 导出静态网页到 `dist/` |

## 6. 清理与重来

遇到奇怪的问题时，可以先尝试清缓存：

```sh
npx expo start --clear
```

如果依赖装坏了，删掉 `node_modules` 重新安装：

```sh
rm -rf node_modules
npm install
```

（Windows PowerShell 用 `Remove-Item -Recurse -Force node_modules`。）

## 7. 环境自检清单

完成以上步骤后，逐项确认：

- [ ] `node -v` 显示 20 以上版本
- [ ] `npm run typecheck` 无报错
- [ ] `npm test` 全部通过
- [ ] `npm run web` 能在浏览器看到课程首页
- [ ] 用 Expo Go 能扫描出同样的首页（可选）
