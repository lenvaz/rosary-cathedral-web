import slide1 from '@/assets/cathedral-images/rosary-parish-1.webp';
import slide2 from '@/assets/cathedral-images/rosary-parish-2.webp';
import slide3 from '@/assets/cathedral-images/rosary-parish-3.webp';
import { UserRole } from '@/types/enums';
import { SignupFormData } from '@/types/user';
import { auth, db } from '@/utils/firebase';
import { useIntl, useNavigate } from '@umijs/max';
import {
  Button,
  Card,
  Carousel,
  Form,
  Grid,
  Input,
  message,
  Select,
  Typography,
} from 'antd';
import { createUserWithEmailAndPassword } from 'firebase/auth';
import { doc, setDoc } from 'firebase/firestore';

const { Title } = Typography;

const Signup: React.FC = () => {
  const navigate = useNavigate();
  const intl = useIntl();
  const screens = Grid.useBreakpoint();
  const slides = [slide1, slide2, slide3];
  const outerPadding = 24;
  const fullHeight = `calc(100vh - ${outerPadding * 2}px)`;

  const onFinish = async (values: SignupFormData) => {
    try {
      if (values.password !== values.confirmPassword) {
        message.error(
          intl.formatMessage({ id: 'pages.signup.passwordMismatch' }),
        );
        return;
      }

      // Create user in Firebase Auth
      const userCredential = await createUserWithEmailAndPassword(
        auth,
        values.email,
        values.password,
      );
      const user = userCredential.user;

      // Create user document in Firestore
      const userData = {
        email: values.email,
        email_lower: values.email.toLowerCase(),
        name: values.name || '',
        name_lower: (values.name || '').toLowerCase(),
        role: values.role || UserRole.User, // Use enum with default
        status: true, // Active by default
        createdAt: new Date(),
        phoneNumber: values.phoneNumber || '',
      };

      await setDoc(doc(db, 'users', user.uid), userData);

      message.success(intl.formatMessage({ id: 'pages.signup.signupSuccess' }));
      navigate('/access/login');
    } catch (error: any) {
      message.error(
        error.message ||
          intl.formatMessage({ id: 'pages.signup.signupFailed' }),
      );
    }
  };

  return (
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
                overflowY: 'auto',
              },
            }}
          >
            <div style={{ margin: 'auto 0' }}>
              <div style={{ textAlign: 'center', marginBottom: 24 }}>
                <Title level={2} style={{ color: '#1677ff' }}>
                  Rosary Cathedral
                </Title>
                <Title
                  level={4}
                  style={{ color: '#666', fontWeight: 'normal' }}
                >
                  {intl.formatMessage({ id: 'pages.signup.title' })}
                </Title>
              </div>

              <Form
                name="signup"
                onFinish={onFinish}
                layout="vertical"
                size="large"
              >
                <Form.Item
                  label={intl.formatMessage({ id: 'pages.signup.name' })}
                  name="name"
                  rules={[
                    {
                      required: true,
                      message: intl.formatMessage({
                        id: 'pages.signup.nameRequired',
                      }),
                    },
                  ]}
                >
                  <Input placeholder="Enter your full name" />
                </Form.Item>

                <Form.Item
                  label={intl.formatMessage({ id: 'pages.signup.email' })}
                  name="email"
                  rules={[
                    {
                      required: true,
                      message: intl.formatMessage({
                        id: 'pages.signup.emailRequired',
                      }),
                    },
                    {
                      type: 'email',
                      message: intl.formatMessage({
                        id: 'pages.signup.emailInvalid',
                      }),
                    },
                  ]}
                >
                  <Input placeholder="Enter your email" />
                </Form.Item>

                <Form.Item
                  label={intl.formatMessage({ id: 'pages.signup.phone' })}
                  name="phoneNumber"
                >
                  <Input placeholder="Enter your phone number" />
                </Form.Item>

                <Form.Item
                  label={intl.formatMessage({ id: 'pages.signup.role' })}
                  name="role"
                  initialValue={UserRole.User}
                  rules={[
                    {
                      required: true,
                      message: intl.formatMessage({
                        id: 'pages.signup.roleRequired',
                      }),
                    },
                  ]}
                >
                  <Select placeholder="Select your role">
                    <Select.Option value={UserRole.User}>
                      {intl.formatMessage({ id: 'roles.user' })}
                    </Select.Option>
                    <Select.Option value={UserRole.Employee}>
                      {intl.formatMessage({ id: 'roles.employee' })}
                    </Select.Option>
                    <Select.Option value={UserRole.Manager}>
                      {intl.formatMessage({ id: 'roles.manager' })}
                    </Select.Option>
                    <Select.Option value={UserRole.Viewer}>
                      {intl.formatMessage({ id: 'roles.viewer' })}
                    </Select.Option>
                  </Select>
                </Form.Item>

                <Form.Item
                  label={intl.formatMessage({ id: 'pages.signup.password' })}
                  name="password"
                  rules={[
                    {
                      required: true,
                      message: intl.formatMessage({
                        id: 'pages.signup.passwordRequired',
                      }),
                    },
                    {
                      min: 6,
                      message: intl.formatMessage({
                        id: 'pages.signup.passwordMinLength',
                      }),
                    },
                  ]}
                >
                  <Input.Password placeholder="Enter your password" />
                </Form.Item>

                <Form.Item
                  label={intl.formatMessage({
                    id: 'pages.signup.confirmPassword',
                  })}
                  name="confirmPassword"
                  rules={[
                    {
                      required: true,
                      message: intl.formatMessage({
                        id: 'pages.signup.confirmPasswordRequired',
                      }),
                    },
                  ]}
                >
                  <Input.Password placeholder="Confirm your password" />
                </Form.Item>

                <Form.Item>
                  <Button
                    type="primary"
                    htmlType="submit"
                    style={{
                      width: '100%',
                      backgroundColor: '#1677ff',
                      borderColor: '#1677ff',
                    }}
                  >
                    {intl.formatMessage({ id: 'pages.signup.signup' })}
                  </Button>
                </Form.Item>

                <div style={{ textAlign: 'center' }}>
                  <span style={{ color: '#666' }}>
                    {intl.formatMessage({
                      id: 'pages.signup.alreadyHaveAccount',
                    })}{' '}
                  </span>
                  <Button
                    type="link"
                    onClick={() => navigate('/access/login')}
                    style={{ padding: 0, color: '#1677ff' }}
                  >
                    {intl.formatMessage({ id: 'pages.login.signin' })}
                  </Button>
                </div>
              </Form>
            </div>
          </Card>
        </div>
      </div>
    </div>
  );
};

export default Signup;
