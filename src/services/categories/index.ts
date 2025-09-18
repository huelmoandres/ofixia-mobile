// Categories service for Ofixia app
// This file can be imported using: import { categoryService } from '@/services/categories';

import { apiService, ApiError } from '@/services/api';
import { Category, Service } from '@/types/services';
import { ApiResponse } from '@/types/common';
import { CATEGORY_ENDPOINTS } from '@/constants/categories';

export const categoryService = {
  /**
   * Get all categories
   * @returns Promise<Category[]> - List of all categories
   * @throws ApiError - When categories fetch fails
   */
  getCategories: async (): Promise<Category[]> => {
    try {
      const response: ApiResponse<Category[]> = await apiService.get(CATEGORY_ENDPOINTS.CATEGORIES);
      return response.data;
    } catch (error) {
      console.error('🔍 getCategories error:', error);
      if (error instanceof ApiError) {
        console.error(`🔍 API Error ${error.statusCode}: ${error.message}`);
      }
      throw error;
    }
  },

  /**
   * Get category by ID
   * @param id - Category unique identifier
   * @returns Promise<Category> - Category data
   * @throws ApiError - When category fetch fails
   */
  getCategory: async (id: string): Promise<Category> => {
    try {
      const response: ApiResponse<Category> = await apiService.get(CATEGORY_ENDPOINTS.CATEGORY_BY_ID(id));
      return response.data;
    } catch (error) {
      console.error(`🔍 getCategory error for ID ${id}:`, error);
      if (error instanceof ApiError) {
        console.error(`🔍 API Error ${error.statusCode}: ${error.message}`);
      }
      throw error;
    }
  },

  /**
   * Get services for a specific category
   * @param categoryId - Category unique identifier
   * @returns Promise<Service[]> - List of services for the category
   * @throws ApiError - When services fetch fails
   */
  getCategoryServices: async (categoryId: string): Promise<Service[]> => {
    try {
      const response: ApiResponse<Service[]> = await apiService.get(CATEGORY_ENDPOINTS.CATEGORY_SERVICES(categoryId));
      return response.data;
    } catch (error) {
      console.error(`🔍 getCategoryServices error for category ID ${categoryId}:`, error);
      if (error instanceof ApiError) {
        console.error(`🔍 API Error ${error.statusCode}: ${error.message}`);
      }
      throw error;
    }
  },
};
