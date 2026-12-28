import { useState } from 'react';
import { StyleSheet, Text, View } from 'react-native';

import { AppButton } from '@/components/AppButton';
import { Card } from '@/components/Card';
import { LessonLayout } from '@/components/LessonLayout';
import { findLesson } from '@/course/catalog';
import { addTodo, countActive, toggleTodo, type Todo } from '@/course/todoStore';
import { fontSize, radius, spacing, useTheme } from '@/theme';

const lesson = findLesson('13_testing_and_shipping')!;

/**
 * 第 13 课：测试、调试与发布
 *
 * 这一课不再堆新组件，而是把工程“做完整”：
 * 1. 给纯函数写单元测试（src/course/__tests__/todoStore.test.ts）
 * 2. 用交互式小框体验一下被测试的逻辑
 * 3. 了解调试与打包发布的基本命令
 */
export default function TestingAndShippingLesson() {
  const { colors } = useTheme();
  const [todos, setTodos] = useState<Todo[]>([
    { id: 'demo-1', title: '读第 13 课', done: false, createdAt: 0 },
  ]);
  const [draft, setDraft] = useState('');

  const runAdd = () => {
    setTodos((prev) => addTodo(prev, draft, Date.now()));
    setDraft('');
  };

  return (
    <LessonLayout lesson={lesson}>
      <Card title="被测试的逻辑：todoStore" hint="纯函数，输入 → 输出">
        <View style={styles.row}>
          <AppButton
            label="addTodo 增加一条"
            variant="secondary"
            onPress={runAdd}
            style={styles.flex}
          />
          <AppButton
            label="toggleTodo 切换第一条"
            variant="secondary"
            onPress={() =>
              setTodos((prev) => (prev[0] ? toggleTodo(prev, prev[0].id) : prev))
            }
            style={styles.flex}
          />
        </View>
        <View style={[styles.preview, { backgroundColor: colors.surfaceAlt }]}>
          <Text style={{ color: colors.text, fontWeight: '700' }}>
            当前共 {todos.length} 条，未完成 {countActive(todos)} 条
          </Text>
          {todos.map((todo) => (
            <Text key={todo.id} style={{ color: colors.textSecondary, fontSize: fontSize.sm }}>
              {todo.done ? '☑' : '☐'} {todo.title}
            </Text>
          ))}
        </View>
        <Text style={[styles.tip, { color: colors.textSecondary }]}>
          这里的每个操作背后都是 todoStore 里的函数；
          官方的单元测试文件在 src/course/__tests__/todoStore.test.ts，
          运行 npm test 就能看到它们全部通过。
        </Text>
      </Card>

      <Card title="测试怎么写" hint="Jest + Testing Library">
        <View style={[styles.code, { backgroundColor: colors.surfaceAlt }]}>
          <Text style={[styles.codeText, { color: colors.text }]}>
            {`import { addTodo } from '@/course/todoStore';\n\ntest('空标题不会新增', () => {\n  expect(addTodo([], '   ')).toHaveLength(0);\n});`}
          </Text>
        </View>
        <Text style={[styles.bullet, { color: colors.text }]}>
          • 纯函数测试：不渲染界面，直接断言输入和输出，跑得最快。
        </Text>
        <Text style={[styles.bullet, { color: colors.text }]}>
          • 组件测试：用 @testing-library/react-native 渲染组件，
          通过 getByText / fireEvent 模拟用户操作。
        </Text>
        <Text style={[styles.bullet, { color: colors.text }]}>
          • 命令：npm test（全部测试）、npm run typecheck（类型检查）。
        </Text>
      </Card>

      <Card title="调试的常用手段">
        <Text style={[styles.bullet, { color: colors.text }]}>
          • console.log / console.warn：最快，但记得事后清理。
        </Text>
        <Text style={[styles.bullet, { color: colors.text }]}>
          • React Native DevTools：在终端按 j 打开，可以看组件树、改状态、看网络。
        </Text>
        <Text style={[styles.bullet, { color: colors.text }]}>
          • 黄色警告不要忽略：组件卸载后 setState、列表缺少 key 都会在这里提示。
        </Text>
        <Text style={[styles.bullet, { color: colors.text }]}>
          • 出错时先看堆栈的第一行，它指向真正出问题的文件与行号。
        </Text>
      </Card>

      <Card title="发布前检查清单">
        <Text style={[styles.bullet, { color: colors.text }]}>
          • npm run typecheck 通过，npm test 通过。
        </Text>
        <Text style={[styles.bullet, { color: colors.text }]}>
          • 真机（不是模拟器）上完整走一遍主流程。
        </Text>
        <Text style={[styles.bullet, { color: colors.text }]}>
          • 去掉调试日志，检查图标、应用名、版本号。
        </Text>
        <Text style={[styles.bullet, { color: colors.text }]}>
          • 使用 EAS Build 在云端构建安装包：
          npx eas-cli@latest build --platform android / ios。
        </Text>
        <Text style={[styles.bullet, { color: colors.text }]}>
          • 也可以先用 npm run web 导出网页版本，快速分享给朋友试玩。
        </Text>
      </Card>
    </LessonLayout>
  );
}

const styles = StyleSheet.create({
  row: {
    flexDirection: 'row',
    gap: spacing.md,
  },
  flex: {
    flex: 1,
  },
  preview: {
    borderRadius: radius.md,
    padding: spacing.md,
    gap: spacing.xs,
  },
  tip: {
    fontSize: fontSize.xs,
    lineHeight: 18,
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
