import type { ReactNode } from 'react';
import { StyleSheet, Text, View, type StyleProp, type ViewStyle } from 'react-native';

import { fontSize, radius, spacing, useTheme } from '@/theme';

type CardProps = {
  children: ReactNode;
  /** 可选的卡片标题 */
  title?: string;
  /** 可选的标题右侧说明文字 */
  hint?: string;
  style?: StyleProp<ViewStyle>;
};

/** 带边框和圆角的内容卡片，是课程示例里最常用的容器。 */
export function Card({ children, title, hint, style }: CardProps) {
  const { colors } = useTheme();

  return (
    <View
      style={[
        styles.card,
        { backgroundColor: colors.surface, borderColor: colors.border },
        style,
      ]}>
      {(title || hint) && (
        <View style={styles.header}>
          {title ? (
            <Text style={[styles.title, { color: colors.text }]}>{title}</Text>
          ) : (
            <View />
          )}
          {hint ? (
            <Text style={[styles.hint, { color: colors.textSecondary }]}>{hint}</Text>
          ) : null}
        </View>
      )}
      {children}
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    borderRadius: radius.lg,
    borderWidth: 1,
    padding: spacing.lg,
    gap: spacing.md,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: spacing.sm,
  },
  title: {
    fontSize: fontSize.md,
    fontWeight: '700',
    flexShrink: 1,
  },
  hint: {
    fontSize: fontSize.xs,
  },
});
