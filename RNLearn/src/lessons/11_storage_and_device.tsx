import AsyncStorage from '@react-native-async-storage/async-storage';
import { useCallback, useEffect, useState } from 'react';
import {
  StyleSheet,
  Text,
  useWindowDimensions,
  View,
} from 'react-native';

import { AppButton } from '@/components/AppButton';
import { Card } from '@/components/Card';
import { LessonLayout } from '@/components/LessonLayout';
import { findLesson } from '@/course/catalog';
import { fontSize, spacing, useTheme } from '@/theme';

const lesson = findLesson('11_storage_and_device')!;

const STORAGE_KEY = 'rnlearn:11:settings';

type Settings = {
  nickname: string;
  visitCount: number;
  lastOpen: string;
};

const DEFAULT_SETTINGS: Settings = {
  nickname: '学习者',
  visitCount: 0,
  lastOpen: '',
};

/** 读取本地设置；数据损坏或不存在时回退到默认值。 */
async function loadSettings(): Promise<Settings> {
  try {
    const raw = await AsyncStorage.getItem(STORAGE_KEY);
    if (!raw) return DEFAULT_SETTINGS;
    const parsed = JSON.parse(raw) as Partial<Settings>;
    return { ...DEFAULT_SETTINGS, ...parsed };
  } catch {
    return DEFAULT_SETTINGS;
  }
}

/**
 * 第 11 课：本地存储与设备适配
 *
 * - AsyncStorage：RN 里最常用的键值对存储，所有方法都是异步的（返回 Promise）
 * - 存储的只能是字符串，对象要先 JSON.stringify，读出来再 JSON.parse
 * - useWindowDimensions：窗口尺寸变化（旋转屏幕、分屏）时自动重新渲染
 * - SafeAreaView：本页由 Screen 组件统一处理，顶部不会被刘海、状态栏挡住
 */
