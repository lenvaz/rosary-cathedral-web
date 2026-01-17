import { UserRole } from '@/types/enums';
import { SignupFormData } from '@/types/user';
import { auth, db } from '@/utils/firebase';
import { useNavigate } from '@umijs/max';
import { Button, Card, Form, Input, message, Select, Typography } from 'antd';
import { createUserWithEmailAndPassword } from 'firebase/auth';
import { doc, setDoc } from 'firebase/firestore';

const { Title } = Typography;

const Signup: React.FC = () => {
  const navigate = useNavigate();

  const onFinish = async (values: SignupFormData) => {
    try {
      if (values.password !== values.confirmPassword) {
        message.error('Passwords do not match!');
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

      message.success('Account created successfully!');
      navigate('/access/login');
    } catch (error: any) {
      message.error(error.message || 'Signup failed');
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
            Create your account
          </Title>
        </div>

        <Form name="signup" onFinish={onFinish} layout="vertical" size="large">
          <Form.Item
            label="Name"
            name="name"
            rules={[{ required: true, message: 'Please input your name!' }]}
          >
            <Input placeholder="Enter your full name" />
          </Form.Item>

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

          <Form.Item label="Phone Number (Optional)" name="phoneNumber">
            <Input placeholder="Enter your phone number" />
          </Form.Item>

          <Form.Item
            label="Role"
            name="role"
            initialValue={UserRole.User}
            rules={[{ required: true, message: 'Please select a role!' }]}
          >
            <Select placeholder="Select your role">
              <Select.Option value={UserRole.User}>User</Select.Option>
              <Select.Option value={UserRole.Employee}>Employee</Select.Option>
              <Select.Option value={UserRole.Manager}>Manager</Select.Option>
              <Select.Option value={UserRole.Viewer}>Viewer</Select.Option>
            </Select>
          </Form.Item>

          <Form.Item
            label="Password"
            name="password"
            rules={[
              { required: true, message: 'Please input your password!' },
              { min: 6, message: 'Password must be at least 6 characters!' },
            ]}
          >
            <Input.Password placeholder="Enter your password" />
          </Form.Item>

          <Form.Item
            label="Confirm Password"
            name="confirmPassword"
            rules={[
              { required: true, message: 'Please confirm your password!' },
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
                backgroundColor: '#3fc68a',
                borderColor: '#3fc68a',
              }}
            >
              Sign Up
            </Button>
          </Form.Item>

          <div style={{ textAlign: 'center' }}>
            <span style={{ color: '#666' }}>Already have an account? </span>
            <Button
              type="link"
              onClick={() => navigate('/access/login')}
              style={{ padding: 0, color: '#3fc68a' }}
            >
              Sign In
            </Button>
          </div>
        </Form>
      </Card>
    </div>
  );
};

export default Signup;
