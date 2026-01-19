import { UserOutlined } from '@ant-design/icons';
import { useModel, useNavigate } from '@umijs/max';
import { Button, Dropdown, MenuProps, Spin, Typography } from 'antd';
import { useState } from 'react';

const UserAvatarDropdown = () => {
  const [spinning, setSpinning] = useState(false);
  const navigate = useNavigate();
  const { userData, logout } = useModel('auth');

  const handleLogout = async () => {
    try {
      setSpinning(true);
      await logout();
      setTimeout(() => {
        navigate('/access/login');
      }, 300);
    } catch (error) {
      console.log('Error:logout', error);
    } finally {
      setSpinning(false);
    }
  };

  const items: MenuProps['items'] = [
    {
      label: (
        <div onClick={handleLogout} className="px-2">
          <Spin spinning={spinning}>Logout</Spin>
        </div>
      ),
      key: 'logout',
    },
  ].filter((i) => i); // Filter out falsey values

  return (
    <Dropdown menu={{ items }} trigger={['click']} placement="bottomRight">
      <Button
        className="text-white"
        type="text"
        onClick={(e) => e.preventDefault()}
      >
        <UserOutlined />{' '}
        <Typography.Text style={{ color: 'white' }}>
          {userData?.email || 'User'}
        </Typography.Text>
      </Button>
    </Dropdown>
  );
};

export default UserAvatarDropdown;
