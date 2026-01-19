import logoImage from '@/assets/logo.png';
import { useNavigate } from '@umijs/max';
import { Button, Flex, Image, Typography } from 'antd';
import React from 'react';

const { Title, Paragraph } = Typography;

const AccountNotActive: React.FC = () => {
  const navigate = useNavigate();

  return (
    <div style={{ margin: 'auto', padding: '2rem', textAlign: 'center' }}>
      <Flex justify="center">
        <Image
          src={logoImage}
          alt="logo"
          style={{ width: 150, margin: 'auto', display: 'block' }}
          preview={false}
        />
      </Flex>

      <Title level={2} style={{ color: '#ff4d4f', marginTop: '2rem' }}>
        Account Disabled
      </Title>

      <Flex vertical style={{ width: '100%' }}>
        <Paragraph style={{ fontSize: '16px', color: '#666', marginBottom: 0 }}>
          Your account is currently inactive and requires administrator
          approval.
        </Paragraph>

        <Paragraph style={{ fontSize: '16px', color: '#666', marginBottom: 0 }}>
          Please contact your administrator to activate your account.
        </Paragraph>
      </Flex>

      <Button
        style={{ marginTop: '2rem' }}
        onClick={() => {
          navigate('/access/login');
        }}
      >
        Login
      </Button>
    </div>
  );
};

export default AccountNotActive;
