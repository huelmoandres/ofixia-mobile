// Requests service for Ofixia app
// This file can be imported using: import { requestService } from '@/services/requests';

import { apiService, ApiError } from '@/services/api';
import { 
  CategoryRequest, 
  ServiceRequest,
  CreateCategoryRequestRequest,
  CreateServiceRequestRequest,
  UpdateRequestRequest,
  CategoryRequestsResponse,
  ServiceRequestsResponse,
  CategoryRequestResponse,
  ServiceRequestResponse
} from '@/types/requests';
import { ApiResponse } from '@/types/common';
import { REQUEST_ENDPOINTS } from '@/constants/requests';

export const requestService = {
  // Category Requests
  /**
   * Create category request
   * @param data - Category request creation data
   * @returns Promise<CategoryRequest> - Created category request
   * @throws ApiError - When category request creation fails
   */
  createCategoryRequest: async (data: CreateCategoryRequestRequest): Promise<CategoryRequest> => {
    try {
      const response: CategoryRequestResponse = await apiService.post(REQUEST_ENDPOINTS.CATEGORY_REQUESTS, data);
      return response.data;
    } catch (error) {
      console.error('🔍 createCategoryRequest error:', error);
      if (error instanceof ApiError) {
        console.error(`🔍 API Error ${error.statusCode}: ${error.message}`);
      }
      throw error;
    }
  },

  /**
   * Get user's category requests
   * @returns Promise<CategoryRequest[]> - List of user's category requests
   * @throws ApiError - When category requests fetch fails
   */
  getCategoryRequests: async (): Promise<CategoryRequest[]> => {
    try {
      const response: CategoryRequestsResponse = await apiService.get(REQUEST_ENDPOINTS.CATEGORY_REQUESTS);
      return response.data;
    } catch (error) {
      console.error('🔍 getCategoryRequests error:', error);
      if (error instanceof ApiError) {
        console.error(`🔍 API Error ${error.statusCode}: ${error.message}`);
      }
      throw error;
    }
  },

  /**
   * Get all category requests (admin)
   * @returns Promise<CategoryRequest[]> - List of all category requests
   * @throws ApiError - When category requests fetch fails
   */
  getCategoryRequestsAdmin: async (): Promise<CategoryRequest[]> => {
    try {
      const response: CategoryRequestsResponse = await apiService.get(REQUEST_ENDPOINTS.CATEGORY_REQUESTS_ADMIN);
      return response.data;
    } catch (error) {
      console.error('🔍 getCategoryRequestsAdmin error:', error);
      if (error instanceof ApiError) {
        console.error(`🔍 API Error ${error.statusCode}: ${error.message}`);
      }
      throw error;
    }
  },

  /**
   * Get category request by ID
   * @param id - Category request unique identifier
   * @returns Promise<CategoryRequest> - Category request data
   * @throws ApiError - When category request fetch fails
   */
  getCategoryRequest: async (id: string): Promise<CategoryRequest> => {
    try {
      const response: CategoryRequestResponse = await apiService.get(REQUEST_ENDPOINTS.CATEGORY_REQUEST_BY_ID(id));
      return response.data;
    } catch (error) {
      console.error(`🔍 getCategoryRequest error for ID ${id}:`, error);
      if (error instanceof ApiError) {
        console.error(`🔍 API Error ${error.statusCode}: ${error.message}`);
      }
      throw error;
    }
  },

  /**
   * Update category request (admin)
   * @param id - Category request unique identifier
   * @param data - Update data
   * @returns Promise<CategoryRequest> - Updated category request
   * @throws ApiError - When category request update fails
   */
  updateCategoryRequest: async (id: string, data: UpdateRequestRequest): Promise<CategoryRequest> => {
    try {
      const response: CategoryRequestResponse = await apiService.patch(REQUEST_ENDPOINTS.CATEGORY_REQUEST_BY_ID(id), data);
      return response.data;
    } catch (error) {
      console.error(`🔍 updateCategoryRequest error for ID ${id}:`, error);
      if (error instanceof ApiError) {
        console.error(`🔍 API Error ${error.statusCode}: ${error.message}`);
      }
      throw error;
    }
  },

  /**
   * Delete category request
   * @param id - Category request unique identifier
   * @returns Promise<void>
   * @throws ApiError - When category request deletion fails
   */
  deleteCategoryRequest: async (id: string): Promise<void> => {
    try {
      await apiService.delete(REQUEST_ENDPOINTS.CATEGORY_REQUEST_BY_ID(id));
    } catch (error) {
      console.error(`🔍 deleteCategoryRequest error for ID ${id}:`, error);
      if (error instanceof ApiError) {
        console.error(`🔍 API Error ${error.statusCode}: ${error.message}`);
      }
      throw error;
    }
  },

  // Service Requests
  /**
   * Create service request
   * @param data - Service request creation data
   * @returns Promise<ServiceRequest> - Created service request
   * @throws ApiError - When service request creation fails
   */
  createServiceRequest: async (data: CreateServiceRequestRequest): Promise<ServiceRequest> => {
    try {
      const response: ServiceRequestResponse = await apiService.post(REQUEST_ENDPOINTS.SERVICE_REQUESTS, data);
      return response.data;
    } catch (error) {
      console.error('🔍 createServiceRequest error:', error);
      if (error instanceof ApiError) {
        console.error(`🔍 API Error ${error.statusCode}: ${error.message}`);
      }
      throw error;
    }
  },

  /**
   * Get user's service requests
   * @returns Promise<ServiceRequest[]> - List of user's service requests
   * @throws ApiError - When service requests fetch fails
   */
  getServiceRequests: async (): Promise<ServiceRequest[]> => {
    try {
      const response: ServiceRequestsResponse = await apiService.get(REQUEST_ENDPOINTS.SERVICE_REQUESTS);
      return response.data;
    } catch (error) {
      console.error('🔍 getServiceRequests error:', error);
      if (error instanceof ApiError) {
        console.error(`🔍 API Error ${error.statusCode}: ${error.message}`);
      }
      throw error;
    }
  },

  /**
   * Get all service requests (admin)
   * @returns Promise<ServiceRequest[]> - List of all service requests
   * @throws ApiError - When service requests fetch fails
   */
  getServiceRequestsAdmin: async (): Promise<ServiceRequest[]> => {
    try {
      const response: ServiceRequestsResponse = await apiService.get(REQUEST_ENDPOINTS.SERVICE_REQUESTS_ADMIN);
      return response.data;
    } catch (error) {
      console.error('🔍 getServiceRequestsAdmin error:', error);
      if (error instanceof ApiError) {
        console.error(`🔍 API Error ${error.statusCode}: ${error.message}`);
      }
      throw error;
    }
  },

  /**
   * Get service request by ID
   * @param id - Service request unique identifier
   * @returns Promise<ServiceRequest> - Service request data
   * @throws ApiError - When service request fetch fails
   */
  getServiceRequest: async (id: string): Promise<ServiceRequest> => {
    try {
      const response: ServiceRequestResponse = await apiService.get(REQUEST_ENDPOINTS.SERVICE_REQUEST_BY_ID(id));
      return response.data;
    } catch (error) {
      console.error(`🔍 getServiceRequest error for ID ${id}:`, error);
      if (error instanceof ApiError) {
        console.error(`🔍 API Error ${error.statusCode}: ${error.message}`);
      }
      throw error;
    }
  },

  /**
   * Update service request (admin)
   * @param id - Service request unique identifier
   * @param data - Update data
   * @returns Promise<ServiceRequest> - Updated service request
   * @throws ApiError - When service request update fails
   */
  updateServiceRequest: async (id: string, data: UpdateRequestRequest): Promise<ServiceRequest> => {
    try {
      const response: ServiceRequestResponse = await apiService.patch(REQUEST_ENDPOINTS.SERVICE_REQUEST_BY_ID(id), data);
      return response.data;
    } catch (error) {
      console.error(`🔍 updateServiceRequest error for ID ${id}:`, error);
      if (error instanceof ApiError) {
        console.error(`🔍 API Error ${error.statusCode}: ${error.message}`);
      }
      throw error;
    }
  },

  /**
   * Delete service request
   * @param id - Service request unique identifier
   * @returns Promise<void>
   * @throws ApiError - When service request deletion fails
   */
  deleteServiceRequest: async (id: string): Promise<void> => {
    try {
      await apiService.delete(REQUEST_ENDPOINTS.SERVICE_REQUEST_BY_ID(id));
    } catch (error) {
      console.error(`🔍 deleteServiceRequest error for ID ${id}:`, error);
      if (error instanceof ApiError) {
        console.error(`🔍 API Error ${error.statusCode}: ${error.message}`);
      }
      throw error;
    }
  },
};
