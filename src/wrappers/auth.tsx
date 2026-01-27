import {
  history,
  Navigate,
  Outlet,
  useAccess,
  useLocation,
  useModel,
} from '@umijs/max';
import { Button, Result } from 'antd';
import React from 'react';

const MainLayout = React.memo(() => {
  return <Outlet />;
});

// Map routes to their required access permissions
// This should match the access properties defined in .umirc.ts routes
const routeAccessMap: Record<string, string> = {
  '/users': 'canSeeManager',
  // Add more routes here as needed - they will be automatically checked
  // '/admin': 'canSeeAdmin',
  // '/reports': 'canSeeEmployee',
};

const useAuthWrapper = () => {
  const { userData, loading } = useModel('auth');
  const access = useAccess();
  const location = useLocation();

  // Show loader while auth is loading
  if (loading) {
    return <div>Loading...</div>;
  }

  // Redirect to login if no user data
  if (!userData) {
    return <Navigate to={'/access/login'} />;
  }

  // Redirect if user account is inactive
  if (!userData?.status) {
    return <Navigate to={'/access/account-not-active'} />;
  }

  // Check route access permissions after loading completes
  // This ensures protected routes show 403 if user doesn't have permission
  const currentPath = location.pathname;
  const requiredAccess = routeAccessMap[currentPath];

  if (requiredAccess) {
    const hasAccess = (access as Record<string, boolean>)[requiredAccess];
    if (!hasAccess) {
      return (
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
      );
    }
  }

  return <MainLayout />;
};

export default useAuthWrapper;
