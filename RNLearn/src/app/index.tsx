import { Link } from 'expo-router';
import { Pressable, StyleSheet, Text, View } from 'react-native';

import { Screen } from '@/components/Screen';
import { STAGES, lessons } from '@/course/catalog';
import { fontSize, radius, spacing, useTheme } from '@/theme';

/**
 * 首页：按“基础篇 / 进阶篇 / 综合篇”分组展示全部课程。
 * 点击任意课程会进入 /lesson/<slug> 对应的页面。
 */
export default function HomeScreen() {
  const { colors } = useTheme();

  return (
    <Screen>
      <View style={styles.hero}>
        <Text style={[styles.title, { color: colors.text }]}>RNLearn</Text>
        <Text style={[styles.subtitle, { color: colors.textSecondary }]}>
          React Native + Expo 中文实践课程{'\n'}每一课都可以直接运行、直接改。
        </Text>
      </View>

      {STAGES.map((stage) => {
        const stageLessons = lessons.filter((lesson) => lesson.stage === stage);
        return (
          <View key={stage} style={styles.section}>
            <Text style={[styles.stage, { color: colors.textSecondary }]}>{stage}</Text>
            {stageLessons.map((lesson) => (
              <Link
                key={lesson.slug}
                href={{ pathname: '/lesson/[slug]', params: { slug: lesson.slug } }}
                asChild>
                <Pressable
                  accessibilityRole="link"
                  style={({ pressed }) => [
                    styles.item,
                    {
                      backgroundColor: pressed ? colors.primarySoft : colors.surface,
                      borderColor: colors.border,
                    },
                  ]}>
                  <View
                    style={[styles.badge, { backgroundColor: colors.primarySoft }]}>
                    <Text style={[styles.badgeText, { color: colors.primary }]}>
                      {lesson.id}
                    </Text>
                  </View>
                  <View style={styles.itemBody}>
                    <Text style={[styles.itemTitle, { color: colors.text }]}>
                      {lesson.title}
                    </Text>
                    <Text
                      numberOfLines={2}
                      style={[styles.itemSummary, { color: colors.textSecondary }]}>
                      {lesson.summary}
                    </Text>
                  </View>
                  <Text style={[styles.arrow, { color: colors.textSecondary }]}>›</Text>
                </Pressable>
              </Link>
            ))}
          </View>
        );
      })}
    </Screen>
  );
}

const styles = StyleSheet.create({
  hero: {
    gap: spacing.sm,
    paddingTop: spacing.md,
    paddingBottom: spacing.sm,
  },
  title: {
    fontSize: fontSize.xxl,
    fontWeight: '800',
  },
  subtitle: {
    fontSize: fontSize.md,
    lineHeight: 24,
  },
  section: {
    gap: spacing.sm,
  },
  stage: {
    fontSize: fontSize.sm,
    fontWeight: '700',
    letterSpacing: 1,
    marginTop: spacing.sm,
  },
  item: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.md,
    borderRadius: radius.lg,
    borderWidth: 1,
    padding: spacing.md,
  },
  badge: {
    width: 40,
    height: 40,
    borderRadius: radius.md,
    alignItems: 'center',
    justifyContent: 'center',
  },
  badgeText: {
    fontSize: fontSize.md,
    fontWeight: '800',
  },
  itemBody: {
    flex: 1,
    gap: 2,
  },
  itemTitle: {
    fontSize: fontSize.md,
    fontWeight: '700',
  },
  itemSummary: {
    fontSize: fontSize.xs,
    lineHeight: 18,
  },
  arrow: {
    fontSize: 24,
    fontWeight: '300',
  },
});
