import Taro from '@tarojs/taro';
import { View, Input, Button, Text } from '@tarojs/components';
import { useState } from 'react';
import './index.scss';

interface LoginParams {
  email: string;
  password: string;
}

const LoginPage = () => {
  // 表单状态
  const [formData, setFormData] = useState<LoginParams>({
    email: '1942938371@qq.com',
    password: '123456',
  });

  // 加载状态
  const [loading, setLoading] = useState<boolean>(false);

  // 错误信息
  const [errorMsg, setErrorMsg] = useState<string>('');

  // 处理输入变化
  const handleInputChange = (field: keyof LoginParams, value: string) => {
    setFormData(prev => ({
      ...prev,
      [field]: value,
    }));
    // 清除错误信息
    setErrorMsg('');
  };

  // 表单验证
  const validateForm = (): boolean => {
    if (!formData.email.trim()) {
      setErrorMsg('请输入用户名');
      return false;
    }

    if (!formData.password) {
      setErrorMsg('请输入密码');
      return false;
    }

    return true;
  };

  // 处理登录
  const handleLogin = async () => {
    // 表单验证
    if (!validateForm()) return;

    try {
      setLoading(true);
      setErrorMsg('');
      const params = {
        loginType: 'EMAIL_PASSWORD',
        password: formData.password,
        email: formData.email
      };
      const result:any = Taro.request({
        url: 'https://www.telehire.cn/api/auth/login_or_register',
        method: 'POST',
        data: params,
        header: {
          'Content-Type': 'application/json',}
        }
      )
      // 调用登录接口
      // const result = await login(params);

      // 保存登录信息
      Taro.setStorageSync('token', result.token);
      Taro.setStorageSync('userInfo', result.user);

      // 显示成功提示
      Taro.showToast({
        title: '登录成功',
        icon: 'success',
        duration: 1500,
      });

      // 跳转首页
      setTimeout(() => {
        Taro.navigateBack() || Taro.navigateTo({ url: '/pages/index/index' });
      }, 1500);

    } catch (error: any) {
      // 显示错误信息
      setErrorMsg(error.message || '登录失败，请重试');
    } finally {
      setLoading(false);
    }
  };

  return (
    <View className="login-container">
      <View className="login-title">用户登录</View>

      {errorMsg && (
        <View className="error-message">
          <Text>{errorMsg}</Text>
        </View>
      )}

      <View className="input-group">
        <Input
          className="input-item"
          placeholder="请输入用户名"
          value={formData.email}
          onConfirm={(e) => handleInputChange('email', e.detail.value)}
          onChange={(e) => handleInputChange('email', e.detail.value)}
        />
      </View>

      <View className="input-group">
        <Input
          className="input-item"
          placeholder="请输入密码"
          value={formData.password}
          onConfirm={(e) => handleInputChange('password', e.detail.value)}
          onChange={(e) => handleInputChange('password', e.detail.value)}
          password
        />
      </View>

      <Button
        className="login-button"
        loading={loading}
        onClick={handleLogin}
        disabled={loading}
      >
        登录
      </Button>

      <View className="login-footer">
        <Text className="register-link" onClick={() => Taro.navigateTo({ url: '/pages/register/index' })}>
          还没有账号？立即注册
        </Text>
        <Text className="forgot-password" onClick={() => Taro.navigateTo({ url: '/pages/forgot-password/index' })}>
          忘记密码？
        </Text>
      </View>
    </View>
  );
};

export default LoginPage;
