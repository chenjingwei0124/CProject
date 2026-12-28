import { useState, type ReactNode } from 'react';
import { StyleSheet, Text, View } from 'react-native';

import { AppButton } from '@/components/AppButton';
import { Card } from '@/components/Card';
import { LessonLayout } from '@/components/LessonLayout';
import { findLesson } from '@/course/catalog';
import { fontSize, radius, spacing, useTheme } from '@/theme';

const lesson = findLesson('06_components_and_props')!;

type Product = {
  id: string;
  name: string;
  price: number;
  emoji: string;
};

const PRODUCTS: Product[] = [
  { id: 'a', name: '机械键盘', price: 399, emoji: '⌨️' },
  { id: 'b', name: '无线鼠标', price: 129, emoji: '🖱️' },
  { id: 'c', name: '降噪耳机', price: 899, emoji: '🎧' },
];

/**
 * 第 06 课：组件拆分与 Props
 *
 * 把页面拆成独立组件的好处：
 * - 每个组件只关心一件事，读起来清楚
 * - 通过 Props 接收外部数据，组件可以复用
 * - Props 是只读的，子组件不要直接改 props
 */
export default function ComponentsAndPropsLesson() {
  const { colors } = useTheme();
  const [cart, setCart] = useState<string[]>([]);

  const addToCart = (product: Product) => {
    setCart((prev) => [...prev, product.name]);
  };

  const total = PRODUCTS.filter((product) => cart.includes(product.name))
    .reduce((sum, product) => sum + product.price, 0);

  return (
    <LessonLayout lesson={lesson}>
      <Card title="商品列表" hint="每个商品是一个 ProductCard 组件">
        {PRODUCTS.map((product) => (
          <ProductCard key={product.id} product={product} onAdd={addToCart} />
        ))}
        <Text style={[styles.total, { color: colors.text }]}>
          购物车共 {cart.length} 件，合计 ¥{total}
        </Text>
      </Card>

      <Card title="children：把内容“装进去”" hint="组合大于继承">
        <InfoBox>
          <Text style={{ color: colors.text }}>
            InfoBox 是一个容器组件，它不关心 children 里是什么，
            只负责给内容加上统一的边框和留白。
          </Text>
        </InfoBox>
        <InfoBox tone="success">
          <Text style={{ color: colors.success }}>
            这就是 React 推荐的内容组合方式：用 children 传内容，而不是一堆布尔 Prop。
          </Text>
        </InfoBox>
      </Card>

      <Card title="本课要点">
        <Text style={[styles.bullet, { color: colors.text }]}>
          • 组件名首字母必须大写，比如 ProductCard。
        </Text>
        <Text style={[styles.bullet, { color: colors.text }]}>
          • 用 TypeScript 定义 Props 类型，调用方传错参数时立刻报错。
        </Text>
        <Text style={[styles.bullet, { color: colors.text }]}>
          • 回调函数也是 Prop：父组件把 onAdd 传下去，子组件在点击时调用它。
        </Text>
      </Card>
    </LessonLayout>
  );
}

type ProductCardProps = {
  product: Product;
  onAdd: (product: Product) => void;
};

/** 商品卡片：只负责展示一个商品并把“加入购物车”事件交给父组件。 */
function ProductCard({ product, onAdd }: ProductCardProps) {
  const { colors } = useTheme();
  return (
    <View
      style={[
        styles.productRow,
        { backgroundColor: colors.surfaceAlt, borderColor: colors.border },
      ]}>
      <Text style={styles.emoji}>{product.emoji}</Text>
      <View style={styles.productInfo}>
        <Text style={[styles.productName, { color: colors.text }]}>{product.name}</Text>
        <Text style={{ color: colors.textSecondary }}>¥{product.price}</Text>
      </View>
      <AppButton
        label="加入"
        onPress={() => onAdd(product)}
        style={styles.smallButton}
      />
    </View>
  );
}

type InfoBoxProps = {
  children: ReactNode;
  tone?: 'default' | 'success';
};

/** 带 children 的容器组件：一个简单的“提示框”。 */
function InfoBox({ children, tone = 'default' }: InfoBoxProps) {
  const { colors } = useTheme();
  return (
    <View
      style={[
        styles.infoBox,
        {
          backgroundColor: tone === 'success' ? colors.successSoft : colors.surfaceAlt,
          borderColor: tone === 'success' ? colors.success : colors.border,
        },
      ]}>
      {children}
    </View>
  );
}

const styles = StyleSheet.create({
  productRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.md,
    borderWidth: 1,
    borderRadius: radius.md,
    padding: spacing.md,
  },
  emoji: {
    fontSize: 28,
  },
  productInfo: {
    flex: 1,
    gap: 2,
  },
  productName: {
    fontSize: fontSize.md,
    fontWeight: '700',
  },
  smallButton: {
    paddingVertical: spacing.sm,
    paddingHorizontal: spacing.md,
    minHeight: 36,
  },
  total: {
    fontSize: fontSize.md,
    fontWeight: '700',
    marginTop: spacing.xs,
  },
  infoBox: {
    borderWidth: 1,
    borderRadius: radius.md,
    padding: spacing.md,
  },
  bullet: {
    fontSize: fontSize.md,
    lineHeight: 24,
  },
});
