import { useEffect, useMemo, useReducer, useRef, useState } from 'react';
import { StyleSheet, Text, TextInput, View } from 'react-native';

import { AppButton } from '@/components/AppButton';
import { Card } from '@/components/Card';
import { LessonLayout } from '@/components/LessonLayout';
import { findLesson } from '@/course/catalog';
import { fontSize, radius, spacing, useTheme } from '@/theme';

const lesson = findLesson('07_hooks_deep_dive')!;

/* ------------------------------------------------------------------ */
/* 1. useReducer：把复杂的状态变化收敛到一个 reducer 函数里            */
/* ------------------------------------------------------------------ */

type TodoState = { items: { id: number; text: string; done: boolean }[] };

type TodoAction =
  | { type: 'add'; text: string }
  | { type: 'toggle'; id: number }
  | { type: 'clearCompleted' };

function todoReducer(state: TodoState, action: TodoAction): TodoState {
  switch (action.type) {
    case 'add':
      return {
        items: [
          ...state.items,
          { id: Date.now(), text: action.text.trim(), done: false },
        ],
      };
    case 'toggle':
      return {
        items: state.items.map((item) =>
          item.id === action.id ? { ...item, done: !item.done } : item,
        ),
      };
    case 'clearCompleted':
      return { items: state.items.filter((item) => !item.done) };
  }
}

const initialTodos: TodoState = { items: [] };

/* ------------------------------------------------------------------ */
/* 2. 自定义 Hook：把“防抖”逻辑抽出来复用                              */
/* ------------------------------------------------------------------ */

/** 返回 value 在延迟 delay 毫秒后的稳定值。 */
function useDebouncedValue<T>(value: T, delay = 300): T {
  const [debounced, setDebounced] = useState(value);
  useEffect(() => {
    const timer = setTimeout(() => setDebounced(value), delay);
    return () => clearTimeout(timer);
  }, [value, delay]);
  return debounced;
}

/**
 * 第 07 课：Hooks 进阶
 *
 * 这一课把四个进阶 Hook 放在一起对比：
 * - useReducer：多个相关状态一起变，用 action 描述“发生了什么”
 * - useMemo：计算代价高时缓存结果
 * - useCallback：缓存函数引用，避免子组件无谓重渲染
 * - useRef：存一个不触发渲染的可变值，或拿到 DOM/组件的引用
 */
