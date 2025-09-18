// API service for Ofixia app
// This file can be imported using: import { apiService } from '@/services/api';

import axios, { AxiosInstance, AxiosRequestConfig, AxiosResponse, AxiosError } from 'axios';
import { API_BASE_URL, API_TIMEOUT } from '../constants';
import { AUTH_ENDPOINTS } from '@/constants/auth';
import { useAuthStore } from '@/store/auth';
import { ApiResponse } from '@/types/common';
import { AuthResponse } from '@/types/auth';

// Import types directly from the common types file
interface ApiErrorResponse {
  data: null;
  status: 'error';
  message: string;
  statusCode: number;
}

const isApiError = (response: any): response is ApiErrorResponse => {
  return response?.status === 'error' && response?.data === null;
};

// Custom error class for API errors
export class ApiError extends Error {
  public statusCode: number;
  public message: string;
  public data: any;

  constructor(errorResponse: ApiErrorResponse) {
    super(errorResponse.message);
    this.name = 'ApiError';
    this.statusCode = errorResponse.statusCode;
    this.message = errorResponse.message;
    this.data = errorResponse.data;
  }
}

class ApiService {
  private api: AxiosInstance;
  private isRefreshing: boolean;
  private refreshPromise: Promise<string> | null;

  constructor() {
    this.api = axios.create({
      baseURL: API_BASE_URL,
      timeout: API_TIMEOUT,
      headers: {
        'Content-Type': 'application/json',
      },
    });

    this.isRefreshing = false;
    this.refreshPromise = null;

    this.setupInterceptors();
  }

  private setupInterceptors(): void {
    // Request interceptor
    this.api.interceptors.request.use(
      async (config) => {
        const { token } = useAuthStore.getState();
        if (token) config.headers.Authorization = `Bearer ${token}`;
        return config;
      },
      (error) => {
        console.error('🚨 Request interceptor error:', error);
        return Promise.reject(error);
      }
    );

    // Response interceptor
    this.api.interceptors.response.use(
      (response: AxiosResponse) => {
        // Check if the response is an error from our backend
        if (isApiError(response.data)) {
          console.error('🚨 Backend error response:', response.data);
          throw new ApiError(response.data);
        }
        return response;
      },
      async (error: AxiosError) => {
        console.error('🚨 Response interceptor error:', error);
        const originalRequest = error.config as AxiosRequestConfig & { _retry?: boolean };

        // Handle 401 Unauthorized with refresh token flow
        if (error.response?.status === 401 && originalRequest) {
          // Avoid infinite loop and skip for refresh endpoint
          const isRefreshRequest = typeof originalRequest.url === 'string' && originalRequest.url.endsWith(AUTH_ENDPOINTS.REFRESH_TOKEN);
          if (originalRequest._retry || isRefreshRequest) {
            this.handleLogout();
            return Promise.reject(error);
          }

          originalRequest._retry = true;

          try {
            const newAccessToken = await this.refreshAccessToken();
            // Retry original request with new token
            if (!originalRequest.headers) originalRequest.headers = {};
            (originalRequest.headers as Record<string, string>)['Authorization'] = `Bearer ${newAccessToken}`;
            return this.api.request(originalRequest);
          } catch (refreshError) {
            this.handleLogout();
            return Promise.reject(refreshError);
          }
        }

        // If backend returned our structured error, throw typed error
        if (error.response?.data && isApiError(error.response.data)) {
          throw new ApiError(error.response.data);
        }

        // For other errors, create a generic error
        const genericError: ApiErrorResponse = {
          data: null,
          status: 'error',
          message: error.message || 'An unexpected error occurred',
          statusCode: error.response?.status || 500,
        };
        
        throw new ApiError(genericError);
      }
    );
  }

  private async refreshAccessToken(): Promise<string> {
    if (this.isRefreshing && this.refreshPromise) {
      return this.refreshPromise;
    }

    const { refreshToken } = useAuthStore.getState();
    if (!refreshToken) {
      return Promise.reject(new Error('Missing refresh token'));
    }

    this.isRefreshing = true;
    this.refreshPromise = new Promise<string>(async (resolve, reject) => {
      try {
        const response = await axios.post<ApiResponse<AuthResponse>>(
          `${API_BASE_URL}${AUTH_ENDPOINTS.REFRESH_TOKEN}`,
          { refresh_token: refreshToken },
          { headers: { 'Content-Type': 'application/json' }, timeout: API_TIMEOUT }
        );
        const { token: newToken, refresh_token: newRefreshToken } = response.data.data;
        useAuthStore.getState().setTokens(newToken, newRefreshToken);
        resolve(newToken);
      } catch (err) {
        reject(err);
      } finally {
        this.isRefreshing = false;
        this.refreshPromise = null;
      }
    });

    return this.refreshPromise;
  }

  private handleLogout(): void {
    const { logout } = useAuthStore.getState();
    logout();
  }

  async get<T>(url: string, config?: AxiosRequestConfig): Promise<T> {
    try {
      const response = await this.api.get<T>(url, config);
      return response.data;
    } catch (error) {
      console.error(`🚨 GET ${url} error:`, error);
      throw error;
    }
  }

  async post<T>(url: string, data?: any, config?: AxiosRequestConfig): Promise<T> {
    try {
      const response = await this.api.post<T>(url, data, config);
      return response.data;
    } catch (error) {
      console.error(`🚨 POST ${url} error:`, error);
      throw error;
    }
  }

  async put<T>(url: string, data?: any, config?: AxiosRequestConfig): Promise<T> {
    try {
      const response = await this.api.put<T>(url, data, config);
      return response.data;
    } catch (error) {
      console.error(`🚨 PUT ${url} error:`, error);
      throw error;
    }
  }

  async patch<T>(url: string, data?: any, config?: AxiosRequestConfig): Promise<T> {
    try {
      const response = await this.api.patch<T>(url, data, config);
      return response.data;
    } catch (error) {
      console.error(`🚨 PATCH ${url} error:`, error);
      throw error;
    }
  }

  async delete<T>(url: string, config?: AxiosRequestConfig): Promise<T> {
    try {
      const response = await this.api.delete<T>(url, config);
      return response.data;
    } catch (error) {
      console.error(`🚨 DELETE ${url} error:`, error);
      throw error;
    }
  }
}

export const apiService = new ApiService();
