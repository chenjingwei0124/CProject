import { useState } from 'react';
import {
  FlatList,
  RefreshControl,
  StyleSheet,
  Text,
  View,
} from 'react-native';

import { AppButton } from '@/components/AppButton';
import { Card } from '@/components/Card';
import { LessonLayout } from '@/components/LessonLayout';
import { findLesson } from '@/course/catalog';
import { fontSize, radius, spacing, useTheme } from '@/theme';

const lesson = findLesson('03_lists')!;

type Note = {
  id: string;
  title: string;
  tag: string;
};

const INITIAL_NOTES: Note[] = [
  { id: '1', title: 'FlatList 只渲染屏幕附近的条目', tag: '性能' },
  { id: '2', title: 'keyExtractor 告诉列表每一项的唯一标识', tag: '关键' },
  { id: '3', title: 'ListEmptyComponent 处理没有数据的情况', tag: '体验' },
  { id: '4', title: 'RefreshControl 实现下拉刷新', tag: '交互' },
  { id: '5', title: 'ListHeaderComponent 放列表顶部的说明', tag: '布局' },
  { id: '6', title: 'ItemSeparatorComponent 画分隔线', tag: '布局' },
];

const TAGS = ['全部', '性能', '关键', '体验'] as const;

/**
 * 第 03 课：列表与数据
 *
 * FlatList 是 RN 里最常用的列表组件。它不会一次性渲染所有条目，
 * 只会渲染当前视口附近的几项，所以列表很长也不卡。
 */
export default function ListsLesson() {
  const { colors } = useTheme();
  const [tag, setTag] = useState<(typeof TAGS)[number]>('全部');
  const [refreshing, setRefreshing] = useState(false);
  const [items, setItems] = useState<Note[]>(INITIAL_NOTES);

  const visible = tag === '全部' ? items : items.filter((note) => note.tag === tag);

  // 模拟下拉刷新：等 1 秒后把列表恢复成初始内容
  const handleRefresh = () => {
    setRefreshing(true);
    setTimeout(() => {
      setItems(INITIAL_NOTES);
      setRefreshing(false);
    }, 1000);
  };

  return (
    <LessonLayout lesson={lesson}>
      <Card title="按标签筛选" hint="数据变化会自动刷新 FlatList">
        <View style={styles.tagRow}>
          {TAGS.map((item) => {
            const active = item === tag;
            return (
              <AppButton
                key={item}
                label={item}
                variant={active ? 'primary' : 'secondary'}
                onPress={() => setTag(item)}
                style={styles.tagButton}
              />
            );
          })}
        </View>
      </Card>

      <View
        style={[
          styles.listCard,
          { backgroundColor: colors.surface, borderColor: colors.border },
        ]}>
        <FlatList
          data={visible}
          keyExtractor={(item) => item.id}
          // 渲染每一项：必须返回一个 React 元素
          renderItem={({ item }) => (
            <View style={styles.item}>
              <Text style={[styles.itemTitle, { color: colors.text }]}>
                {item.title}
              </Text>
              <View style={[styles.itemTag, { backgroundColor: colors.primarySoft }]}>
                <Text style={{ color: colors.primary, fontSize: fontSize.xs }}>
                  {item.tag}
                </Text>
              </View>
            </View>
          )}
          ItemSeparatorComponent={() => (
            <View style={[styles.separator, { backgroundColor: colors.border }]} />
          )}
          ListHeaderComponent={
            <Text style={[styles.listHeader, { color: colors.textSecondary }]}>
              共 {visible.length} 条 · 下拉可刷新
            </Text>
          }
          ListEmptyComponent={
            <View style={styles.empty}>
              <Text style={[styles.emptyTitle, { color: colors.text }]}>
                这里还没有内容
              </Text>
              <Text style={{ color: colors.textSecondary, fontSize: fontSize.sm }}>
                换一个筛选标签试试，或者下拉刷新。
              </Text>
            </View>
          }
          refreshControl={
            <RefreshControl
              refreshing={refreshing}
              onRefresh={handleRefresh}
              tintColor={colors.primary}
              colors={[colors.primary]}
            />
          }
          // nestedScrollEnabled 让列表能在外层 ScrollView 里正常滚动
          nestedScrollEnabled
        />
      </View>

      <Card title="本课要点">
        <Text style={[styles.bullet, { color: colors.text }]}>
          • data 是数组，renderItem 负责渲染每一项。
        </Text>
        <Text style={[styles.bullet, { color: colors.text }]}>
          • 不要用 ScrollView + map 渲染长列表，那样会一次性创建全部子组件。
        </Text>
        <Text style={[styles.bullet, { color: colors.text }]}>
          • 列表写在页面里时，可以给 FlatList 一个固定高度或 flex: 1 的父容器。
        </Text>
      </Card>
    </LessonLayout>
  );
}

const styles = StyleSheet.create({
  tagRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: spacing.sm,
  },
  tagButton: {
    paddingVertical: spacing.sm,
    paddingHorizontal: spacing.md,
  },
  listCard: {
    borderWidth: 1,
    borderRadius: radius.lg,
    padding: spacing.md,
    height: 420,
  },
  item: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: spacing.md,
    paddingVertical: spacing.md,
  },
  itemTitle: {
    flex: 1,
    fontSize: fontSize.md,
  },
  itemTag: {
    borderRadius: radius.pill,
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.xs,
  },
  separator: {
    height: StyleSheet.hairlineWidth,
  },
  listHeader: {
    fontSize: fontSize.xs,
    paddingBottom: spacing.sm,
  },
  empty: {
    alignItems: 'center',
    justifyContent: 'center',
    gap: spacing.sm,
    paddingVertical: spacing.xxl,
  },
  emptyTitle: {
    fontSize: fontSize.md,
    fontWeight: '700',
  },
  bullet: {
    fontSize: fontSize.md,
    lineHeight: 24,
  },
});
