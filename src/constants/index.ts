// Main constants for Ofixia app
// This file can be imported using: import { API_BASE_URL } from '@/constants';

// API Configuration
import { API_CONFIG } from '@/config/api';

export const API_BASE_URL = API_CONFIG.BASE_URL;

// App Configuration
export const APP_NAME = 'Ofixia';
export const APP_VERSION = '1.0.0';

// Storage Keys
export const STORAGE_KEYS = {
  AUTH_TOKEN: 'auth_token',
  REFRESH_TOKEN: 'refresh_token',
  USER_DATA: 'user_data',
  THEME_MODE: 'theme_mode',
  UI_STORAGE: 'ui-storage',
} as const;

// Pagination
export const DEFAULT_PAGE_SIZE = 12;
export const MAX_PAGE_SIZE = 100;

// Timeouts
export const API_TIMEOUT = 10000; // 10 seconds
export const CACHE_STALE_TIME = 5 * 60 * 1000; // 5 minutes
export const CACHE_GC_TIME = 10 * 60 * 1000; // 10 minutes
