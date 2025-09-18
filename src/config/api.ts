// API Configuration for Ofixia app
// This file can be imported using: import { API_CONFIG } from '@/config/api';

// Development IP Configuration
// Change this to your machine's IP address when testing on physical devices
const DEV_IP = '192.168.1.20'; // Your machine's IP address
const DEV_PORT = '3000';

// API Configuration
export const API_CONFIG = {
  // Base URL for API calls
  BASE_URL: process.env.EXPO_PUBLIC_API_URL || 
    (__DEV__ ? `http://${DEV_IP}:${DEV_PORT}/api` : 'http://localhost:3000/api'),
  
  // Timeout for API requests
  TIMEOUT: 10000, // 10 seconds
  
  // Development settings
  DEV_MODE: __DEV__,
  DEV_IP,
  DEV_PORT,
} as const;

// Helper function to get the current API URL
export const getApiUrl = (): string => {
  return API_CONFIG.BASE_URL;
};

// Helper function to check if we're in development mode
export const isDevelopment = (): boolean => {
  return API_CONFIG.DEV_MODE;
};
