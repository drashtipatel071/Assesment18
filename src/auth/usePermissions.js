import { useAuth } from './AuthContext';

export const usePermissions = () => {
  const { user } = useAuth();
  
  const role = user?.role || 'Guest';

  const permissions = {
    // Admin specific
    canManageUsers: role === 'Admin',
    canManageProducts: role === 'Admin',
    canViewAnalytics: role === 'Admin',
    
    // User specific
    canViewOrders: role === 'User' || role === 'Admin',
    canEditProfile: role === 'User' || role === 'Admin',
  };

  return permissions;
};
