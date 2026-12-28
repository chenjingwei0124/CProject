import { useState } from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';

import { AppButton } from '@/components/AppButton';
import { Card } from '@/components/Card';
import { LessonLayout } from '@/components/LessonLayout';
import { findLesson } from '@/course/catalog';
import { fontSize, radius, spacing, useTheme } from '@/theme';

const lesson = findLesson('02_state_and_events')!;

/**
 * 第 02 课：交互、状态与事件
 *
 * - Pressable：RN 推荐的点击组件，onPress 在点击时触发
 * - useState：当数据变化后，需要让界面跟着更新时使用
 * - 状态不可直接改：要用 setState 传入新值，React 才会重新渲染
 */
export default function StateAndEventsLesson() {
  const { colors } = useTheme();
  const [count, setCount] = useState(0);
  const [liked, setLiked] = useState(false);

  return (
    <LessonLayout lesson={lesson}>
      <Card title="按钮与计数器" hint="useState + Pressable">
        <Text style={[styles.counter, { color: colors.text }]}>{count}</Text>
        <View style={styles.buttonRow}>
          <AppButton
            label="加一"
            onPress={() => setCount((value) => value + 1)}
            style={styles.flexButton}
          />
          <AppButton
            label="减一"
            variant="secondary"
            onPress={() => setCount((value) => value - 1)}
            style={styles.flexButton}
          />
        </View>
        <AppButton label="归零" variant="danger" onPress={() => setCount(0)} />
        <Text style={[styles.tip, { color: colors.textSecondary }]}>
          {'注意：setCount(count + 1) 在连续调用时会读到旧值，所以推荐用函数式更新 setCount((value) => value + 1)。'}
        </Text>
      </Card>

      <Card title="自定义 Pressable：切换喜欢" hint="pressed 状态">
        <Pressable
          accessibilityRole="button"
          accessibilityState={{ selected: liked }}
          onPress={() => setLiked((value) => !value)}
          style={({ pressed }) => [
            styles.likeBox,
            {
              backgroundColor: liked ? colors.dangerSoft : colors.surfaceAlt,
              borderColor: liked ? colors.danger : colors.border,
              opacity: pressed ? 0.75 : 1,
            },
          ]}>
          <Text style={[styles.heart, { color: liked ? colors.danger : colors.textSecondary }]}>
            {liked ? '♥' : '♡'}
          </Text>
          <Text style={[styles.likeLabel, { color: colors.text }]}>
            {liked ? '已喜欢，再点一下取消' : '点一下表示喜欢'}
          </Text>
        </Pressable>
        <Text style={[styles.tip, { color: colors.textSecondary }]}>
          Pressable 的 style 可以是函数，会收到 {'{ pressed }'}
          ，用来做按下反馈——这是替代 TouchableOpacity 的现代写法。
        </Text>
      </Card>

      <Card title="条件渲染：根据状态显示不同内容">
        {count === 0 ? (
          <Text style={{ color: colors.textSecondary }}>当前计数为 0，还没开始呢。</Text>
        ) : count > 0 ? (
          <Text style={{ color: colors.success, fontWeight: '600' }}>
            正整数：已经加了 {count} 次。
          </Text>
        ) : (
          <Text style={{ color: colors.warning, fontWeight: '600' }}>
            负整数：比初始值小了 {Math.abs(count)}。
          </Text>
        )}
        {count >= 5 && (
          <View style={[styles.banner, { backgroundColor: colors.successSoft }]}>
            <Text style={{ color: colors.success, fontSize: fontSize.sm }}>
              计数达到 5 了！&& 是条件渲染的简写，成立才渲染右边。
            </Text>
          </View>
        )}
      </Card>
    </LessonLayout>
  );
}

const styles = StyleSheet.create({
  counter: {
    fontSize: fontSize.xxl,
    fontWeight: '800',
    textAlign: 'center',
    paddingVertical: spacing.sm,
  },
  buttonRow: {
    flexDirection: 'row',
    gap: spacing.md,
  },
  flexButton: {
    flex: 1,
  },
  tip: {
    fontSize: fontSize.xs,
    lineHeight: 18,
  },
  likeBox: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.md,
    borderWidth: 1,
    borderRadius: radius.md,
    padding: spacing.lg,
  },
  heart: {
    fontSize: 28,
  },
  likeLabel: {
    fontSize: fontSize.md,
    fontWeight: '600',
  },
  banner: {
    borderRadius: radius.sm,
    padding: spacing.md,
  },
});
