# 06 组件拆分与 Props

> 阶段：进阶篇 ｜ 示例代码：[src/lessons/06_components_and_props.tsx](../../src/lessons/06_components_and_props.tsx)

## 本章目标

- 知道什么时候该把界面拆成组件
- 用 Props 向子组件传递数据和事件
- 会用 `children` 做容器型组件
- 给 Props 写 TypeScript 类型

## 什么时候该拆

一个页面超过 100 行，或者某块界面重复出现 2 次以上，就该拆了。拆组件不是为了“显得专业”，而是为了：

- 每个组件只关心一件事
- 改某处不会牵动其他部分
- 可以单独测试、单独复用

## Props 基础

```tsx
type BadgeProps = {
  label: string;
  tone?: 'info' | 'success' | 'danger';
  onPress?: () => void;
};

function Badge({ label, tone = 'info', onPress }: BadgeProps) {
  return (
    <Pressable onPress={onPress}>
      <Text>{label}</Text>
    </Pressable>
  );
}
```

- 类型定义写在组件上方，Props 用 `type` 或 `interface`
- 可选属性用 `?`，默认值用解构默认参数
- 回调属性命名为 `onXxx`，组件内部不替父组件决定做什么
- 记住：**Props 只读**，子组件不能修改父组件传进来的值

## children：容器型组件

```tsx
function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <View>
      <Text>{title}</Text>
      {children}
    </View>
  );
}

<Section title="示例">
  <Text>任意内容</Text>
</Section>
```

本项目的 `Card`、`Screen` 都是这种玩法。

## 把事件往上抛

```tsx
function CounterButton({ onPress }: { onPress: () => void }) {
  return <AppButton label="加一" onPress={onPress} />;
}
```

父组件负责状态，子组件只负责“告诉父组件发生了什么”：

```tsx
const [count, setCount] = useState(0);
<CounterButton onPress={() => setCount((n) => n + 1)} />
```

## 不要把状态放错地方

| 数据属于谁 | 状态放在哪 |
| --- | --- |
| 只某一个组件用 | 那个组件内部 |
| 多个兄弟组件共用 | 它们最近的共同父组件 |
| 整个应用共用 | Context（第 09 课）或状态管理库 |

## 练习

1. 把示例里的列表项拆成一个 `ArticleCard` 组件，接受 `title`、`summary`、`tag` 三个 Props。
2. 给 `ArticleCard` 加一个 `onPress`，点击时在页面上显示“你点了我”的文字。
3. 写一个 `Divider` 组件，支持 `children` 显示一条带文字的横线。
