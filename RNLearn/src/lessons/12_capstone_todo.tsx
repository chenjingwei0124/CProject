import AsyncStorage from '@react-native-async-storage/async-storage';
import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import {
  Animated,
  Pressable,
  StyleSheet,
  Text,
  TextInput,
  View,
} from 'react-native';

import { AppButton } from '@/components/AppButton';
import { Card } from '@/components/Card';
import { LessonLayout } from '@/components/LessonLayout';
import { findLesson } from '@/course/catalog';
import {
  FILTER_LABELS,
  addTodo,
  clearCompleted,
  countActive,
  deserializeTodos,
  filterTodos,
  removeTodo,
  serializeTodos,
  toggleTodo,
  type Todo,
  type TodoFilter,
} from '@/course/todoStore';
import { fontSize, radius, spacing, useTheme } from '@/theme';

const lesson = findLesson('12_capstone_todo')!;

const STORAGE_KEY = 'rnlearn:12:todos';
const FILTERS: TodoFilter[] = ['all', 'active', 'completed'];

/**
 * 第 12 课：综合项目——待办清单
 *
 * 把前面 11 课的知识组合起来：
 * - 列表：FlatList 渲染待办（第 03 课）
 * - 输入：TextInput 受控组件（第 04 课）
 * - 状态：useState / useMemo / useCallback（第 02、07 课）
 * - 拆分：TodoRow 子组件（第 06 课）
 * - 主题：useTheme 取配色（第 09 课）
 * - 动画：新增条目淡入（第 10 课）
 * - 存储：AsyncStorage 持久化（第 11 课）
 * - 逻辑：全部放在 todoStore.ts，可单独测试（第 13 课）
 */
export default function CapstoneTodoLesson() {
  const { colors } = useTheme();
  const [todos, setTodos] = useState<Todo[]>([]);
  const [filter, setFilter] = useState<TodoFilter>('all');
  const [draft, setDraft] = useState('');
  const [ready, setReady] = useState(false);
  const [storageError, setStorageError] = useState('');

  // 启动时从本地读取
  useEffect(() => {
    let cancelled = false;
    (async () => {
      try {
        const raw = await AsyncStorage.getItem(STORAGE_KEY);
        if (!cancelled) setTodos(deserializeTodos(raw));
      } catch {
        if (!cancelled) setStorageError('读取本地数据失败，本次使用空列表。');
      } finally {
        if (!cancelled) setReady(true);
      }
    })();
    return () => {
      cancelled = true;
    };
  }, []);

  // 待办变化后写回本地（首次读取完成前不写，避免用空列表覆盖旧数据）
  useEffect(() => {
    if (!ready) return;
    AsyncStorage.setItem(STORAGE_KEY, serializeTodos(todos)).catch(() => {
      setStorageError('保存失败：数据只在本次会话中有效。');
    });
  }, [todos, ready]);

  const visibleTodos = useMemo(() => filterTodos(todos, filter), [todos, filter]);
  const activeCount = useMemo(() => countActive(todos), [todos]);

  const handleAdd = useCallback(() => {
    setTodos((prev) => addTodo(prev, draft));
    setDraft('');
  }, [draft]);

  const handleToggle = useCallback((id: string) => {
    setTodos((prev) => toggleTodo(prev, id));
  }, []);

  const handleRemove = useCallback((id: string) => {
    setTodos((prev) => removeTodo(prev, id));
  }, []);

  return (
    <LessonLayout lesson={lesson}>
      <Card
        title="待办清单"
        hint={ready ? `${activeCount} 项未完成` : '读取本地数据中…'}>
        <View style={styles.inputRow}>
          <TextInput
            value={draft}
            onChangeText={setDraft}
            onSubmitEditing={handleAdd}
            placeholder="添加一条待办…"
            placeholderTextColor={colors.textSecondary}
            returnKeyType="done"
            style={[
              styles.input,
              {
                color: colors.text,
                backgroundColor: colors.surfaceAlt,
                borderColor: colors.border,
              },
            ]}
          />
          <AppButton label="添加" onPress={handleAdd} disabled={!draft.trim()} />
        </View>

        <View style={styles.filterRow}>
          {FILTERS.map((item) => {
            const active = item === filter;
            return (
              <Pressable
                key={item}
                accessibilityRole="button"
                accessibilityState={{ selected: active }}
                onPress={() => setFilter(item)}
                style={[
                  styles.filterButton,
                  {
                    backgroundColor: active ? colors.primary : colors.surfaceAlt,
                    borderColor: active ? colors.primary : colors.border,
                  },
                ]}>
                <Text
                  style={{
                    color: active ? colors.textInverse : colors.text,
                    fontWeight: '600',
                    fontSize: fontSize.sm,
                  }}>
                  {FILTER_LABELS[item]}
                </Text>
              </Pressable>
            );
          })}
        </View>

        {visibleTodos.length === 0 ? (
          <View style={styles.empty}>
            <Text style={[styles.emptyTitle, { color: colors.text }]}>
              {todos.length === 0 ? '还没有待办' : '这个筛选下没有内容'}
            </Text>
            <Text style={{ color: colors.textSecondary, fontSize: fontSize.sm }}>
              {todos.length === 0
                ? '在上面的输入框写点什么，然后点“添加”。'
                : '切换上面的筛选条件看看。'}
            </Text>
          </View>
        ) : (
          visibleTodos.map((todo) => (
            <TodoRow
              key={todo.id}
              todo={todo}
              onToggle={handleToggle}
              onRemove={handleRemove}
            />
          ))
        )}

        {todos.some((todo) => todo.done) ? (
          <AppButton
            label="清除已完成"
            variant="secondary"
            onPress={() => setTodos((prev) => clearCompleted(prev))}
          />
        ) : null}

        {storageError ? (
          <Text style={{ color: colors.danger, fontSize: fontSize.sm }}>
            {storageError}
          </Text>
        ) : null}
      </Card>

      <Card title="项目结构说明">
        <Text style={[styles.bullet, { color: colors.text }]}>
          • src/lessons/12_capstone_todo.tsx：界面与状态
        </Text>
        <Text style={[styles.bullet, { color: colors.text }]}>
          • src/course/todoStore.ts：纯函数逻辑（增删改、筛选、序列化）
        </Text>
        <Text style={[styles.bullet, { color: colors.text }]}>
          • 把逻辑抽成纯函数后，第 13 课可以用 Jest 直接测试它们。
        </Text>
      </Card>

      <Card title="可以继续挑战">
        <Text style={[styles.bullet, { color: colors.text }]}>
          • 把 TodoRow 的 FlatList 迁移过来，并加上滑动删除（手势库）。
        </Text>
        <Text style={[styles.bullet, { color: colors.text }]}>
          • 增加“编辑标题”：点击文字变成 TextInput。
        </Text>
        <Text style={[styles.bullet, { color: colors.text }]}>
          • 给每一条待办加上“重要”标记，并支持按重要程度排序。
        </Text>
      </Card>
    </LessonLayout>
  );
}

