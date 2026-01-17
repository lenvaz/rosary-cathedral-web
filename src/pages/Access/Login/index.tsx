import { LoginFormData } from '@/types/user';
import { useModel, useNavigate } from '@umijs/max';
import { Button, Card, Form, Input, Typography, message } from 'antd';

const { Title } = Typography;

const Login: React.FC = () => {
  const navigate = useNavigate();
  const { login, loginLoading } = useModel('auth');

  const onFinish = async (values: LoginFormData) => {
    try {
      await login(values.email, values.password);
      message.success('Login successful!');
      setTimeout(() => {
        navigate('/');
      }, 300);
    } catch (error: any) {
      message.error(error.message || 'Login failed');
    }
  };

  return (
    <div
      style={{
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
        minHeight: '100vh',
        backgroundColor: '#f0f2f5',
      }}
    >
      <Card style={{ width: 400, boxShadow: '0 4px 8px rgba(0,0,0,0.1)' }}>
        <div style={{ textAlign: 'center', marginBottom: 24 }}>
          <Title level={2} style={{ color: '#3fc68a' }}>
            UmiJS Firebase Scaffold
          </Title>
          <Title level={4} style={{ color: '#666', fontWeight: 'normal' }}>
            Sign in to your account
          </Title>
        </div>

        <Form name="login" onFinish={onFinish} layout="vertical" size="large">
          <Form.Item
            label="Email"
            name="email"
            rules={[
              { required: true, message: 'Please input your email!' },
              { type: 'email', message: 'Please enter a valid email!' },
            ]}
          >
            <Input placeholder="Enter your email" />
          </Form.Item>

          <Form.Item
            label="Password"
            name="password"
            rules={[{ required: true, message: 'Please input your password!' }]}
          >
            <Input.Password placeholder="Enter your password" />
          </Form.Item>

          <Form.Item>
            <Button
              type="primary"
              htmlType="submit"
              loading={loginLoading}
              style={{
                width: '100%',
                backgroundColor: '#3fc68a',
                borderColor: '#3fc68a',
              }}
            >
              Sign In
            </Button>
          </Form.Item>

          {/* <div style={{ textAlign: 'center' }}>
            <span style={{ color: '#666' }}>Don't have an account? </span>
            <Button
              type="link"
              onClick={() => navigate('/access/signup')}
              style={{ padding: 0, color: '#3fc68a' }}
            >
              Sign Up
            </Button>
          </div> */}
        </Form>
      </Card>
    </div>
  );
};

export default Login;
