# 13 测试、调试与发布

> 阶段：综合篇 ｜ 示例代码：[src/lessons/13_testing_and_shipping.tsx](../../src/lessons/13_testing_and_shipping.tsx)

## 本章目标

- 用 Jest 给业务逻辑写单元测试
- 用 Testing Library 给组件写测试
- 知道常见的调试手段
- 了解打包和发布的基本流程

## 本项目怎么配的

`package.json` 中：

```json
"scripts": {
  "typecheck": "tsc --noEmit",
  "test": "jest"
},
"jest": {
  "preset": "jest-expo",
  "testMatch": ["**/__tests__/**/*.test.(ts|tsx)"]
}
```

测试文件约定：放在 `__tests__` 目录，文件名以 `.test.ts` 或 `.test.tsx` 结尾。

## 纯函数测试：最好写、最值得写

`src/course/__tests__/todoStore.test.ts`：

```tsx
import { addTodo, toggleTodo } from '../todoStore';

test('新增待办后长度加一且未完成', () => {
  const next = addTodo([], '买牛奶');
  expect(next).toHaveLength(1);
  expect(next[0].done).toBe(false);
});
```

- 一组 `describe` 对应一个模块，`test` 名称写“做了什么，期望什么”
- 断言尽量看行为结果，不要断言内部实现细节
- 修改业务函数后重跑测试，测试就是你的安全网

## 组件测试

`src/components/__tests__/AppButton.test.tsx`：

```tsx
import { render, screen, fireEvent } from '@testing-library/react-native';

test('点击后触发回调', async () => {
  const onPress = jest.fn();
  await render(<AppButton label="提交" onPress={onPress} />);
  fireEvent.press(screen.getByText('提交'));
  expect(onPress).toHaveBeenCalledTimes(1);
});
```

**重要**：`@testing-library/react-native` v14 的 `render` 是异步的，必须 `await render(...)`，之后再用 `screen` 查询。本项目的测试都用 `await` 写法。

用了主题的组件要在测试里包一层 `ThemeProvider`，示例测试里的 `renderWithTheme` 就是这个目的。

## 调试技巧

| 手段 | 说明 |
| --- | --- |
| `console.log` | 最直接，注意别忘删 |
| React DevTools | 查组件树、Props 和 state |
| `npx expo start` 后按 `j` | 打开调试器 |
| 错误边界 | 用 ErrorBoundary 兜住渲染错误，别让整个应用白屏 |
| `npx expo-doctor` | 检查依赖版本是否正常 |

## 打包与发布

1. 先本地检查：`npm run typecheck && npm test`
2. 网页预览：`npm run web`，或导出 `npx expo export --platform web`
3. 云构建：`npx eas-cli@latest build`（需先 `eas login` 并配置 `eas.json`）
4. 热更新：`npx eas-cli@latest update`
5. 提交前检查应用图标、启动图、应用名、包名（bundleIdentifier / package）和版本号

注意：发布前要改掉 `app.json` 里的示例名称和包名，隐私政策、权限说明也不能漏。

## 练习

1. 给 `formValidation.test.ts` 补充一条测试：昵称为空时的错误提示。
2. 给待办页写一个测试：点击“添加”后列表里出现新的文字（可能需要给 `TextInput` 和按钮加 `testID`）。
3. 运行 `npm test -- --watch`，体验保存文件后自动重跑测试。
