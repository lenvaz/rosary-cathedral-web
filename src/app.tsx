// Runtime configuration

import { history } from '@umijs/max';
import { Button, Flex, Result, Space, Typography } from 'antd';
import LanguageSwitcher from './components/LanguageSwitcher';
import UserAvatarDropdown from './components/UserAvatarDropdown/UserAvatarDropdown';

// Global initialization data configuration, used for Layout user information and permission initialization
// More information: https://umijs.org/docs/api/runtime-config#getinitialstate
export async function getInitialState(): Promise<{
  name: string;
  currentUser?: any;
  authLoading?: boolean;
}> {
  return {
    name: 'UmiJS Firebase Scaffold',
    authLoading: true,
  };
}

export const layout = () => {
  return {
    title: 'UmiJS Firebase Scaffold',
    layout: 'mix',
    headerRender(_: any, defaultDom: any) {
      return <div style={{ backgroundColor: '#66D49E' }}>{defaultDom}</div>;
    },
    headerTitleRender(_: any, title: any) {
      return (
        <Flex align="center" gap={16} style={{ cursor: 'pointer' }}>
          {title && (
            <Typography.Title level={5} style={{ margin: 0, color: 'white' }}>
              {title}
            </Typography.Title>
          )}
        </Flex>
      );
    },
    menu: {
      locale: true,
    },
    avatarProps: {
      render: () => {
        return (
          <Space>
            <LanguageSwitcher />
            <UserAvatarDropdown />
          </Space>
        );
      },
      size: 'small',
      className: 'bg-primary',
    },
    // Custom 403 page component - shown automatically by UmiJS when route access fails
    unAccessible: (
      <Result
        status="403"
        title="403"
        subTitle="Sorry, you do not have permission to access this page."
        extra={
          <Button
            type="primary"
            onClick={() => history.push('/')}
            style={{ backgroundColor: '#3fc68a', borderColor: '#3fc68a' }}
          >
            Back Home
          </Button>
        }
      />
    ),
  };
};
