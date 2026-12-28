# 05 网络请求与加载状态

> 阶段：基础篇 ｜ 示例代码：[src/lessons/05_data_fetching.tsx](../../src/lessons/05_data_fetching.tsx)

## 本章目标

- 用 `fetch` 获取远程数据
- 在 `useEffect` 里发起请求，并处理好清理
- 为请求设计三种界面状态：加载中、失败、成功

## 发起请求

```tsx
const [loading, setLoading] = useState(true);
const [error, setError] = useState<string | null>(null);
const [posts, setPosts] = useState<Post[]>([]);

useEffect(() => {
  const controller = new AbortController();

  async function load() {
    try {
      setLoading(true);
      const response = await fetch(
        'https://jsonplaceholder.typicode.com/posts?_limit=5',
        { signal: controller.signal }
      );
      if (!response.ok) throw new Error(`请求失败：${response.status}`);
      setPosts(await response.json());
      setError(null);
    } catch (err) {
      if ((err as Error).name !== 'AbortError') {
        setError('网络出错了，请稍后重试');
      }
    } finally {
      setLoading(false);
    }
  }

  load();
  return () => controller.abort();
}, [reloadKey]);
```

要点：

- `useEffect` 不能直接写 `async`，要在里面再定义一个异步函数
- 依赖数组为空表示只在组件挂载时请求一次；把 `reloadKey` 放进依赖，点击“重试”时就会重新请求
- `AbortController` 用来在组件卸载或依赖变化时取消请求，避免“组件已卸载还在 setState”的警告

## 三种状态怎么渲染

```tsx
if (loading) return <ActivityIndicator />;
if (error) {
  return (
    <View>
      <Text>{error}</Text>
      <AppButton label="重试" onPress={() => setReloadKey((k) => k + 1)} />
    </View>
  );
}
return <FlatList data={posts} ... />;
```

请求不成功时一定要给用户一个出路（重试按钮），不要只显示“加载失败”。

## 离线降级

示例里，当请求失败时展示了一组**内置的示例数据**，并提示“当前展示的是离线示例数据”。真实项目中也可以这样做，或者把上次成功的数据缓存起来。

## 不要忽略的问题

| 问题 | 处理办法 |
| --- | --- |
| 请求中用户离开页面 | `AbortController` 取消 |
| 重复点击导致请求叠加 | 请求进行中禁用刷新按钮 |
| 状态码 404 不会 throw | 需要自己 `if (!response.ok) throw` |
| 返回的数据格式没校验 | 用 TypeScript 定义类型，必要时要校验 |

## 练习

1. 给每个帖子加一个“查看详情”按钮，点击后在弹窗或下方展示正文。
2. 增加一个搜索框，请求时带上参数：`?userId=1` 或 `q=关键词`。
3. 记录最近的请求时间并显示在界面上。
