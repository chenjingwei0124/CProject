import { Link, router, useLocalSearchParams, usePathname } from 'expo-router';
import { Pressable, StyleSheet, Text, View } from 'react-native';

import { Card } from '@/components/Card';
import { LessonLayout } from '@/components/LessonLayout';
import { lessons, findLesson } from '@/course/catalog';
import { fontSize, radius, spacing, useTheme } from '@/theme';

const lesson = findLesson('08_navigation')!;

/**
 * 第 08 课：页面导航与路由
 *
 * Expo Router 用“文件系统”当路由表：
 * - src/app/index.tsx              → 首页 /
 * - src/app/lesson/[slug].tsx      → 课程详情 /lesson/00_hello_world
 * - src/app/_layout.tsx            → 全局布局（Stack 导航器）
 *
 * 三种跳转方式：
 * 1. <Link href="..."> 声明式跳转，最像网页里的 <a>
 * 2. router.push('/xxx') 在事件处理函数里跳转
 * 3. router.back() 返回上一页
 */
export default function NavigationLesson() {
  const { colors } = useTheme();
  const pathname = usePathname();
  const params = useLocalSearchParams<{ slug?: string }>();

  const otherLessons = lessons.filter((item) => item.slug !== lesson.slug).slice(0, 4);

  return (
    <LessonLayout lesson={lesson}>
      <Card title="我在哪里？" hint="usePathname / useLocalSearchParams">
        <View style={styles.kvRow}>
          <Text style={[styles.k, { color: colors.textSecondary }]}>当前路径</Text>
          <Text style={[styles.v, { color: colors.text }]}>{pathname}</Text>
        </View>
        <View style={styles.kvRow}>
          <Text style={[styles.k, { color: colors.textSecondary }]}>路由参数 slug</Text>
          <Text style={[styles.v, { color: colors.text }]}>{params.slug ?? '（无）'}</Text>
        </View>
        <Text style={[styles.tip, { color: colors.textSecondary }]}>
          路径里的 [slug] 是动态路由段：访问 /lesson/08_navigation 时，
          useLocalSearchParams() 就能拿到 {'{ slug: "08_navigation" }'}。
        </Text>
      </Card>

      <Card title="方式一：Link（声明式）" hint="推荐用于页面上的跳转按钮">
        <Text style={{ color: colors.textSecondary, fontSize: fontSize.sm }}>
          点击下面任意一节课，会使用 Link 跳转过去：
        </Text>
        <View style={styles.chips}>
          {otherLessons.map((item) => (
            <Link
              key={item.slug}
              href={{ pathname: '/lesson/[slug]', params: { slug: item.slug } }}
              style={[styles.chip, { backgroundColor: colors.primarySoft, color: colors.primary }]}>
              {`第 ${item.id} 课`}
            </Link>
          ))}
        </View>
        <View style={[styles.code, { backgroundColor: colors.surfaceAlt }]}>
          <Text style={[styles.codeText, { color: colors.text }]}>
            {`<Link href={{ pathname: '/lesson/[slug]', params: { slug } }}>\n  第 00 课\n</Link>`}
          </Text>
        </View>
      </Card>

      <Card title="方式二：router（命令式）" hint="在事件回调里使用">
        <View style={styles.buttonRow}>
          <Pressable
            accessibilityRole="button"
            onPress={() => router.push('/lesson/09_theming')}
            style={({ pressed }) => [
              styles.actionButton,
              {
                backgroundColor: colors.primary,
                opacity: pressed ? 0.8 : 1,
              },
            ]}>
            <Text style={{ color: colors.textInverse, fontWeight: '700' }}>
              router.push 去第 09 课
            </Text>
          </Pressable>
          <Pressable
            accessibilityRole="button"
            onPress={() => router.back()}
            style={({ pressed }) => [
              styles.actionButton,
              {
                backgroundColor: colors.surfaceAlt,
                borderWidth: 1,
                borderColor: colors.border,
                opacity: pressed ? 0.8 : 1,
              },
            ]}>
            <Text style={{ color: colors.text, fontWeight: '700' }}>router.back 返回</Text>
          </Pressable>
        </View>
        <View style={[styles.code, { backgroundColor: colors.surfaceAlt }]}>
          <Text style={[styles.codeText, { color: colors.text }]}>
            {`router.push('/lesson/09_theming');\nrouter.back();\nrouter.replace('/');   // 替换当前页，不能返回`}
          </Text>
        </View>
      </Card>

      <Card title="路由速查">
        {[
          ['index.tsx', '/', '首页'],
          ['lesson/[slug].tsx', '/lesson/:slug', '课程详情（动态路由）'],
          ['_layout.tsx', '—', '布局文件，定义导航器'],
          ['(group)/xxx.tsx', '/xxx', '分组，括号不进入 URL'],
        ].map(([file, path, desc]) => (
          <View key={file} style={styles.ruleRow}>
            <Text style={[styles.ruleFile, { color: colors.primary }]}>{file}</Text>
            <Text style={[styles.rulePath, { color: colors.text }]}>{path}</Text>
            <Text style={[styles.ruleDesc, { color: colors.textSecondary }]}>{desc}</Text>
          </View>
        ))}
      </Card>
    </LessonLayout>
  );
}

const styles = StyleSheet.create({
  kvRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    gap: spacing.md,
  },
  k: {
    fontSize: fontSize.sm,
  },
  v: {
    fontSize: fontSize.sm,
    fontWeight: '600',
    flexShrink: 1,
  },
  tip: {
    fontSize: fontSize.xs,
    lineHeight: 18,
  },
  chips: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: spacing.sm,
  },
  chip: {
    paddingHorizontal: spacing.lg,
    paddingVertical: spacing.sm,
    borderRadius: radius.pill,
    overflow: 'hidden',
    fontWeight: '600',
    fontSize: fontSize.sm,
  },
  code: {
    borderRadius: radius.md,
    padding: spacing.md,
  },
  codeText: {
    fontSize: fontSize.xs,
    lineHeight: 20,
    fontFamily: 'monospace',
  },
  buttonRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: spacing.md,
  },
  actionButton: {
    paddingHorizontal: spacing.lg,
    paddingVertical: spacing.md,
    borderRadius: radius.md,
    minHeight: 44,
    justifyContent: 'center',
  },
  ruleRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
  },
  ruleFile: {
    width: 150,
    fontSize: fontSize.xs,
    fontFamily: 'monospace',
    fontWeight: '700',
  },
  rulePath: {
    width: 110,
    fontSize: fontSize.xs,
    fontFamily: 'monospace',
  },
  ruleDesc: {
    flex: 1,
    fontSize: fontSize.xs,
  },
});
