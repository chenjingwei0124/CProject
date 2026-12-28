/**
 * 第 04 课用到的表单校验逻辑。
 * 放在独立模块里，组件和单元测试都可以直接引用。
 */

export type FormState = {
  name: string;
  email: string;
  password: string;
};

export type FormErrors = Partial<Record<keyof FormState, string>>;

/** 校验注册表单；返回空对象表示全部通过。 */
export function validateForm(values: FormState): FormErrors {
  const errors: FormErrors = {};
  if (!values.name.trim()) {
    errors.name = '请填写昵称';
  }
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email.trim())) {
    errors.email = '邮箱格式不正确';
  }
  if (values.password.length < 6) {
    errors.password = '密码至少 6 位';
  }
  return errors;
}
