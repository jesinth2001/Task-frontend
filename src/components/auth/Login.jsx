import React, { useState } from 'react'
import './login.css'
import { LockOutlined, UserOutlined } from '@ant-design/icons';
import { Checkbox, Form, Input } from 'antd';
import AppButton from '../common/AppButton';
import { loginValidationRules } from './auth.services';
import { authLogin } from '../../store/thunks/auth';
import { useDispatch } from 'react-redux';
import { showAlert } from '../../utility/toast';
import { Link } from 'react-router-dom';

const Login = () => {
  const [isLoading, setIsLoading] = useState(false);
  const dispatch = useDispatch();

  const onFinish = async (values) => {
    setIsLoading(true);
    try {
      const res = await dispatch(authLogin(values)).unwrap();
      showAlert("success", "Login successful!");
    } catch (err) {
      showAlert("error", err);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className='login-page'>
      <div className='login-form'>
        <Form
          name="login"
          initialValues={{ remember: true }}
          onFinish={onFinish}
        >
          <Form.Item
            name="email"
            rules={loginValidationRules.email}
          >
            <Input className='login-input' prefix={<UserOutlined />} placeholder="Username" />
          </Form.Item>
          <Form.Item
            name="password"
            rules={loginValidationRules.password}
          >
            <Input className='login-input' prefix={<LockOutlined />} type="password" placeholder="Password" />
          </Form.Item>
          <Form.Item>
            <Form.Item name="remember" valuePropName="checked" noStyle>
              <Checkbox>Remember me</Checkbox>
            </Form.Item>
          </Form.Item>
          <Form.Item>
            <AppButton
              block
              value='Login'
              className="appbutton"
              htmlType="submit"
              isLoading={isLoading}
            />
          </Form.Item>
        </Form>
        <div style={{ textAlign: "center", marginTop: 10 }}>
          Don't have an account?{" "}
          <Link to="/signup" style={{ color: "#1890ff" }}>
            Sign Up
          </Link>
        </div>
      </div>
    </div>
  )
}

export default Login