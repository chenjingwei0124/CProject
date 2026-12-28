import { fireEvent, render, screen } from '@testing-library/react-native';

import { AppButton } from '@/components/AppButton';
import { ThemeProvider } from '@/theme';

/**
 * 组件测试示例：验证 AppButton 能显示文字、响应点击、在禁用时不触发回调。
 * 注意两点：
 * 1. 组件用到了 useTheme()，所以必须包在 ThemeProvider 里渲染；
 * 2. @testing-library/react-native v14 的 render 是异步的，要用 await。
 */
function renderWithTheme(ui: React.ReactElement) {
  return render(<ThemeProvider>{ui}</ThemeProvider>);
}

describe('AppButton', () => {
  it('显示传入的文字', async () => {
    await renderWithTheme(<AppButton label="提交" />);
    expect(screen.getByText('提交')).toBeTruthy();
  });

  it('点击时调用 onPress', async () => {
    const onPress = jest.fn();
    await renderWithTheme(<AppButton label="点我" onPress={onPress} />);
    fireEvent.press(screen.getByText('点我'));
    expect(onPress).toHaveBeenCalledTimes(1);
  });

  it('禁用时点击不触发 onPress', async () => {
    const onPress = jest.fn();
    await renderWithTheme(<AppButton label="不可点" onPress={onPress} disabled />);
    fireEvent.press(screen.getByText('不可点'));
    expect(onPress).not.toHaveBeenCalled();
  });
});