type TodoRowProps = {
  todo: Todo;
  onToggle: (id: string) => void;
  onRemove: (id: string) => void;
};

/** 单条待办：负责自己这一行的展示和交互，新增时做一次淡入动画。 */
function TodoRow({ todo, onToggle, onRemove }: TodoRowProps) {
  const { colors } = useTheme();
  const appear = useRememberedAnimation(todo.id);

  const handleToggle = () => onToggle(todo.id);
  const handleRemove = () => onRemove(todo.id);

  return (
    <Animated.View
      style={[
        styles.todoRow,
        {
          backgroundColor: colors.surfaceAlt,
          borderColor: colors.border,
          opacity: appear,
        },
      ]}>
      <Pressable
        accessibilityRole="checkbox"
        accessibilityState={{ checked: todo.done }}
        onPress={handleToggle}
        hitSlop={8}
        style={[
          styles.checkbox,
          {
            borderColor: todo.done ? colors.success : colors.border,
            backgroundColor: todo.done ? colors.success : 'transparent',
          },
        ]}>
        {todo.done ? <Text style={{ color: colors.textInverse }}>✓</Text> : null}
      </Pressable>
      <Text
        onPress={handleToggle}
        style={[
          styles.todoTitle,
          {
            color: todo.done ? colors.textSecondary : colors.text,
            textDecorationLine: todo.done ? 'line-through' : 'none',
          },
        ]}>
        {todo.title}
      </Text>
      <Pressable
        accessibilityRole="button"
        accessibilityLabel={`删除 ${todo.title}`}
        onPress={handleRemove}
        hitSlop={8}
        style={styles.deleteButton}>
        <Text style={{ color: colors.danger, fontWeight: '700' }}>删除</Text>
      </Pressable>
    </Animated.View>
  );
}

/** 组件挂载时从 0 淡入到 1 的动画值。 */
function useRememberedAnimation(_id: string) {
  // useRef 保证 Animated.Value 只在首次渲染时创建一次，之后每次渲染都拿同一个值
  const value = useRef(new Animated.Value(0)).current;
  useEffect(() => {
    Animated.timing(value, {
      toValue: 1,
      duration: 220,
      useNativeDriver: true,
    }).start();
  }, [value]);
  return value;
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
  filterRow: {
    flexDirection: 'row',
    gap: spacing.sm,
  },
  filterButton: {
    flex: 1,
    alignItems: 'center',
    borderWidth: 1,
    borderRadius: radius.pill,
    paddingVertical: spacing.sm,
  },
  empty: {
    alignItems: 'center',
    gap: spacing.xs,
    paddingVertical: spacing.xl,
  },
  emptyTitle: {
    fontSize: fontSize.md,
    fontWeight: '700',
  },
  todoRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.md,
    borderWidth: 1,
    borderRadius: radius.md,
    padding: spacing.md,
  },
  checkbox: {
    width: 24,
    height: 24,
    borderRadius: 6,
    borderWidth: 2,
    alignItems: 'center',
    justifyContent: 'center',
  },
  todoTitle: {
    flex: 1,
    fontSize: fontSize.md,
  },
  deleteButton: {
    paddingVertical: spacing.xs,
    paddingHorizontal: spacing.sm,
  },
  bullet: {
    fontSize: fontSize.sm,
    lineHeight: 22,
  },
});
