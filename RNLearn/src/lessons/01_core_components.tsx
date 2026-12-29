import { Image, StyleSheet, Text, View } from "react-native";

import { Card } from "@/components/Card";
import { LessonLayout } from "@/components/LessonLayout";
import { findLesson } from "@/course/catalog";
import { fontSize, radius, spacing, useTheme } from "@/theme";

const lesson = findLesson("01_core_components")!;

/**
 * 第 01 课：核心组件与样式
 *
 * 认识 RN 最基础的四个组件：
 * - View：容器，对应 Web 的 div
 * - Text：文字，对应 Web 的 span/p
 * - Image：图片，对应 Web 的 img
 * - ScrollView：可滚动容器（本页外层已经用了）
 *
 * 重点体会 Flex 布局：RN 默认主轴是“竖直方向”，和 Web 的 flex-direction: row 不同。
 */
export default function CoreComponentsLesson() {
  const { colors } = useTheme();

  return (
    <LessonLayout lesson={lesson}>
      <Card title="View：一切布局的基石">
        <Text style={[styles.paragraph, { color: colors.textSecondary }]}>
          View 支持 padding、margin、borderRadius、backgroundColor 等样式，
          但不支持 CSS 里的 width: 50% 之外的许多 Web 特性。默认 flexDirection
          是 column。
        </Text>
        <View style={[styles.boxRow, { backgroundColor: colors.surfaceAlt }]}>
          <View style={[styles.box, { backgroundColor: colors.primary }]}>
            <Text style={styles.boxText}>flex: 1</Text>
          </View>
          <View style={[styles.box, { backgroundColor: colors.success }]}>
            <Text style={styles.boxText}>flex: 2</Text>
          </View>
        </View>
        <Text style={[styles.caption, { color: colors.textSecondary }]}>
          row 方向：两个盒子按 1 : 2 分配剩余宽度，gap 控制间距。
        </Text>
      </Card>

      <Card title="Text：文字与排版">
        <Text
          style={{
            color: colors.text,
            fontSize: fontSize.lg,
            fontWeight: "700",
          }}
        >
          一级标题样式
        </Text>
        <Text style={{ color: colors.text, fontSize: fontSize.md }}>
          正文样式：普通文字，行高 24，阅读更舒服。
        </Text>
        <Text style={{ color: colors.textSecondary, fontSize: fontSize.xs }}>
          辅助说明：更小、颜色更浅。
        </Text>
        <Text
          style={{
            color: colors.primary,
            fontSize: fontSize.md,
            fontWeight: "600",
          }}
          numberOfLines={1}
        >
          超长文本会被 numberOfLines=1
          截断为省略号，这一行写得很长很长很长很长很长很长很长
        </Text>
        <Text style={{ color: colors.text, fontSize: fontSize.md }}>
          嵌套的
          <Text style={{ fontWeight: "800", color: colors.primary }}>
            粗体强调
          </Text>
          ：Text 可以嵌套 Text。
        </Text>
      </Card>

      <Card title="Image：本地图片与网络图片">
        <View style={styles.imageRow}>
          {/* 本地图片用 require，路径相对于本文件 */}
          <Image
            source={require("@/assets/images/react-logo.png")}
            style={styles.logo}
            resizeMode="contain"
          />
          <View style={styles.imageText}>
            <Text style={{ color: colors.text, fontWeight: "600" }}>
              require 引入本地图片
            </Text>
            <Text
              style={{ color: colors.textSecondary, fontSize: fontSize.sm }}
            >
              RN 的 Image 必须显式指定宽高，或用 flex 撑开，否则默认尺寸为 0。
            </Text>
          </View>
        </View>
      </Card>

      <Card title="StyleSheet：把样式集中管理">
        <Text style={[styles.paragraph, { color: colors.textSecondary }]}>
          styles 对象写在文件底部，通过 styles.xxx 引用。
          {"\n"}
          需要动态样式时，用数组形式 [styles.a, 动态样式对象] 覆盖。
        </Text>
        <View style={[styles.pillRow]}>
          <View style={[styles.pill, { backgroundColor: colors.primarySoft }]}>
            <Text style={{ color: colors.primary, fontSize: fontSize.sm }}>
              圆角
            </Text>
          </View>
          <View style={[styles.pill, { backgroundColor: colors.successSoft }]}>
            <Text style={{ color: colors.success, fontSize: fontSize.sm }}>
              间距
            </Text>
          </View>
          <View style={[styles.pill, { backgroundColor: colors.warningSoft }]}>
            <Text style={{ color: colors.warning, fontSize: fontSize.sm }}>
              配色
            </Text>
          </View>
        </View>
      </Card>
    </LessonLayout>
  );
}

const styles = StyleSheet.create({
  paragraph: {
    fontSize: fontSize.md,
    lineHeight: 24,
  },
  boxRow: {
    flexDirection: "row",
    gap: spacing.md,
    padding: spacing.md,
    borderRadius: radius.md,
  },
  box: {
    flex: 1,
    height: 56,
    borderRadius: radius.sm,
    alignItems: "center",
    justifyContent: "center",
  },
  boxText: {
    color: "#FFFFFF",
    fontWeight: "700",
  },
  caption: {
    fontSize: fontSize.xs,
  },
  imageRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: spacing.lg,
  },
  logo: {
    width: 72,
    height: 72,
  },
  imageText: {
    flex: 1,
    gap: spacing.xs,
  },
  pillRow: {
    flexDirection: "row",
    gap: spacing.sm,
    flexWrap: "wrap",
  },
  pill: {
    paddingHorizontal: spacing.lg,
    paddingVertical: spacing.sm,
    borderRadius: radius.pill,
  },
});
