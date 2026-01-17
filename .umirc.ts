import { defineConfig } from '@umijs/max';

export default defineConfig({
  locale: {
    default: 'en-US',
    antd: true,
    title: true,
    baseNavigator: true,
    baseSeparator: '-',
  },
  antd: {
    configProvider: {
      componentSize: 'large',
    },
    theme: {
      token: {
        colorPrimary: '#3fc68a',
        colorInfo: '#3fc68a',
      },
    },
  },
  access: {},
  model: {},
  initialState: {},
  request: {},
  layout: {
    title: 'UmiJS Firebase Scaffold',
  },
  favicons: ['/favicon.ico'],
  routes: [
    {
      name: 'Home',
      path: '/',
      wrappers: ['@/wrappers/auth'],
      component: '@/layouts/index',
      flatMenu: true,
      routes: [
        {
          name: 'Dashboard',
          path: '/',
          component: './Home',
        },
        {
          name: 'Access Demo',
          path: '/access',
          component: './Access',
        },
        {
          name: 'CRUD Example',
          path: '/table',
          component: './Table',
        },
        {
          name: 'Users',
          path: '/users',
          component: './Users',
          access: 'canSeeManager',
        },
        {
          name: 'PDF Demo',
          path: '/pdf-demo',
          component: './PDFDemo',
        },
      ],
    },
    {
      name: 'Login',
      path: '/access/login',
      component: './Access/Login',
      hideInMenu: true,
      layout: false,
    },
    {
      name: 'Account Not Active',
      path: '/access/account-not-active',
      component: './Access/AccountNotActive',
      hideInMenu: true,
      layout: false,
    },
  ],
  npmClient: 'pnpm',
  esbuildMinifyIIFE: true,
});