export default function StorageAndDeviceLesson() {
  const { colors } = useTheme();
  const { width, height, fontScale } = useWindowDimensions();
  const [settings, setSettings] = useState<Settings>(DEFAULT_SETTINGS);
  const [loaded, setLoaded] = useState(false);
  const [message, setMessage] = useState('');

  // 首次进入时读取本地数据，并把访问次数加一
  useEffect(() => {
    let cancelled = false;
    (async () => {
      const stored = await loadSettings();
      const next: Settings = {
        ...stored,
        visitCount: stored.visitCount + 1,
        lastOpen: new Date().toLocaleString(),
      };
      if (cancelled) return;
      setSettings(next);
      setLoaded(true);
      try {
        await AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(next));
      } catch {
        setMessage('写入本地存储失败，本次数据不会保存。');
      }
    })();
    return () => {
      cancelled = true;
    };
  }, []);

  const bump = useCallback(async () => {
    const next = { ...settings, visitCount: settings.visitCount + 1 };
    setSettings(next);
    try {
      await AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(next));
      setMessage('已保存到本机，重新打开页面会看到新的次数。');
    } catch {
      setMessage('保存失败，请检查存储权限或空间。');
    }
  }, [settings]);

  const reset = useCallback(async () => {
    setSettings(DEFAULT_SETTINGS);
    try {
      await AsyncStorage.removeItem(STORAGE_KEY);
      setMessage('已清除本地数据，刷新页面后计数从头开始。');
    } catch {
      setMessage('清除失败。');
    }
  }, []);

  const isWide = width >= 768;

  return (
    <LessonLayout lesson={lesson}>
      <Card title="AsyncStorage 测试" hint={loaded ? '已从本机读取' : '读取中…'}>
        <View style={styles.kvRow}>
          <Text style={[styles.k, { color: colors.textSecondary }]}>昵称</Text>
          <Text style={[styles.v, { color: colors.text }]}>{settings.nickname}</Text>
        </View>
        <View style={styles.kvRow}>
          <Text style={[styles.k, { color: colors.textSecondary }]}>打开次数</Text>
          <Text style={[styles.v, { color: colors.text }]}>{settings.visitCount}</Text>
        </View>
        <View style={styles.kvRow}>
          <Text style={[styles.k, { color: colors.textSecondary }]}>上次打开</Text>
          <Text style={[styles.v, { color: colors.text }]}>
            {settings.lastOpen || '（首次打开）'}
          </Text>
        </View>
        <View style={styles.buttonRow}>
          <AppButton label="次数 +1 并保存" onPress={bump} style={styles.flex} />
          <AppButton label="清除数据" variant="danger" onPress={reset} style={styles.flex} />
        </View>
        {message ? (
          <Text style={{ color: colors.textSecondary, fontSize: fontSize.sm }}>
            {message}
          </Text>
        ) : null}
        <Text style={[styles.tip, { color: colors.textSecondary }]}>
          存储键名：{STORAGE_KEY}。关掉再打开应用（或刷新 Web 页面），
          打开次数会保留下来——因为数据存在设备本地，而不是内存里。
        </Text>
      </Card>

      <Card title="屏幕尺寸适配" hint="useWindowDimensions">
        <View style={styles.kvRow}>
          <Text style={[styles.k, { color: colors.textSecondary }]}>宽度 x 高度</Text>
          <Text style={[styles.v, { color: colors.text }]}>
            {Math.round(width)} × {Math.round(height)}
          </Text>
        </View>
        <View style={styles.kvRow}>
          <Text style={[styles.k, { color: colors.textSecondary }]}>字号缩放</Text>
          <Text style={[styles.v, { color: colors.text }]}>{fontScale.toFixed(2)}</Text>
        </View>
        <View
          style={[
            styles.responsiveBox,
            {
              backgroundColor: isWide ? colors.successSoft : colors.primarySoft,
              borderColor: isWide ? colors.success : colors.primary,
            },
          ]}>
          <Text style={{ color: isWide ? colors.success : colors.primary, fontWeight: '600' }}>
            {isWide ? '宽屏布局（≥ 768）：可以显示两栏' : '窄屏布局（< 768）：单栏显示'}
          </Text>
        </View>
        <Text style={[styles.tip, { color: colors.textSecondary }]}>
          旋转设备或拖动浏览器窗口，宽度和布局判断会实时更新。
          不要在模块顶层只读一次 Dimensions.get(&#39;window&#39;) 就写死，
          那样屏幕变化时不会刷新。
        </Text>
      </Card>

      <Card title="本课要点">
        <Text style={[styles.bullet, { color: colors.text }]}>
          • AsyncStorage 只能存字符串：存对象用 JSON.stringify，读出来 JSON.parse。
        </Text>
        <Text style={[styles.bullet, { color: colors.text }]}>
          • 读写都是异步的，记得 try / catch，避免存储失败让页面崩溃。
        </Text>
        <Text style={[styles.bullet, { color: colors.text }]}>
          • 不要把敏感数据（密码、令牌）存进 AsyncStorage——它没有加密。
        </Text>
        <Text style={[styles.bullet, { color: colors.text }]}>
          • 安全区、屏幕尺寸、字号缩放都处理好，界面才在每台设备上都好用。
        </Text>
      </Card>
    </LessonLayout>
  );
}

const styles = StyleSheet.create({
  kvRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    gap: spacing.md,
  },
  k: {
    fontSize: fontSize.sm,
  },
  v: {
    fontSize: fontSize.sm,
    fontWeight: '600',
    flexShrink: 1,
  },
  buttonRow: {
    flexDirection: 'row',
    gap: spacing.md,
  },
  flex: {
    flex: 1,
  },
  tip: {
    fontSize: fontSize.xs,
    lineHeight: 18,
  },
  responsiveBox: {
    borderWidth: 1,
    borderRadius: 12,
    padding: spacing.md,
  },
  bullet: {
    fontSize: fontSize.md,
    lineHeight: 24,
  },
});
