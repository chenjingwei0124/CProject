import {
  addTodo,
  clearCompleted,
  countActive,
  deserializeTodos,
  filterTodos,
  removeTodo,
  serializeTodos,
  toggleTodo,
  type Todo,
} from '@/course/todoStore';

const sample: Todo[] = [
  { id: '1', title: '学习 RN', done: false, createdAt: 1 },
  { id: '2', title: '写单元测试', done: true, createdAt: 2 },
  { id: '3', title: '做综合项目', done: false, createdAt: 3 },
];

describe('addTodo', () => {
  it('在列表最前面新增一条未完成的待办', () => {
    const next = addTodo(sample, '  新任务  ', 100);
    expect(next).toHaveLength(4);
    expect(next[0]).toMatchObject({ title: '新任务', done: false, createdAt: 100 });
    // 不修改原数组（纯函数）
    expect(sample).toHaveLength(3);
  });

  it('空标题或全空白不会新增', () => {
    expect(addTodo(sample, '')).toBe(sample);
    expect(addTodo(sample, '    ')).toBe(sample);
  });
});

describe('toggleTodo', () => {
  it('只切换指定 id 的完成状态', () => {
    const next = toggleTodo(sample, '1');
    expect(next[0].done).toBe(true);
    expect(next[1].done).toBe(true);
  });

  it('不存在的 id 不改变列表内容', () => {
    const next = toggleTodo(sample, '不存在');
    expect(next).toEqual(sample);
  });
});

describe('removeTodo 与 clearCompleted', () => {
  it('删除指定 id', () => {
    expect(removeTodo(sample, '2').map((t) => t.id)).toEqual(['1', '3']);
  });

  it('清除全部已完成', () => {
    expect(clearCompleted(sample).map((t) => t.id)).toEqual(['1', '3']);
  });
});

describe('filterTodos 与 countActive', () => {
  it('按 all / active / completed 过滤', () => {
    expect(filterTodos(sample, 'all')).toHaveLength(3);
    expect(filterTodos(sample, 'active').map((t) => t.id)).toEqual(['1', '3']);
    expect(filterTodos(sample, 'completed').map((t) => t.id)).toEqual(['2']);
  });

  it('统计未完成数量', () => {
    expect(countActive(sample)).toBe(2);
    expect(countActive([])).toBe(0);
  });
});

describe('序列化与反序列化', () => {
  it('序列化后再读出来内容一致', () => {
    const raw = serializeTodos(sample);
    expect(typeof raw).toBe('string');
    expect(deserializeTodos(raw)).toEqual(sample);
  });

  it('空值、坏数据不会让应用崩溃', () => {
    expect(deserializeTodos(null)).toEqual([]);
    expect(deserializeTodos('不是 JSON')).toEqual([]);
    expect(deserializeTodos('{"a":1}')).toEqual([]);
  });

  it('过滤掉结构不合法的条目', () => {
    const raw = JSON.stringify([
      { id: '1', title: '合法', done: false, createdAt: 1 },
      { id: 2, title: 'id 不是字符串', done: false, createdAt: 2 },
      { title: '缺少字段' },
    ]);
    expect(deserializeTodos(raw)).toHaveLength(1);
  });
});
