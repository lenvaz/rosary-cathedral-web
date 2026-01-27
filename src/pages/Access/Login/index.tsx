import slide1 from '@/assets/cathedral-images/rosary-parish-1.webp';
import slide2 from '@/assets/cathedral-images/rosary-parish-2.webp';
import slide3 from '@/assets/cathedral-images/rosary-parish-3.webp';
import logoImage from '@/assets/logo.png';
import { LoginFormData } from '@/types/user';
import { useIntl, useModel, useNavigate } from '@umijs/max';
import {
  Button,
  Card,
  Carousel,
  Form,
  Grid,
  Image,
  Input,
  Spin,
  Typography,
  message,
} from 'antd';
import { useEffect } from 'react';

const { Title } = Typography;

const Login: React.FC = () => {
  const navigate = useNavigate();
  const intl = useIntl();
  const { login, loginLoading, userData } = useModel('auth');
  const screens = Grid.useBreakpoint();
  const slides = [slide1, slide2, slide3];
  const outerPadding = 24;
  const fullHeight = `calc(100vh - ${outerPadding * 2}px)`;

  // If user is already logged in, redirect to home
  useEffect(() => {
    console.log('userData', userData);
    if (userData?.id) {
      navigate('/');
    }
  }, [loginLoading, userData]);

  const onFinish = async (values: LoginFormData) => {
    try {
      await login(values.email, values.password);
      message.success(intl.formatMessage({ id: 'pages.login.loginSuccess' }));
      setTimeout(() => {
        navigate('/');
      }, 300);
    } catch (error: any) {
      message.error(
        error.message || intl.formatMessage({ id: 'pages.login.loginFailed' }),
      );
    }
  };

  return (
    <Spin spinning={loginLoading}>
      <div
        style={{
          minHeight: '100vh',
          backgroundColor: '#f0f2f5',
          padding: outerPadding,
          display: 'flex',
          justifyContent: 'center',
          alignItems: 'center',
        }}
      >
        <div
          style={{
            width: '100%',
            display: 'grid',
            gridTemplateColumns: screens.md ? '2fr 1fr' : '1fr',
            gap: screens.md ? 32 : 16,
            alignItems: 'stretch',
            minHeight: fullHeight,
          }}
        >
          {screens.md && (
            <div
              style={{
                borderRadius: 18,
                overflow: 'hidden',
                height: fullHeight,
                boxShadow: '0 8px 24px rgba(0,0,0,0.10)',
                backgroundColor: '#111827',
              }}
            >
              <Carousel autoplay dots>
                {slides.map((src) => (
                  <div key={src}>
                    <div
                      style={{
                        height: fullHeight,
                        backgroundImage: `url(${src})`,
                        backgroundSize: 'cover',
                        backgroundPosition: 'center',
                      }}
                    />
                  </div>
                ))}
              </Carousel>
            </div>
          )}

          <div
            style={{
              display: 'flex',
              justifyContent: 'center',
              alignItems: 'center',
              minHeight: fullHeight,
            }}
          >
            <Card
              style={{
                width: '100%',
                height: fullHeight,
                boxShadow: '0 4px 8px rgba(0,0,0,0.1)',
              }}
              styles={{
                body: {
                  height: '100%',
                  display: 'flex',
                  flexDirection: 'column',
                  justifyContent: 'center',
                },
              }}
            >
              <div style={{ textAlign: 'center', marginBottom: 24 }}>
                <Image
                  src={logoImage}
                  style={{ width: 100, height: 100 }}
                  preview={false}
                />
                <Title level={2} style={{ color: '#1677ff' }}>
                  Rosary Cathedral
                </Title>
                <Title
                  level={4}
                  style={{ color: '#666', fontWeight: 'normal' }}
                >
                  {intl.formatMessage({ id: 'pages.login.title' })}
                </Title>
              </div>

              <Form
                name="login"
                onFinish={onFinish}
                layout="vertical"
                size="large"
              >
                <Form.Item
                  label={intl.formatMessage({ id: 'pages.login.email' })}
                  name="email"
                  rules={[
                    {
                      required: true,
                      message: intl.formatMessage({
                        id: 'pages.login.emailRequired',
                      }),
                    },
                    {
                      type: 'email',
                      message: intl.formatMessage({
                        id: 'pages.login.emailInvalid',
                      }),
                    },
                  ]}
                >
                  <Input placeholder="Enter your email" />
                </Form.Item>

                <Form.Item
                  label={intl.formatMessage({ id: 'pages.login.password' })}
                  name="password"
                  rules={[
                    {
                      required: true,
                      message: intl.formatMessage({
                        id: 'pages.login.passwordRequired',
                      }),
                    },
                  ]}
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
                      backgroundColor: '#1677ff',
                      borderColor: '#1677ff',
                    }}
                  >
                    {intl.formatMessage({ id: 'pages.login.signin' })}
                  </Button>
                </Form.Item>

                {/* <div style={{ textAlign: 'center' }}>
                  <span style={{ color: '#666' }}>Don't have an account? </span>
                  <Button
                    type="link"
                    onClick={() => navigate('/access/signup')}
                    style={{ padding: 0, color: '#1677ff' }}
                  >
                    Sign Up
                  </Button>
                </div> */}
              </Form>
            </Card>
          </div>
        </div>
      </div>
    </Spin>
  );
};

export default Login;
