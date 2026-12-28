import { useEffect, useRef, useState } from 'react';
import {
  Animated,
  Easing,
  StyleSheet,
  Text,
  View,
} from 'react-native';

import { AppButton } from '@/components/AppButton';
import { Card } from '@/components/Card';
import { LessonLayout } from '@/components/LessonLayout';
import { findLesson } from '@/course/catalog';
import { fontSize, radius, spacing, useTheme } from '@/theme';

const lesson = findLesson('10_animation')!;

/**
 * 第 10 课：动画基础
 *
 * RN 内置的 Animated API 只需要三步：
 * 1. 创建 Animated.Value（通常是 0 到 1 之间的进度值）
 * 2. 用 Animated.timing 等方法定义“怎么变”
 * 3. 用 interpolate 把进度映射成 opacity、transform 等样式
 *
 * useNativeDriver: true 时动画在原生线程执行，性能更好，
 * 但它只支持 opacity、transform 这类非布局属性。
 */
export default function AnimationLesson() {
  const { colors } = useTheme();

  /* ---------- 1. 淡入淡出 + 位移动画 ---------- */
  const [visible, setVisible] = useState(true);
  const progress = useRef(new Animated.Value(1)).current;

  const toggleVisible = () => {
    const toValue = visible ? 0 : 1;
    setVisible((value) => !value);
    Animated.timing(progress, {
      toValue,
      duration: 350,
      easing: Easing.out(Easing.cubic),
      useNativeDriver: true,
    }).start();
  };

  const translateY = progress.interpolate({
    inputRange: [0, 1],
    outputRange: [24, 0],
  });

  /* ---------- 2. 循环动画 ---------- */
  const spin = useRef(new Animated.Value(0)).current;
  const [spinning, setSpinning] = useState(false);
  const loopRef = useRef<Animated.CompositeAnimation | null>(null);

  const startSpin = () => {
    spin.setValue(0);
    setSpinning(true);
    loopRef.current = Animated.loop(
      Animated.timing(spin, {
        toValue: 1,
        duration: 1200,
        easing: Easing.linear,
        useNativeDriver: true,
      }),
    );
    loopRef.current.start();
  };

  const stopSpin = () => {
    loopRef.current?.stop();
    setSpinning(false);
  };

  useEffect(() => {
    // 组件卸载时停止动画，避免在已卸载组件上继续跑
    return () => loopRef.current?.stop();
  }, []);

  const rotate = spin.interpolate({
    inputRange: [0, 1],
    outputRange: ['0deg', '360deg'],
  });

  return (
    <LessonLayout lesson={lesson}>
      <Card title="淡入淡出 + 上移" hint="Animated.timing">
        <View style={styles.stage}>
          <Animated.View
            style={[
              styles.box,
              {
                backgroundColor: colors.primary,
                opacity: progress,
                transform: [{ translateY }],
              },
            ]}>
            <Text style={styles.boxText}>你好</Text>
          </Animated.View>
        </View>
        <AppButton
          label={visible ? '淡出并隐藏' : '淡入并显示'}
          onPress={toggleVisible}
        />
        <View style={[styles.code, { backgroundColor: colors.surfaceAlt }]}>
          <Text style={[styles.codeText, { color: colors.text }]}>
            {`Animated.timing(progress, {\n  toValue: 0, duration: 350,\n  useNativeDriver: true,\n}).start();`}
          </Text>
        </View>
      </Card>

      <Card title="循环旋转" hint="Animated.loop">
        <View style={styles.stage}>
          <Animated.View
            style={[
              styles.spinner,
              {
                backgroundColor: colors.success,
                transform: [{ rotate }],
              },
            ]}>
            <View style={[styles.dot, { backgroundColor: colors.surface }]} />
          </Animated.View>
        </View>
        <AppButton
          label={spinning ? '停止旋转' : '开始旋转'}
          variant={spinning ? 'danger' : 'primary'}
          onPress={spinning ? stopSpin : startSpin}
        />
      </Card>

      <Card title="本课要点">
        <Text style={[styles.bullet, { color: colors.text }]}>
          • Animated.Value 是动画的“进度”，用 useRef 保存，避免每次渲染重建。
        </Text>
        <Text style={[styles.bullet, { color: colors.text }]}>
          • interpolate 把 0~1 的进度映射为透明度、位移或旋转角度。
        </Text>
        <Text style={[styles.bullet, { color: colors.text }]}>
          • 只有 opacity 和 transform 支持 useNativeDriver: true；
          想动画 width / height 需要设成 false。
        </Text>
        <Text style={[styles.bullet, { color: colors.text }]}>
          • 更复杂的动画可以用 react-native-reanimated（工程里已装好），
          第 12 课的综合项目会用到。
        </Text>
      </Card>
    </LessonLayout>
  );
}

const styles = StyleSheet.create({
  stage: {
    height: 120,
    alignItems: 'center',
    justifyContent: 'center',
  },
  box: {
    width: 96,
    height: 72,
    borderRadius: radius.md,
    alignItems: 'center',
    justifyContent: 'center',
  },
  boxText: {
    color: '#FFFFFF',
    fontSize: fontSize.lg,
    fontWeight: '800',
  },
  spinner: {
    width: 64,
    height: 64,
    borderRadius: 32,
    alignItems: 'flex-start',
    justifyContent: 'center',
    paddingLeft: 8,
  },
  dot: {
    width: 12,
    height: 12,
    borderRadius: 6,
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
  bullet: {
    fontSize: fontSize.md,
    lineHeight: 24,
  },
});
