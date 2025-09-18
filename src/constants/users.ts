// Users API constants for Ofixia app
// This file can be imported using: import { USER_ENDPOINTS } from '@/constants/users';

export const USER_ENDPOINTS = {
  USERS: '/users',
  USER_BY_ID: (id: string) => `/users/${id}`,
  USER_PROFILE: '/users/profile',
  UPDATE_PROFILE: '/users/profile',
  UPLOAD_AVATAR: '/users/upload-avatar',
  USER_STATS: (id: string) => `/users/${id}/stats`,
  USER_PREFERENCES: '/users/preferences',
  UPDATE_PREFERENCES: '/users/preferences',
  USER_ACTIVITY: '/users/activity',
} as const;
