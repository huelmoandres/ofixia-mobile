// Roles API constants for Ofixia app
// This file can be imported using: import { ROLE_ENDPOINTS } from '@/constants/roles';

export const ROLE_ENDPOINTS = {
  ROLES: '/roles',
  ROLE_BY_ID: (id: string) => `/roles/${id}`,
  USER_ROLES: (userId: string) => `/users/${userId}/roles`,
  ASSIGN_ROLE: (userId: string) => `/users/${userId}/roles`,
} as const;
