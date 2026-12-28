# 11 本地存储与设备适配

> 阶段：进阶篇 ｜ 示例代码：[src/lessons/11_storage_and_device.tsx](../../src/lessons/11_storage_and_device.tsx)

## 本章目标

- 用 AsyncStorage 保存和读取数据
- 理解“只能存字符串”，会做 JSON 序列化与容错
- 用 SafeArea 处理异形屏
- 用 `useWindowDimensions` 做响应式尺寸

## AsyncStorage 基本用法

```tsx
import AsyncStorage from '@react-native-async-storage/async-storage';

// 保存：必须先转成字符串
await AsyncStorage.setItem('rnlearn:11:settings', JSON.stringify(settings));

// 读取：拿不到（首次启动）返回 null
const raw = await AsyncStorage.getItem('rnlearn:11:settings');
const saved = raw ? JSON.parse(raw) : null;

// 删除
await AsyncStorage.removeItem('rnlearn:11:settings');
```

本课的存储键是 `'rnlearn:11:settings'`。

## 读取要能容错

旧数据格式不对、手动改坏了，都可能让 `JSON.parse` 抛错：

```tsx
async function loadSettings(): Promise<Settings | null> {
  try {
    const raw = await AsyncStorage.getItem(KEY);
    if (!raw) return null;
    return JSON.parse(raw) as Settings;
  } catch {
    return null;   // 读不出来就当没有
  }
}
```

写入失败（磁盘满、权限）也建议 catch 并提示用户，而不是静默吞掉。

## 常用模式：挂载时读取，变更时保存

```tsx
useEffect(() => {
  let cancelled = false;
  loadSettings().then((saved) => {
    if (!cancelled && saved) setSettings(saved);
  });
  return () => { cancelled = true; };
}, []);

useEffect(() => {
  if (ready) AsyncStorage.setItem(KEY, JSON.stringify(settings)).catch(() => {});
}, [settings, ready]);
```

重点是那个 `ready` 标记：首次读取完成前不要保存，否则会用初始值把旧数据覆盖掉。

## SafeArea

有刘海或灵动岛的手机，顶部和底部需要留白：

```tsx
import { SafeAreaView } from 'react-native-safe-area-context';

<SafeAreaView style={{ flex: 1 }} edges={['top']}>
  ...
</SafeAreaView>
```

本项目用 `Screen` 组件统一包好了。

## 响应式尺寸

```tsx
const { width } = useWindowDimensions();
const isWide = width >= 768;
```

按宽度切换列数或布局。项目里定义了 `maxContentWidth = 760`，页面内容过宽时居中，阅读更舒服。

## 练习

1. 给设置页增加一个“主题模式”选项，并保存到 AsyncStorage。
2. 实现“恢复默认设置”按钮。
3. 把列表改成宽屏两列、窄屏一列（提示：FlatList 的 `numColumns` 变化时需要加 `key` 重新渲染）。
