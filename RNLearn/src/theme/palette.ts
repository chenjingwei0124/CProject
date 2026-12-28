/**
 * 课程统一的设计令牌（Design Tokens）。
 * 浅色 / 深色两套配色，供整个学习应用和示例代码复用。
 */

export type ColorScheme = 'light' | 'dark';

export type AppColors = {
  background: string;
  surface: string;
  surfaceAlt: string;
  text: string;
  textSecondary: string;
  textInverse: string;
  primary: string;
  primarySoft: string;
  border: string;
  success: string;
  successSoft: string;
  warning: string;
  warningSoft: string;
  danger: string;
  dangerSoft: string;
};

export const palettes: Record<ColorScheme, AppColors> = {
  light: {
    background: '#F4F6FB',
    surface: '#FFFFFF',
    surfaceAlt: '#EEF1F8',
    text: '#111827',
    textSecondary: '#5B6474',
    textInverse: '#FFFFFF',
    primary: '#4F46E5',
    primarySoft: '#E0E7FF',
    border: '#E2E8F0',
    success: '#15803D',
    successSoft: '#DCFCE7',
    warning: '#B45309',
    warningSoft: '#FEF3C7',
    danger: '#B91C1C',
    dangerSoft: '#FEE2E2',
  },
  dark: {
    background: '#0B1020',
    surface: '#151C30',
    surfaceAlt: '#1E2740',
    text: '#F8FAFC',
    textSecondary: '#9AA6BD',
    textInverse: '#0B1020',
    primary: '#818CF8',
    primarySoft: '#27305A',
    border: '#2A3450',
    success: '#4ADE80',
    successSoft: '#123524',
    warning: '#FBBF24',
    warningSoft: '#3A2A0B',
    danger: '#F87171',
    dangerSoft: '#3B1515',
  },
};

/** 间距刻度：所有 margin / padding / gap 都从这里取值，界面更统一。 */
export const spacing = {
  xs: 4,
  sm: 8,
  md: 12,
  lg: 16,
  xl: 24,
  xxl: 32,
} as const;

/** 圆角刻度。 */
export const radius = {
  sm: 8,
  md: 12,
  lg: 16,
  xl: 24,
  pill: 999,
} as const;

/** 字号刻度。 */
export const fontSize = {
  xs: 12,
  sm: 14,
  md: 16,
  lg: 20,
  xl: 26,
  xxl: 34,
} as const;

/** 页面内容最大宽度：在平板和 Web 上保持舒适的阅读宽度。 */
export const maxContentWidth = 760;
