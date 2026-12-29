import { Platform, StyleSheet, Text, View } from "react-native";

import { Card } from "@/components/Card";
import { LessonLayout } from "@/components/LessonLayout";
import { findLesson } from "@/course/catalog";
import { fontSize, spacing, useTheme } from "@/theme";

const lesson = findLesson("00_hello_world")!;

/**
 * 第 00 课：Hello World
 *
 * 这一课只做三件事：
 * 1. 在屏幕上显示一段文字（Text）；
 * 2. 用 View 把内容装进卡片里；
 * 3. 看看当前运行在哪个平台上（Platform）。
 *
 * 试着改一改下面的 greeting 文字并保存，模拟器/浏览器会自动刷新（Fast Refresh）。
 */
export default function HelloWorldLesson() {
  const { colors } = useTheme();
  const greeting = "你好，React Native！11";

  return (
    <LessonLayout lesson={lesson}>
      <Card title="我的第一个屏幕">
        {/* Text 是 RN 里唯一能显示文字的组件，文字必须放在 Text 里面 */}
        <Text style={[styles.greeting, { color: colors.text }]}>
          {greeting}
        </Text>
        <Text style={[styles.note, { color: colors.textSecondary }]}>
          这段文字来自 src/lessons/00_hello_world.tsx，改完保存即可看到变化。222
        </Text>
      </Card>

      <Card title="当前运行环境" hint="来自 Platform API">
        <View style={styles.row}>
          <Text style={[styles.key, { color: colors.textSecondary }]}>
            平台
          </Text>
          <Text style={[styles.value, { color: colors.text }]}>
            {Platform.OS}
          </Text>
        </View>
        <View style={styles.row}>
          <Text style={[styles.key, { color: colors.textSecondary }]}>
            版本
          </Text>
          <Text style={[styles.value, { color: colors.text }]}>
            {String(Platform.Version)}
          </Text>
        </View>
        <View style={styles.row}>
          <Text style={[styles.key, { color: colors.textSecondary }]}>
            是否 Web
          </Text>
          <Text style={[styles.value, { color: colors.text }]}>
            {Platform.OS === "web" ? "是" : "否"}
          </Text>
        </View>
      </Card>

      <Card title="本课要点">
        <Text style={[styles.bullet, { color: colors.text }]}>
          • 一个屏幕就是一个 React 组件，返回一段 JSX。
        </Text>
        <Text style={[styles.bullet, { color: colors.text }]}>
          • RN 没有 HTML 标签，用 View 当容器、Text 显示文字。
        </Text>
        <Text style={[styles.bullet, { color: colors.text }]}>
          • 样式写在 StyleSheet.create 里，通过 style 属性传入。
        </Text>
      </Card>

      <Card
        title="测试"
        style={{
          borderColor: colors.danger,
          borderWidth: 5,
          shadowColor: "yellow",
          shadowOffset: { width: 0, height: 4 },
          shadowOpacity: 0.3,
          shadowRadius: 4,
        }}
      >
        <View style={styles.bottom}>
          <Text style={[styles.key, { color: colors.textSecondary }]}>
            测试按钮
          </Text>
          <Text style={[styles.value, { color: colors.primary }]}>点击我</Text>
        </View>
        <View style={styles.bottom}>
          <Text style={[styles.key, { color: colors.textSecondary }]}>
            测试按钮
          </Text>
          <Text style={[styles.value, { color: colors.primary }]}>点击我</Text>
        </View>
      </Card>
    </LessonLayout>
  );
}

const styles = StyleSheet.create({
  greeting: {
    fontSize: fontSize.xl,
    fontWeight: "800",
  },
  note: {
    fontSize: fontSize.sm,
    lineHeight: 20,
  },
  row: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingVertical: spacing.xs,
  },
  key: {
    fontSize: fontSize.md,
  },
  value: {
    fontSize: fontSize.md,
    fontWeight: "600",
  },
  bullet: {
    fontSize: fontSize.md,
    lineHeight: 24,
  },
  bottom: {
    flexDirection: "column",
    justifyContent: "space-between",
    alignItems: "flex-start",
    paddingVertical: 10,
    //paddingHorizontal: spacing.sm,
  },
});
