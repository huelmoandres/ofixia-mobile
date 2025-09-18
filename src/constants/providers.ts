// Providers API constants for Ofixia app
// This file can be imported using: import { PROVIDER_ENDPOINTS } from '@/constants/providers';

export const PROVIDER_ENDPOINTS = {
  PROVIDERS: '/providers',
  PROVIDER_BY_ID: (id: string) => `/providers/${id}`,
  PROVIDER_PROFILE: '/providers/profile',
  UPDATE_PROVIDER: '/providers/profile',
  VERIFY_PROVIDER: (id: string) => `/providers/${id}/verify`,
  UPLOAD_LICENSE: '/providers/upload-license',
  PROVIDER_SERVICES: (id: string) => `/providers/${id}/services`,
  ASSIGN_SERVICES: (id: string) => `/providers/${id}/services`,
} as const;
