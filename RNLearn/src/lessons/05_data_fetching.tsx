import { useCallback, useEffect, useState } from 'react';
import { ActivityIndicator, StyleSheet, Text, View } from 'react-native';

import { AppButton } from '@/components/AppButton';
import { Card } from '@/components/Card';
import { LessonLayout } from '@/components/LessonLayout';
import { findLesson } from '@/course/catalog';
import { fontSize, radius, spacing, useTheme } from '@/theme';

const lesson = findLesson('05_data_fetching')!;

type Post = {
  id: number;
  title: string;
};

type Status = 'loading' | 'error' | 'success';

/**
 * 第 05 课：网络请求与加载状态
 *
 * 真实项目里网络请求要处理三种状态：
 * - loading：请求中，显示加载指示器
 * - error：请求失败，显示原因和重试按钮
 * - success：成功，展示数据
 *
 * 这里用 JSONPlaceholder（一个公开的测试接口）返回的 /posts 数据做演示。
 * 如果没法联网，页面会自动降级显示内置的示例数据。
 */
export default function DataFetchingLesson() {
  const { colors } = useTheme();
  const [status, setStatus] = useState<Status>('loading');
  const [posts, setPosts] = useState<Post[]>([]);
  const [errorMessage, setErrorMessage] = useState('');
  const [fromNetwork, setFromNetwork] = useState(true);

  const loadPosts = useCallback(async (signal?: AbortSignal) => {
    setStatus('loading');
    setErrorMessage('');
    try {
      const response = await fetch(
        'https://jsonplaceholder.typicode.com/posts?_limit=5',
        { signal },
      );
      if (!response.ok) {
        throw new Error(`请求失败，状态码 ${response.status}`);
      }
      const data = (await response.json()) as Post[];
      setPosts(data.map(({ id, title }) => ({ id, title })));
      setFromNetwork(true);
      setStatus('success');
    } catch (error) {
      if (signal?.aborted) return; // 页面卸载导致的取消不算错误
      // 网络不可用时降级为本地示例数据，保证课程可以离线学习
      setPosts([
        { id: 1, title: '（示例数据）离线也能继续学习本课' },
        { id: 2, title: '（示例数据）把 fetch 换成真实接口即可' },
      ]);
      setFromNetwork(false);
      setErrorMessage(error instanceof Error ? error.message : String(error));
      setStatus('success');
    }
  }, []);

  useEffect(() => {
    const controller = new AbortController();
    loadPosts(controller.signal);
    // 清理函数：组件卸载时取消未完成的请求，避免内存泄漏
    return () => controller.abort();
  }, [loadPosts]);

  return (
    <LessonLayout lesson={lesson}>
      <Card title="网络请求状态" hint="loading / error / success">
        {status === 'loading' ? (
          <View style={styles.center}>
            <ActivityIndicator color={colors.primary} />
            <Text style={{ color: colors.textSecondary, marginTop: spacing.sm }}>
              正在请求数据…
            </Text>
          </View>
        ) : (
          <>
            {!fromNetwork ? (
              <View style={[styles.notice, { backgroundColor: colors.warningSoft }]}>
                <Text style={{ color: colors.warning, fontSize: fontSize.sm }}>
                  无法联网，已显示示例数据。{errorMessage}
                </Text>
              </View>
            ) : null}
            {posts.map((post) => (
              <View
                key={post.id}
                style={[styles.post, { backgroundColor: colors.surfaceAlt }]}>
                <Text style={{ color: colors.primary, fontWeight: '700' }}>
                  #{post.id}
                </Text>
                <Text style={[styles.postTitle, { color: colors.text }]}>
                  {post.title}
                </Text>
              </View>
            ))}
            <AppButton label="重新加载" onPress={() => loadPosts()} />
          </>
        )}
      </Card>

      <Card title="本课要点">
        <Text style={[styles.bullet, { color: colors.text }]}>
          • 请求放在 useEffect 里发起，依赖数组为 [] 时只在首次渲染后执行一次。
        </Text>
        <Text style={[styles.bullet, { color: colors.text }]}>
          • fetch 返回的 response 要检查 response.ok，再调用 .json()。
        </Text>
        <Text style={[styles.bullet, { color: colors.text }]}>
          • 用 AbortController 在组件卸载时取消请求，防止“在已卸载组件上 setState”的警告。
        </Text>
        <Text style={[styles.bullet, { color: colors.text }]}>
          • 永远不要假设请求一定成功：把加载态、错误态都设计出来。
        </Text>
      </Card>
    </LessonLayout>
  );
}

const styles = StyleSheet.create({
  center: {
    alignItems: 'center',
    paddingVertical: spacing.xl,
  },
  notice: {
    borderRadius: radius.md,
    padding: spacing.md,
  },
  post: {
    flexDirection: 'row',
    gap: spacing.md,
    borderRadius: radius.md,
    padding: spacing.md,
  },
  postTitle: {
    flex: 1,
    fontSize: fontSize.sm,
    lineHeight: 20,
  },
  bullet: {
    fontSize: fontSize.md,
    lineHeight: 24,
  },
});
