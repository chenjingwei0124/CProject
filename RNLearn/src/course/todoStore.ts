/**
 * 待办清单的数据模型与纯函数操作。
 *
 * 把“逻辑”从组件里抽出来，有三个好处：
 * 1. 纯函数（输入相同 → 输出相同）读起来和测起来都简单；
 * 2. 组件只负责把事件交给这里，界面代码更干净；
 * 3. 第 13 课的单元测试可以直接测这个文件，不需要渲染界面。
 */

export type Todo = {
  id: string;
  title: string;
  done: boolean;
  createdAt: number;
};

export type TodoFilter = 'all' | 'active' | 'completed';

export const FILTER_LABELS: Record<TodoFilter, string> = {
  all: '全部',
  active: '未完成',
  completed: '已完成',
};

/** 新增一条待办；标题为空（或全是空白）时返回原列表。 */
export function addTodo(todos: Todo[], rawTitle: string, now = Date.now()): Todo[] {
  const title = rawTitle.trim();
  if (!title) return todos;
  const todo: Todo = {
    id: `${now}-${todos.length}`,
    title,
    done: false,
    createdAt: now,
  };
  return [todo, ...todos];
}

/** 切换某条待办的完成状态。 */
export function toggleTodo(todos: Todo[], id: string): Todo[] {
  return todos.map((todo) =>
    todo.id === id ? { ...todo, done: !todo.done } : todo,
  );
}

/** 删除一条待办。 */
export function removeTodo(todos: Todo[], id: string): Todo[] {
  return todos.filter((todo) => todo.id !== id);
}

/** 清除所有已完成的待办。 */
export function clearCompleted(todos: Todo[]): Todo[] {
  return todos.filter((todo) => !todo.done);
}

/** 按筛选条件过滤。 */
export function filterTodos(todos: Todo[], filter: TodoFilter): Todo[] {
  switch (filter) {
    case 'active':
      return todos.filter((todo) => !todo.done);
    case 'completed':
      return todos.filter((todo) => todo.done);
    default:
      return todos;
  }
}

/** 统计未完成数量。 */
export function countActive(todos: Todo[]): number {
  return todos.filter((todo) => !todo.done).length;
}

/** 把列表序列化为可存入 AsyncStorage 的字符串。 */
export function serializeTodos(todos: Todo[]): string {
  return JSON.stringify(todos);
}

/** 反序列化；数据损坏时返回空数组，不让应用崩溃。 */
export function deserializeTodos(raw: string | null): Todo[] {
  if (!raw) return [];
  try {
    const parsed: unknown = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [];
    return parsed.filter(
      (item): item is Todo =>
        typeof item === 'object' &&
        item !== null &&
        typeof (item as Todo).id === 'string' &&
        typeof (item as Todo).title === 'string' &&
        typeof (item as Todo).done === 'boolean',
    );
  } catch {
    return [];
  }
}
