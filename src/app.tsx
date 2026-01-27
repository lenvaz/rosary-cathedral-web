// Runtime configuration

import { history } from '@umijs/max';
import { Button, Flex, Result, Space, Typography } from 'antd';
import { onAuthStateChanged, User } from 'firebase/auth';
import LanguageSwitcher from './components/LanguageSwitcher';
import UserAvatarDropdown from './components/UserAvatarDropdown/UserAvatarDropdown';
import { getUserData } from './services/demo/UserController';
import { UserRole } from './types/enums';
import { UserData } from './types/user';
import { auth } from './utils/firebase';

// Global initialization data configuration, used for Layout user information and permission initialization
// More information: https://umijs.org/docs/api/runtime-config#getinitialstate
export async function getInitialState(): Promise<{
  name?: string;
  currentUser?: UserData;
  authLoading: boolean;
}> {
  const waitForFirstAuthState = () =>
    new Promise<User | null>((resolve) => {
      if (!auth) {
        resolve(null);
        return;
      }
      const unsubscribe = onAuthStateChanged(
        auth,
        (user) => {
          unsubscribe();
          resolve(user);
        },
        () => {
          unsubscribe();
          resolve(null);
        },
      );
    });

  try {
    const firebaseUser = await waitForFirstAuthState();

    if (!firebaseUser) {
      return {
        name: 'Rosary Cathedral',
        currentUser: undefined,
        authLoading: false,
      };
    }

    const res = await getUserData({ userId: firebaseUser.uid });
    if (res?.success && res.data) {
      const firestoreUser = res.data as any;
      const userInfo: UserData = {
        id: firebaseUser.uid,
        email: firestoreUser.email || firebaseUser.email || '',
        name: firestoreUser.name || '',
        role: firestoreUser.role || UserRole.User,
        status: firestoreUser.status ?? true,
        phoneNumber: firestoreUser.phoneNumber,
        createdAt: firestoreUser.createdAt?.toDate?.() || new Date(),
        updatedAt: firestoreUser.updatedAt?.toDate?.(),
      };

      return {
        name: 'Rosary Cathedral',
        currentUser: userInfo,
        authLoading: false,
      };
    }

    return {
      name: 'Rosary Cathedral',
      currentUser: undefined,
      authLoading: false,
    };
  } catch {
    return {
      name: 'Rosary Cathedral',
      currentUser: undefined,
      authLoading: false,
    };
  }
}

export const layout = () => {
  return {
    title: 'Rosary Cathedral',
    layout: 'mix',
    headerRender(_: any, defaultDom: any) {
      return <div style={{ backgroundColor: '#1677ff' }}>{defaultDom}</div>;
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
            style={{ backgroundColor: '#1677ff', borderColor: '#1677ff' }}
          >
            Back Home
          </Button>
        }
      />
    ),
  };
};