export default function HooksDeepDiveLesson() {
  const { colors } = useTheme();

  /* useReducer 演示 */
  const [state, dispatch] = useReducer(todoReducer, initialTodos);
  const [draft, setDraft] = useState('');
  const remaining = state.items.filter((item) => !item.done).length;

  /* useMemo 演示 */
  const [keyword, setKeyword] = useState('');
  const [number, setNumber] = useState(1);
  const debouncedKeyword = useDebouncedValue(keyword, 300);
  const visibleTodos = useMemo(
    () => state.items.filter((item) => item.text.includes(debouncedKeyword)),
    [state.items, debouncedKeyword],
  );

  /* useRef 演示 */
  const renderCount = useRef(0);
  useEffect(() => {
    renderCount.current += 1;
  });

  const addTodo = () => {
    if (!draft.trim()) return;
    dispatch({ type: 'add', text: draft });
    setDraft('');
  };

  return (
    <LessonLayout lesson={lesson}>
      <Card title="useReducer：待办状态机" hint={`还有 ${remaining} 项未完成`}>
        <View style={styles.inputRow}>
          <TextInput
            value={draft}
            onChangeText={setDraft}
            placeholder="写一条待办"
            placeholderTextColor={colors.textSecondary}
            onSubmitEditing={addTodo}
            style={[
              styles.input,
              {
                color: colors.text,
                backgroundColor: colors.surfaceAlt,
                borderColor: colors.border,
              },
            ]}
          />
          <AppButton label="添加" onPress={addTodo} />
        </View>

        {state.items.length === 0 ? (
          <Text style={{ color: colors.textSecondary }}>还没有待办，添加一条试试。</Text>
        ) : (
          state.items.map((item) => (
            <View key={item.id} style={styles.todoRow}>
              <AppButton
                label={item.done ? '✓' : '○'}
                variant="secondary"
                onPress={() => dispatch({ type: 'toggle', id: item.id })}
                style={styles.toggleButton}
              />
              <Text
                style={[
                  styles.todoText,
                  {
                    color: item.done ? colors.textSecondary : colors.text,
                    textDecorationLine: item.done ? 'line-through' : 'none',
                  },
                ]}>
                {item.text}
              </Text>
            </View>
          ))
        )}

        {state.items.some((item) => item.done) ? (
          <AppButton
            label="清除已完成"
            variant="danger"
            onPress={() => dispatch({ type: 'clearCompleted' })}
          />
        ) : null}
      </Card>

      <Card title="useMemo + 自定义 Hook：搜索与防抖">
        <TextInput
          value={keyword}
          onChangeText={setKeyword}
          placeholder="搜索待办（输入后 300ms 生效）"
          placeholderTextColor={colors.textSecondary}
          style={[
            styles.input,
            {
              color: colors.text,
              backgroundColor: colors.surfaceAlt,
              borderColor: colors.border,
            },
          ]}
        />
        <Text style={{ color: colors.textSecondary, fontSize: fontSize.sm }}>
          当前关键字：{debouncedKeyword || '（空）'}，匹配 {visibleTodos.length} 条
        </Text>
        <View style={styles.row}>
          <AppButton
            label="让父组件重渲染"
            variant="secondary"
            onPress={() => setNumber((n) => n + 1)}
            style={styles.flex}
          />
          <Text style={{ color: colors.text, fontWeight: '700' }}>number = {number}</Text>
        </View>
        <Text style={{ color: colors.textSecondary, fontSize: fontSize.sm }}>
          useMemo 的依赖是 [state.items, debouncedKeyword]，
          所以 number 变化导致的重渲染不会重复过滤列表。
        </Text>
      </Card>

      <Card title="useRef：不触发渲染的“记事本”">
        <Text style={{ color: colors.text }}>
          本组件已经渲染了 {renderCount.current} 次。
        </Text>
        <Text style={{ color: colors.textSecondary, fontSize: fontSize.sm, lineHeight: 20 }}>
          修改 ref.current 不会触发重新渲染；如果直接把它显示在界面上，
          看到的值可能滞后一次渲染。ref 适合存放定时器 id、上一次的值、
          或 TextInput 的引用（用于 .focus()）。
        </Text>
      </Card>

      <Card title="什么时候用哪个？">
        {[
          ['useState', '一个独立的值，改了就渲染'],
          ['useReducer', '多个值互相关联，或下一步取决于上一步'],
          ['useMemo', '计算比较昂贵，且依赖没变就没必要重算'],
          ['useCallback', '把函数传给用 React.memo 包裹的子组件'],
          ['useRef', '需要一个“跨渲染保留”的值，但不想触发渲染'],
        ].map(([name, desc]) => (
          <View key={name} style={styles.ruleRow}>
            <Text style={[styles.ruleName, { color: colors.primary }]}>{name}</Text>
            <Text style={[styles.ruleDesc, { color: colors.text }]}>{desc}</Text>
          </View>
        ))}
      </Card>
    </LessonLayout>
  );
}

const styles = StyleSheet.create({
  inputRow: {
    flexDirection: 'row',
    gap: spacing.sm,
    alignItems: 'center',
  },
  input: {
    flex: 1,
    borderWidth: 1,
    borderRadius: radius.md,
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.sm,
    fontSize: fontSize.md,
    minHeight: 44,
  },
  todoRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.md,
  },
  toggleButton: {
    minWidth: 44,
    paddingHorizontal: spacing.sm,
    paddingVertical: spacing.xs,
  },
  todoText: {
    flex: 1,
    fontSize: fontSize.md,
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.md,
  },
  flex: {
    flex: 1,
  },
  ruleRow: {
    flexDirection: 'row',
    gap: spacing.md,
  },
  ruleName: {
    width: 96,
    fontWeight: '700',
    fontSize: fontSize.sm,
  },
  ruleDesc: {
    flex: 1,
    fontSize: fontSize.sm,
    lineHeight: 20,
  },
});
