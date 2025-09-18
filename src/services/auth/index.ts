// Auth service for Ofixia app
// This file can be imported using: import { authService } from '@/services/auth';

import { apiService, ApiError } from '@/services/api';
import { AUTH_ENDPOINTS } from '@/constants/auth';
import { 
  User, 
  AuthResponse, 
  LoginCredentials, 
  RegisterCredentials,
  UserRegisterRequest,
  ProviderRegisterRequest
} from '@/types/auth';
import { ApiResponse } from '@/types/common';
import { getCountryById } from '@/constants/countries';

export const authService = {
  /**
   * Login user with email and password
   * @param credentials - Login credentials
   * @returns Promise<AuthResponse> - User data and token
   * @throws ApiError - When login fails
   */
  login: async (credentials: LoginCredentials): Promise<AuthResponse> => {
    try {
      const response: ApiResponse<AuthResponse> = await apiService.post(AUTH_ENDPOINTS.LOGIN, credentials);
      return response.data;
    } catch (error) {
      console.error('🔐 login error:', error);
      if (error instanceof ApiError) {
        console.error(`🔐 API Error ${error.statusCode}: ${error.message}`);
      }
      throw error;
    }
  },

  /**
   * Register new user or provider based on userType
   * @param userData - Registration data with userType
   * @returns Promise<AuthResponse> - User data and token
   * @throws ApiError - When registration fails
   */
  register: async (userData: RegisterCredentials): Promise<AuthResponse> => {
    try {
      let endpoint: string;
      let requestData: UserRegisterRequest | ProviderRegisterRequest;

      // Get country code for phone
      const country = getCountryById(userData.phone_country || 'UY');
      const fullPhone = country ? `${country.code}${userData.phone}` : userData.phone;

      if (userData.userType === 'user') {
        endpoint = '/users';
        requestData = {
          email: userData.email,
          password: userData.password,
          full_name: userData.full_name,
          phone: fullPhone,
        };
      } else {
        endpoint = '/providers/register';
        requestData = {
          email: userData.email,
          password: userData.password,
          full_name: userData.full_name,
          phone: fullPhone,
          description: userData.description || '',
          years_of_experience: typeof userData.years_of_experience === 'string' 
            ? parseInt(userData.years_of_experience, 10) || 0 
            : userData.years_of_experience || 0,
          country_id: userData.country_id || '',
          province_id: userData.province_id || '',
          city_id: userData.city_id || '',
        };
      }

      const response: ApiResponse<AuthResponse> = await apiService.post(endpoint, requestData);
      return response.data;
    } catch (error) {
      console.error('🔐 register error:', error);
      if (error instanceof ApiError) {
        console.error(`🔐 API Error ${error.statusCode}: ${error.message}`);
      }
      throw error;
    }
  },

  /**
   * Logout current user
   * @returns Promise<void>
   * @throws ApiError - When logout fails
   */
  logout: async (): Promise<void> => {
    try {
      await apiService.post(AUTH_ENDPOINTS.LOGOUT);
    } catch (error) {
      console.error('🔐 logout error:', error);
      if (error instanceof ApiError) {
        console.error(`🔐 API Error ${error.statusCode}: ${error.message}`);
      }
      throw error;
    }
  },

  /**
   * Get current user profile
   * @returns Promise<User> - Current user data
   * @throws ApiError - When profile fetch fails
   */
  getProfile: async (): Promise<User> => {
    try {
      const response: ApiResponse<User> = await apiService.get(AUTH_ENDPOINTS.PROFILE);
      return response.data;
    } catch (error) {
      console.error('🔐 getProfile error:', error);
      if (error instanceof ApiError) {
        console.error(`🔐 API Error ${error.statusCode}: ${error.message}`);
      }
      throw error;
    }
  },

  /**
   * Refresh authentication token
   * @param refreshToken - Current refresh token
   * @returns Promise<AuthResponse> - New tokens
   * @throws ApiError - When token refresh fails
   */
  refreshToken: async (refreshToken: string): Promise<AuthResponse> => {
    try {
      const response: ApiResponse<AuthResponse> = await apiService.post(AUTH_ENDPOINTS.REFRESH_TOKEN, { 
        refresh_token: refreshToken 
      });
      return response.data;
    } catch (error) {
      console.error('🔐 refreshToken error:', error);
      if (error instanceof ApiError) {
        console.error(`🔐 API Error ${error.statusCode}: ${error.message}`);
      }
      throw error;
    }
  },

  /**
   * Request password reset
   * @param email - User email address
   * @returns Promise<{ message: string }> - Success message
   * @throws ApiError - When request fails
   */
  forgotPassword: async (email: string): Promise<{ message: string }> => {
    try {
      const response: ApiResponse<{ message: string }> = await apiService.post(AUTH_ENDPOINTS.FORGOT_PASSWORD, { 
        email 
      });
      return response.data;
    } catch (error) {
      console.error('🔐 forgotPassword error:', error);
      if (error instanceof ApiError) {
        console.error(`🔐 API Error ${error.statusCode}: ${error.message}`);
      }
      throw error;
    }
  },

  /**
   * Reset password with token
   * @param token - Reset token from email
   * @param newPassword - New password
   * @returns Promise<{ message: string }> - Success message
   * @throws ApiError - When reset fails
   */
  resetPassword: async (token: string, newPassword: string): Promise<{ message: string }> => {
    try {
      const response: ApiResponse<{ message: string }> = await apiService.post(AUTH_ENDPOINTS.RESET_PASSWORD, { 
        token, 
        new_password: newPassword 
      });
      return response.data;
    } catch (error) {
      console.error('🔐 resetPassword error:', error);
      if (error instanceof ApiError) {
        console.error(`🔐 API Error ${error.statusCode}: ${error.message}`);
      }
      throw error;
    }
  },

  /**
   * Change current user password
   * @param currentPassword - Current password
   * @param newPassword - New password
   * @returns Promise<{ message: string }> - Success message
   * @throws ApiError - When password change fails
   */
  changePassword: async (currentPassword: string, newPassword: string): Promise<{ message: string }> => {
    try {
      const response: ApiResponse<{ message: string }> = await apiService.post(AUTH_ENDPOINTS.CHANGE_PASSWORD, { 
        current_password: currentPassword, 
        new_password: newPassword 
      });
      return response.data;
    } catch (error) {
      console.error('🔐 changePassword error:', error);
      if (error instanceof ApiError) {
        console.error(`🔐 API Error ${error.statusCode}: ${error.message}`);
      }
      throw error;
    }
  },
};
