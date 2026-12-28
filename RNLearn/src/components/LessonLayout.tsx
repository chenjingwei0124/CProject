import { Link } from 'expo-router';
import type { ReactNode } from 'react';
import { StyleSheet, Text, View } from 'react-native';

import { getNeighbors, type LessonMeta } from '@/course/catalog';
import { fontSize, radius, spacing, useTheme } from '@/theme';
import { Screen } from './Screen';

type LessonLayoutProps = {
  lesson: LessonMeta;
  children: ReactNode;
};

/**
 * 每一课的外壳：课号与阶段、标题、简介、要点标签、正文示例、
 * 以及底部的“上一课 / 下一课”导航。
 */
export function LessonLayout({ lesson, children }: LessonLayoutProps) {
  const { colors } = useTheme();
  const { prev, next } = getNeighbors(lesson.slug);

  return (
    <Screen>
      <View style={styles.header}>
        <Text style={[styles.kicker, { color: colors.primary }]}>
          {`第 ${lesson.id} 课 · ${lesson.stage}`}
        </Text>
        <Text style={[styles.title, { color: colors.text }]}>{lesson.title}</Text>
        <Text style={[styles.summary, { color: colors.textSecondary }]}>
          {lesson.summary}
        </Text>
        <View style={styles.chips}>
          {lesson.concepts.map((concept) => (
            <View
              key={concept}
              style={[styles.chip, { backgroundColor: colors.primarySoft }]}>
              <Text style={[styles.chipText, { color: colors.primary }]}>
                {concept}
              </Text>
            </View>
          ))}
        </View>
      </View>

      <View style={styles.body}>{children}</View>

      <View style={[styles.nav, { borderTopColor: colors.border }]}>
        {prev ? (
          <Link
            href={{ pathname: '/lesson/[slug]', params: { slug: prev.slug } }}
            style={[styles.navLink, { color: colors.primary }]}>
            {`← 第 ${prev.id} 课`}
          </Link>
        ) : (
          <View />
        )}
        {next ? (
          <Link
            href={{ pathname: '/lesson/[slug]', params: { slug: next.slug } }}
            style={[styles.navLink, { color: colors.primary }]}>
            {`第 ${next.id} 课 →`}
          </Link>
        ) : (
          <Link href="/" style={[styles.navLink, { color: colors.primary }]}>
            回到首页
          </Link>
        )}
      </View>
    </Screen>
  );
}

const styles = StyleSheet.create({
  header: {
    gap: spacing.sm,
    paddingTop: spacing.sm,
  },
  kicker: {
    fontSize: fontSize.sm,
    fontWeight: '700',
    letterSpacing: 0.5,
  },
  title: {
    fontSize: fontSize.xl,
    fontWeight: '800',
  },
  summary: {
    fontSize: fontSize.md,
    lineHeight: 24,
  },
  chips: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: spacing.sm,
    marginTop: spacing.xs,
  },
  chip: {
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.xs,
    borderRadius: radius.pill,
  },
  chipText: {
    fontSize: fontSize.xs,
    fontWeight: '600',
  },
  body: {
    gap: spacing.lg,
  },
  nav: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    borderTopWidth: StyleSheet.hairlineWidth,
    paddingTop: spacing.lg,
    marginTop: spacing.sm,
  },
  navLink: {
    fontSize: fontSize.md,
    fontWeight: '600',
    paddingVertical: spacing.sm,
  },
});
