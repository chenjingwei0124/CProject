import { useState } from 'react';
import {
  KeyboardAvoidingView,
  Platform,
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
  validateForm,
  type FormErrors,
  type FormState,
} from '@/course/formValidation';
import { fontSize, radius, spacing, useTheme } from '@/theme';

const lesson = findLesson('04_forms')!;

/**
 * 第 04 课：表单与输入框
 *
 * - TextInput 是“受控组件”：value 来自 state，onChangeText 把输入写回 state
 * - 错误提示：提交时校验，或边输入边校验
 * - KeyboardAvoidingView：避免键盘弹出时遮挡输入框
 */
export default function FormsLesson() {
  const { colors } = useTheme();
  const [values, setValues] = useState<FormState>({ name: '', email: '', password: '' });
  const [errors, setErrors] = useState<FormErrors>({});
  const [submitted, setSubmitted] = useState<string | null>(null);

  const update = (key: keyof FormState, value: string) => {
    setValues((prev) => ({ ...prev, [key]: value }));
    // 用户开始修改某一项时，清掉这一项的错误提示
    setErrors((prev) => (prev[key] ? { ...prev, [key]: undefined } : prev));
    setSubmitted(null);
  };

  const handleSubmit = () => {
    const nextErrors = validateForm(values);
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length === 0) {
      setSubmitted(`提交成功：${values.name}（${values.email}）`);
    }
  };

  return (
    <LessonLayout lesson={lesson}>
      <KeyboardAvoidingView
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}
        keyboardVerticalOffset={80}>
        <Card title="注册表单" hint="受控输入 + 校验">
          <Field
            label="昵称"
            value={values.name}
            onChangeText={(text) => update('name', text)}
            placeholder="输入你的昵称"
            error={errors.name}
            autoCapitalize="none"
          />
          <Field
            label="邮箱"
            value={values.email}
            onChangeText={(text) => update('email', text)}
            placeholder="name@example.com"
            error={errors.email}
            keyboardType="email-address"
            autoCapitalize="none"
          />
          <Field
            label="密码"
            value={values.password}
            onChangeText={(text) => update('password', text)}
            placeholder="至少 6 位"
            error={errors.password}
            secureTextEntry
          />

          <AppButton label="提交" onPress={handleSubmit} />

          {submitted ? (
            <View style={[styles.success, { backgroundColor: colors.successSoft }]}>
              <Text style={{ color: colors.success, fontWeight: '600' }}>{submitted}</Text>
            </View>
          ) : null}
        </Card>
      </KeyboardAvoidingView>

      <Card title="实时预览" hint="state 驱动界面">
        <Text style={{ color: colors.textSecondary, fontSize: fontSize.sm }}>
          昵称：{values.name || '（空）'}
        </Text>
        <Text style={{ color: colors.textSecondary, fontSize: fontSize.sm }}>
          邮箱：{values.email || '（空）'}
        </Text>
        <Text style={{ color: colors.textSecondary, fontSize: fontSize.sm }}>
          密码长度：{values.password.length}
        </Text>
      </Card>

      <Card title="本课要点">
        <Text style={[styles.bullet, { color: colors.text }]}>
          • TextInput 必须同时设置 value 和 onChangeText 才是受控组件。
        </Text>
        <Text style={[styles.bullet, { color: colors.text }]}>
          • keyboardType 决定弹出哪种键盘：email-address、numeric、phone-pad…
        </Text>
        <Text style={[styles.bullet, { color: colors.text }]}>
          • secureTextEntry 用于密码输入，Android 上会自动禁用截屏建议。
        </Text>
      </Card>
    </LessonLayout>
  );
}

type FieldProps = {
  label: string;
  value: string;
  onChangeText: (text: string) => void;
  placeholder?: string;
  error?: string;
  keyboardType?: 'default' | 'email-address' | 'numeric';
  secureTextEntry?: boolean;
  autoCapitalize?: 'none' | 'sentences';
};

function Field({
  label,
  value,
  onChangeText,
  placeholder,
  error,
  keyboardType = 'default',
  secureTextEntry,
  autoCapitalize = 'sentences',
}: FieldProps) {
  const { colors } = useTheme();
  return (
    <View style={styles.field}>
      <Text style={[styles.label, { color: colors.text }]}>{label}</Text>
      <TextInput
        value={value}
        onChangeText={onChangeText}
        placeholder={placeholder}
        placeholderTextColor={colors.textSecondary}
        keyboardType={keyboardType}
        secureTextEntry={secureTextEntry}
        autoCapitalize={autoCapitalize}
        autoCorrect={false}
        style={[
          styles.input,
          {
            color: colors.text,
            backgroundColor: colors.surfaceAlt,
            borderColor: error ? colors.danger : colors.border,
          },
        ]}
      />
      {error ? (
        <Text style={[styles.error, { color: colors.danger }]}>{error}</Text>
      ) : null}
    </View>
  );
}

const styles = StyleSheet.create({
  field: {
    gap: spacing.xs,
  },
  label: {
    fontSize: fontSize.sm,
    fontWeight: '600',
  },
  input: {
    borderWidth: 1,
    borderRadius: radius.md,
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.md,
    fontSize: fontSize.md,
    minHeight: 44,
  },
  error: {
    fontSize: fontSize.xs,
  },
  success: {
    borderRadius: radius.md,
    padding: spacing.md,
  },
  bullet: {
    fontSize: fontSize.md,
    lineHeight: 24,
  },
});
