// Categories API constants for Ofixia app
// This file can be imported using: import { CATEGORY_ENDPOINTS } from '@/constants/categories';

export const CATEGORY_ENDPOINTS = {
  CATEGORIES: '/categories',
  CATEGORY_BY_ID: (id: string) => `/categories/${id}`,
  CATEGORY_CHILDREN: (id: string) => `/categories/${id}/children`,
  CATEGORY_SERVICES: (id: string) => `/categories/${id}/services`,
  UPLOAD_ICON: '/categories/upload-icon',
} as const;
