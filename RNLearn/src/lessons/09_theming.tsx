import { StyleSheet, Text, View, useColorScheme } from 'react-native';

import { Card } from '@/components/Card';
import { LessonLayout } from '@/components/LessonLayout';
import { findLesson } from '@/course/catalog';
import { fontSize, radius, spacing, useTheme, type AppColors } from '@/theme';

const lesson = findLesson('09_theming')!;

const SWATCHES: { key: keyof AppColors; label: string }[] = [
  { key: 'background', label: 'background' },
  { key: 'surface', label: 'surface' },
  { key: 'surfaceAlt', label: 'surfaceAlt' },
  { key: 'primary', label: 'primary' },
  { key: 'primarySoft', label: 'primarySoft' },
  { key: 'text', label: 'text' },
  { key: 'textSecondary', label: 'textSecondary' },
  { key: 'border', label: 'border' },
  { key: 'success', label: 'success' },
  { key: 'warning', label: 'warning' },
  { key: 'danger', label: 'danger' },
];

/**
 * 第 09 课：主题与深色模式
 *
 * 主题 = 一套设计令牌（颜色、间距、圆角…）+ 一个 Context。
 * - 根布局的 <ThemeProvider> 读取系统深色模式，算出当前配色
 * - 任意组件通过 useTheme() 拿到 colors，而不是把颜色写死
 * - 切换系统深色模式（模拟器菜单或浏览器外观设置）即可看到本页变色
 */
export default function ThemingLesson() {
  const { colors, scheme, isDark } = useTheme();
  const systemScheme = useColorScheme();

  return (
    <LessonLayout lesson={lesson}>
      <Card title="当前主题" hint="跟随系统外观">
        <View style={styles.kvRow}>
          <Text style={[styles.k, { color: colors.textSecondary }]}>系统 useColorScheme()</Text>
          <Text style={[styles.v, { color: colors.text }]}>{systemScheme ?? 'light'}</Text>
        </View>
        <View style={styles.kvRow}>
          <Text style={[styles.k, { color: colors.textSecondary }]}>课程主题 scheme</Text>
          <Text style={[styles.v, { color: colors.text }]}>{scheme}</Text>
        </View>
        <View style={styles.kvRow}>
          <Text style={[styles.k, { color: colors.textSecondary }]}>isDark</Text>
          <Text style={[styles.v, { color: colors.text }]}>{String(isDark)}</Text>
        </View>
        <Text style={[styles.tip, { color: colors.textSecondary }]}>
          试着切换系统的浅色 / 深色模式，或者刷新浏览器、改变系统的外观设置，
          这里的值以及整个页面的配色都会跟着变。
        </Text>
      </Card>

      <Card title="当前配色板" hint="来自 src/theme/palette.ts">
        <View style={styles.grid}>
          {SWATCHES.map(({ key, label }) => (
            <View key={key} style={styles.swatchItem}>
              <View
                style={[
                  styles.swatch,
                  { backgroundColor: colors[key], borderColor: colors.border },
                ]}
              />
              <Text style={[styles.swatchLabel, { color: colors.text }]}>{label}</Text>
              <Text style={[styles.swatchValue, { color: colors.textSecondary }]}>
                {colors[key]}
              </Text>
            </View>
          ))}
        </View>
      </Card>

      <Card title="为什么用 Context，而不是全局变量？">
        <Text style={[styles.bullet, { color: colors.text }]}>
          • 全局变量变了，React 不会重新渲染组件；Context 变了，用到的组件会自动刷新。
        </Text>
        <Text style={[styles.bullet, { color: colors.text }]}>
          • 组件只依赖“颜色语义”（primary、danger），换主题不用改组件代码。
        </Text>
        <Text style={[styles.bullet, { color: colors.text }]}>
          • 除了颜色，间距、圆角、字号也放在同一份令牌里，风格更统一。
        </Text>
        <View style={[styles.code, { backgroundColor: colors.surfaceAlt }]}>
          <Text style={[styles.codeText, { color: colors.text }]}>
            {`const { colors } = useTheme();\n<Text style={{ color: colors.text }}>你好</Text>`}
          </Text>
        </View>
      </Card>
    </LessonLayout>
  );
}

const styles = StyleSheet.create({
  kvRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    gap: spacing.sm,
  },
  k: {
    fontSize: fontSize.sm,
  },
  v: {
    fontSize: fontSize.sm,
    fontWeight: '600',
  },
  tip: {
    fontSize: fontSize.xs,
    lineHeight: 18,
  },
  grid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: spacing.md,
  },
  swatchItem: {
    width: '22%',
    minWidth: 72,
    gap: 4,
  },
  swatch: {
    height: 44,
    borderRadius: radius.sm,
    borderWidth: 1,
  },
  swatchLabel: {
    fontSize: fontSize.xs,
    fontWeight: '600',
  },
  swatchValue: {
    fontSize: 10,
  },
  bullet: {
    fontSize: fontSize.md,
    lineHeight: 24,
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
});
