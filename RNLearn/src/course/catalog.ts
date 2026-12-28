/**
 * 课程目录：全站唯一的课程元数据来源。
 * 首页、每课的标题栏、讲义文件都从这里取信息。
 */

export type CourseStage = '基础篇' | '进阶篇' | '综合篇';

export type LessonMeta = {
  /** 两位课号，例如 "00" */
  id: string;
  /** 路由参数，同时也对应 src/lessons/<slug>.tsx 与 modules/<slug>/README.md */
  slug: string;
  /** 课程标题 */
  title: string;
  /** 一句话简介 */
  summary: string;
  /** 所属阶段 */
  stage: CourseStage;
  /** 本课要掌握的核心概念 */
  concepts: string[];
};

export const STAGES: CourseStage[] = ['基础篇', '进阶篇', '综合篇'];

export const lessons: LessonMeta[] = [
  {
    id: '00',
    slug: '00_hello_world',
    title: 'Hello World：第一个屏幕',
    summary: '认识 Expo 工程结构，写出并运行你的第一个 React Native 屏幕。',
    stage: '基础篇',
    concepts: ['工程结构', 'app 目录路由', 'Text / View', 'Fast Refresh'],
  },
  {
    id: '01',
    slug: '01_core_components',
    title: '核心组件与样式',
    summary: '用 View、Text、Image、ScrollView 搭出界面，用 StyleSheet 管理样式。',
    stage: '基础篇',
    concepts: ['StyleSheet', 'Flex 布局', '图片与尺寸', '平台差异'],
  },
  {
    id: '02',
    slug: '02_state_and_events',
    title: '交互、状态与事件',
    summary: '用 Pressable 处理点击，用 useState 管理会变化的界面数据。',
    stage: '基础篇',
    concepts: ['Pressable', 'useState', '事件回调', '条件渲染'],
  },
  {
    id: '03',
    slug: '03_lists',
    title: '列表与数据：FlatList',
    summary: '用 FlatList 高效渲染列表，处理空列表、分隔线与下拉刷新。',
    stage: '基础篇',
    concepts: ['FlatList', 'keyExtractor', '列表空状态', 'RefreshControl'],
  },
  {
    id: '04',
    slug: '04_forms',
    title: '表单与输入框',
    summary: '用 TextInput 收集用户输入，处理键盘遮挡和表单校验。',
    stage: '基础篇',
    concepts: ['TextInput', '受控输入', 'KeyboardAvoidingView', '表单校验'],
  },
  {
    id: '05',
    slug: '05_data_fetching',
    title: '网络请求与加载状态',
    summary: '用 fetch 获取远程数据，优雅处理加载中、失败和重试。',
    stage: '基础篇',
    concepts: ['fetch', 'useEffect', '加载 / 错误态', 'AbortController'],
  },
  {
    id: '06',
    slug: '06_components_and_props',
    title: '组件拆分与 Props',
    summary: '把大界面拆成可复用的小组件，用 Props 和 children 组合它们。',
    stage: '进阶篇',
    concepts: ['组件抽离', 'Props 类型', 'children', '组件组合'],
  },
  {
    id: '07',
    slug: '07_hooks_deep_dive',
    title: 'Hooks 进阶',
    summary: '掌握 useReducer、useMemo、useCallback、useRef 与自定义 Hook。',
    stage: '进阶篇',
    concepts: ['useReducer', 'useMemo / useCallback', 'useRef', '自定义 Hook'],
  },
  {
    id: '08',
    slug: '08_navigation',
    title: '页面导航与路由',
    summary: '用 Expo Router 在多个页面间跳转、传参和返回。',
    stage: '进阶篇',
    concepts: ['Stack 导航', 'Link', '动态路由', '路由参数'],
  },
  {
    id: '09',
    slug: '09_theming',
    title: '主题与深色模式',
    summary: '用 Context 和设计令牌统一配色，跟随系统切换深浅色。',
    stage: '进阶篇',
    concepts: ['Context', 'useColorScheme', '设计令牌', '深色模式'],
  },
  {
    id: '10',
    slug: '10_animation',
    title: '动画基础',
    summary: '用 Animated 做出淡入淡出、位移与循环动画。',
    stage: '进阶篇',
    concepts: ['Animated.Value', 'interpolate', 'useNativeDriver', '循环动画'],
  },
  {
    id: '11',
    slug: '11_storage_and_device',
    title: '本地存储与设备适配',
    summary: '用 AsyncStorage 持久化数据，处理安全区与不同屏幕尺寸。',
    stage: '进阶篇',
    concepts: ['AsyncStorage', 'JSON 序列化', 'SafeArea', '响应式尺寸'],
  },
  {
    id: '12',
    slug: '12_capstone_todo',
    title: '综合项目：待办清单',
    summary: '把前 12 课的知识组合成一个可持久化、可筛选、带动画的待办应用。',
    stage: '综合篇',
    concepts: ['状态设计', '组合组件', '持久化', '综合实践'],
  },
  {
    id: '13',
    slug: '13_testing_and_shipping',
    title: '测试、调试与发布',
    summary: '为业务逻辑写单元测试，了解调试工具和打包发布流程。',
    stage: '综合篇',
    concepts: ['Jest', 'Testing Library', '调试技巧', '构建发布'],
  },
];

/** 根据 slug 查找课程；找不到返回 undefined。 */
export function findLesson(slug: string): LessonMeta | undefined {
  return lessons.find((lesson) => lesson.slug === slug);
}

/** 取上一课 / 下一课，用于详情页底部翻页。 */
export function getNeighbors(slug: string): {
  prev?: LessonMeta;
  next?: LessonMeta;
} {
  const index = lessons.findIndex((lesson) => lesson.slug === slug);
  if (index === -1) return {};
  return {
    prev: index > 0 ? lessons[index - 1] : undefined,
    next: index < lessons.length - 1 ? lessons[index + 1] : undefined,
  };
}
