// Users service for Ofixia app
// This file can be imported using: import { userService } from '@/services/users';

import { apiService, ApiError } from '@/services/api';
import { USER_ENDPOINTS } from '@/constants/users';
import { User } from '@/types/auth';
import { 
  UserProfile, 
  UpdateUserRequest, 
  UserStats, 
  UserPreferences, 
  UserActivity 
} from '@/types/users';
import { ApiResponse } from '@/types/common';

export const userService = {
  // Get user by ID
  getUser: async (id: string): Promise<User> => {
    try {
      const response = await apiService.get<ApiResponse<User>>(USER_ENDPOINTS.USER_BY_ID(id));
      return response.data;
    } catch (error) {
      console.error(`👤 getUser error for ID ${id}:`, error);
      if (error instanceof ApiError) {
        console.error(`👤 API Error ${error.statusCode}: ${error.message}`);
      }
      throw error;
    }
  },

  // Get current user profile
  getProfile: async (): Promise<UserProfile> => {
    try {
      const response = await apiService.get<ApiResponse<UserProfile>>(USER_ENDPOINTS.USER_PROFILE);
      return response.data;
    } catch (error) {
      console.error('👤 getProfile error:', error);
      if (error instanceof ApiError) {
        console.error(`👤 API Error ${error.statusCode}: ${error.message}`);
      }
      throw error;
    }
  },

  // Update user profile
  updateProfile: async (data: UpdateUserRequest): Promise<UserProfile> => {
    try {
      const response = await apiService.put<ApiResponse<UserProfile>>(USER_ENDPOINTS.UPDATE_PROFILE, data);
      return response.data;
    } catch (error) {
      console.error('👤 updateProfile error:', error);
      if (error instanceof ApiError) {
        console.error(`👤 API Error ${error.statusCode}: ${error.message}`);
      }
      throw error;
    }
  },

  // Get user stats
  getUserStats: async (): Promise<UserStats> => {
    try {
      const response = await apiService.get<ApiResponse<UserStats>>(USER_ENDPOINTS.USER_STATS('me'));
      return response.data;
    } catch (error) {
      console.error('👤 getUserStats error:', error);
      if (error instanceof ApiError) {
        console.error(`👤 API Error ${error.statusCode}: ${error.message}`);
      }
      throw error;
    }
  },

  // Get user preferences
  getUserPreferences: async (): Promise<UserPreferences> => {
    try {
      const response = await apiService.get<ApiResponse<UserPreferences>>(USER_ENDPOINTS.USER_PREFERENCES);
      return response.data;
    } catch (error) {
      console.error('👤 getUserPreferences error:', error);
      if (error instanceof ApiError) {
        console.error(`👤 API Error ${error.statusCode}: ${error.message}`);
      }
      throw error;
    }
  },

  // Update user preferences
  updateUserPreferences: async (data: Partial<UserPreferences>): Promise<UserPreferences> => {
    try {
      const response = await apiService.put<ApiResponse<UserPreferences>>(USER_ENDPOINTS.UPDATE_PREFERENCES, data);
      return response.data;
    } catch (error) {
      console.error('👤 updateUserPreferences error:', error);
      if (error instanceof ApiError) {
        console.error(`👤 API Error ${error.statusCode}: ${error.message}`);
      }
      throw error;
    }
  },

  // Get user activity
  getUserActivity: async (): Promise<UserActivity[]> => {
    try {
      const response = await apiService.get<ApiResponse<UserActivity[]>>(USER_ENDPOINTS.USER_ACTIVITY);
      return response.data;
    } catch (error) {
      console.error('👤 getUserActivity error:', error);
      if (error instanceof ApiError) {
        console.error(`👤 API Error ${error.statusCode}: ${error.message}`);
      }
      throw error;
    }
  },

  // Upload user avatar
  uploadAvatar: async (file: FormData): Promise<{ avatar_url: string }> => {
    try {
      const response = await apiService.post<ApiResponse<{ avatar_url: string }>>(
        USER_ENDPOINTS.UPLOAD_AVATAR,
        file,
        {
          headers: {
            'Content-Type': 'multipart/form-data',
          },
        }
      );
      return response.data;
    } catch (error) {
      console.error('👤 uploadAvatar error:', error);
      if (error instanceof ApiError) {
        console.error(`👤 API Error ${error.statusCode}: ${error.message}`);
      }
      throw error;
    }
  },
};
