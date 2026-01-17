// Access control logic
import { UserRole } from '@/types/enums';

export default (initialState: {
  name: string;
  currentUser?: any;
  authLoading?: boolean;
}) => {
  const { currentUser, authLoading } = initialState ?? {};

  // During auth loading, temporarily allow route access so the wrapper can render and show loader
  // The wrapper will handle showing the loader and checking permissions after loading completes
  if (authLoading === true) {
    return {
      canSeeAdmin: true, // Temporary: allows route to render during loading
      canSeeManager: true, // Temporary: allows route to render during loading
      canSeeEmployee: true, // Temporary: allows route to render during loading
      isAdmin: false, // False for menu visibility during loading
      isManager: false, // False for menu visibility during loading
      isEmployee: false, // False for menu visibility during loading
    };
  }

  // Once auth loading is complete, return actual permission values
  // The wrapper will check these values and show 403 if user doesn't have required permission
  const isAdmin = currentUser?.role === UserRole.Admin;
  const isManager = currentUser?.role === UserRole.Manager;
  const isEmployee = currentUser?.role === UserRole.Employee;

  return {
    canSeeAdmin: isAdmin,
    canSeeManager: isAdmin || isManager,
    canSeeEmployee: isAdmin || isManager || isEmployee,
    isAdmin,
    isManager,
    isEmployee,
  };
};
