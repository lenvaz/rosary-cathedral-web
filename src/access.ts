// Access control logic
import { UserRole } from '@/types/enums';

export default (initialState: {
  name: string;
  currentUser?: any;
  authLoading?: boolean;
}) => {
  const { currentUser } = initialState ?? {};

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
