import { validateForm } from '@/course/formValidation';

const valid = { name: '小千', email: 'xiaoqian@example.com', password: '123456' };

describe('validateForm', () => {
  it('全部合法时没有错误', () => {
    expect(validateForm(valid)).toEqual({});
  });

  it('昵称为空或只有空白时提示', () => {
    expect(validateForm({ ...valid, name: '' }).name).toBe('请填写昵称');
    expect(validateForm({ ...valid, name: '   ' }).name).toBe('请填写昵称');
  });

  it('邮箱格式不正确时提示', () => {
    expect(validateForm({ ...valid, email: 'abc' }).email).toBe('邮箱格式不正确');
    expect(validateForm({ ...valid, email: 'abc@' }).email).toBe('邮箱格式不正确');
    expect(validateForm({ ...valid, email: 'a@b.c' }).email).toBeUndefined();
  });

  it('密码不足 6 位时提示', () => {
    expect(validateForm({ ...valid, password: '12345' }).password).toBe('密码至少 6 位');
    expect(validateForm({ ...valid, password: '123456' }).password).toBeUndefined();
  });

  it('多个字段同时出错时全部返回', () => {
    const errors = validateForm({ name: '', email: 'x', password: '1' });
    expect(Object.keys(errors).sort()).toEqual(['email', 'name', 'password']);
  });
});
