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
    title: 'Rosary Cathedral',
  },
  favicons: ['/favicon.ico'],
  routes: [
    {
      path: '/',
      redirect: '/home',
      wrappers: ['@/wrappers/auth'],
    },
    {
      name: 'Home',
      path: '/home',
      wrappers: ['@/wrappers/auth'],
      component: '@/layouts/index',
      flatMenu: true,
      routes: [
        {
          name: 'Dashboard',
          path: '',
          component: './Home',
          access: 'canSeeManager',
          showInMenu: true,
        },
        {
          name: 'Parish Registrations',
          path: 'certificates/parish-registrations',
          component: './Certificates/ParishRegistrations',
          access: 'canSeeManager',
        },
        {
          name: 'Baptism Certificates',
          path: 'certificates/baptism-certificates',
          component: './Certificates/BaptismCertificates',
          access: 'canSeeManager',
        },
        {
          name: 'Marriage Certificates',
          path: 'certificates/marriage-certificates',
          component: './Certificates/MarriageCertificates',
          access: 'canSeeManager',
        },
        {
          name: 'Burial Certificates',
          path: 'certificates/burial-certificates',
          component: './Certificates/BurialCertificates',
          access: 'canSeeManager',
        },
        {
          name: 'Users',
          path: 'users',
          component: './Users',
          access: 'canSeeManager',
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
