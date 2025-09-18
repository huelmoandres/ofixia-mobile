// Auth utilities for Ofixia app
// This file can be imported using: import { hasRole, isProvider, getUserRole } from '@/utils/auth';

import { User } from '@/types/auth';
import { Role } from '@/types/roles';
import { Provider } from '@/types/providers';

export const hasRole = (user: User | null, roleName: string): boolean => {
  if (!user) return false;
  return user.roles.some(role => role.name === roleName);
};

export const isProvider = (user: User | null): boolean => {
  if (!user) return false;
  return user.provider !== null;
};

export const getUserRole = (user: User | null): Role | null => {
  if (!user || user.roles.length === 0) return null;
  return user.roles[0]; // Return first role, adjust logic if multiple roles are needed
};

export const isVerifiedProvider = (user: User | null): boolean => {
  if (!user || !user.provider) return false;
  return user.provider.is_verified;
};

export const getProviderRating = (user: User | null): number => {
  if (!user || !user.provider) return 0;
  return parseFloat(user.provider.rating_avg) || 0;
};

export const formatUserDisplayName = (user: User | null): string => {
  if (!user) return '';
  return user.full_name || user.email;
};

export const isActiveUser = (user: User | null): boolean => {
  if (!user) return false;
  return user.is_active;
};
