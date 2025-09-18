// Requests API constants for Ofixia app
// This file can be imported using: import { REQUEST_ENDPOINTS } from '@/constants/requests';

export const REQUEST_ENDPOINTS = {
  // Category Requests
  CATEGORY_REQUESTS: '/category-requests',
  CATEGORY_REQUEST_BY_ID: (id: string) => `/category-requests/${id}`,
  CATEGORY_REQUESTS_ADMIN: '/category-requests/admin',
  
  // Service Requests
  SERVICE_REQUESTS: '/service-requests-new',
  SERVICE_REQUEST_BY_ID: (id: string) => `/service-requests-new/${id}`,
  SERVICE_REQUESTS_ADMIN: '/service-requests-new/admin',
} as const;
