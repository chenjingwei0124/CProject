# 04 表单与输入框

> 阶段：基础篇 ｜ 示例代码：[src/lessons/04_forms.tsx](../../src/lessons/04_forms.tsx)

## 本章目标

- 用 `TextInput` 收集用户输入
- 理解受控输入与非受控输入
- 处理键盘遮挡、表单校验和错误提示

## TextInput 基础

```tsx
const [name, setName] = useState('');

<TextInput
  value={name}
  onChangeText={setName}
  placeholder="请输入昵称"
  placeholderTextColor={colors.muted}
  autoCapitalize="none"
  returnKeyType="next"
/>
```

- `value` + `onChangeText` 就是“受控输入”：数据存在 state 里，state 决定输入框显示什么
- 常用属性：`placeholder`、`secureTextEntry`（密码）、`keyboardType`（`email-address` / `numeric`）、`multiline`
- 受控输入的好处：可以实时校验、格式化，或者提交时统一取值

## 校验：把逻辑抽成纯函数

不要在校验逻辑里夹杂 UI 代码。本项目把校验抽到了 `src/course/formValidation.ts`：

```tsx
export function validateForm(state: FormState): FormErrors {
  const errors: FormErrors = {};
  if (!state.nickname.trim()) errors.nickname = '昵称不能为空';
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(state.email)) errors.email = '邮箱格式不正确';
  if (state.password.length < 6) errors.password = '密码至少 6 位';
  return errors;
}
```

这样写的好处：不依赖 React 就能单独测试，测试文件在 `src/course/__tests__/formValidation.test.ts`。

## 错误提示

```tsx
<TextInput
  value={email}
  onChangeText={setEmail}
  style={[styles.input, errors.email && styles.inputError]}
/>
{errors.email ? <Text style={styles.error}>{errors.email}</Text> : null}
```

常见做法：第一次提交后才显示错误，或者输入框失去焦点时校验，避免一上来就满屏红色。

## 键盘遮挡问题

键盘弹出会盖住页面下方的输入框，用 `KeyboardAvoidingView`：

```tsx
<KeyboardAvoidingView
  behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
  style={{ flex: 1 }}
>
  ...
</KeyboardAvoidingView>
```

还可以在 `ScrollView` 里加 `keyboardShouldPersistTaps="handled"`，这样点击按钮时不会先收起键盘导致点不中（要点两次）。

## 练习

1. 给表单加一个“年龄”字段，校验必须是 1～120 的整数。
2. 提交成功后清空所有输入框，并显示“提交成功”的提示文字。
3. 给错误状态的输入框换一个边框颜色（颜色从主题取）。
