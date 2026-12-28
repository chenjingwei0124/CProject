import { Stack, useLocalSearchParams } from 'expo-router';
import { StyleSheet, Text, View } from 'react-native';

import { Screen } from '@/components/Screen';
import { findLesson } from '@/course/catalog';
import { lessonRegistry } from '@/lessons';
import { fontSize, spacing, useTheme } from '@/theme';

/**
 * 动态路由：src/app/lesson/[slug].tsx。
 * 访问 /lesson/00_hello_world 时，expo-router 会把 slug 传进来，
 * 我们再从课程注册表里取出对应的页面组件渲染。
 */
export default function LessonRoute() {
  const { slug } = useLocalSearchParams<{ slug: string }>();
  const meta = findLesson(slug ?? '');
  const LessonComponent = slug ? lessonRegistry[slug] : undefined;
  const { colors } = useTheme();

  if (!meta || !LessonComponent) {
    return (
      <Screen>
        <Stack.Screen options={{ title: '未找到课程' }} />
        <View style={[styles.empty, { backgroundColor: colors.surface }]}>
          <Text style={[styles.emptyTitle, { color: colors.text }]}>
            没有找到这门课
          </Text>
          <Text style={[styles.emptyText, { color: colors.textSecondary }]}>
            {`slug：${slug ?? '（空）'}`}
          </Text>
        </View>
      </Screen>
    );
  }

  return (
    <>
      <Stack.Screen options={{ title: `第 ${meta.id} 课` }} />
      <LessonComponent />
    </>
  );
}

const styles = StyleSheet.create({
  empty: {
    padding: spacing.xl,
    borderRadius: 16,
    gap: spacing.sm,
  },
  emptyTitle: {
    fontSize: fontSize.lg,
    fontWeight: '700',
  },
  emptyText: {
    fontSize: fontSize.sm,
  },
});
