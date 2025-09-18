// Query keys for Ofixia app
// This file can be imported using: import { queryKeys } from '@/utils/queryKeys';

export const queryKeys = {
  auth: {
    profile: 'auth-profile',
    login: 'auth-login',
    logout: 'auth-logout',
    refresh: 'auth-refresh',
  },
  users: {
    detail: 'users-detail',
    profile: 'users-profile',
    stats: 'users-stats',
    preferences: 'users-preferences',
    activity: 'users-activity',
  },
  roles: {
    all: 'roles-all',
    detail: 'roles-detail',
  },
  providers: {
    search: 'providers-search',
    detail: 'providers-detail',
  },
  products: {
    all: 'products-all',
    detail: 'products-detail',
    category: 'products-category',
  },
  categories: {
    all: 'categories-all',
    detail: 'categories-detail',
  },
  locations: {
    countries: 'locations-countries',
    provinces: 'locations-provinces',
    cities: 'locations-cities',
    search: 'locations-search',
  },
} as const;
