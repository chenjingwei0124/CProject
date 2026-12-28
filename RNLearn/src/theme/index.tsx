import { createContext, useContext, useMemo, type ReactNode } from 'react';
import { useColorScheme } from 'react-native';

import { palettes, type AppColors, type ColorScheme } from './palette';

export * from './palette';

type ThemeContextValue = {
  /** 当前生效的配色方案 */
  scheme: ColorScheme;
  /** 当前配色的所有颜色 */
  colors: AppColors;
  isDark: boolean;
};

const ThemeContext = createContext<ThemeContextValue | null>(null);

/**
 * 读取系统深色模式，并把配色通过 Context 提供给整棵组件树。
 * 第 09 课会详细讲解 Context 与主题的实现原理。
 */
export function ThemeProvider({ children }: { children: ReactNode }) {
  const systemScheme = useColorScheme();
  const scheme: ColorScheme = systemScheme === 'dark' ? 'dark' : 'light';

  const value = useMemo<ThemeContextValue>(
    () => ({ scheme, colors: palettes[scheme], isDark: scheme === 'dark' }),
    [scheme],
  );

  return <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>;
}

/** 在任意组件中读取当前主题；必须在 ThemeProvider 内部使用。 */
export function useTheme(): ThemeContextValue {
  const context = useContext(ThemeContext);
  if (!context) {
    throw new Error('useTheme 必须在 <ThemeProvider> 内部使用');
  }
  return context;
}
