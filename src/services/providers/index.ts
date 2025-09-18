// Provider service for Ofixia app
// This file can be imported using: import { providerService } from '@/services/providers';

import { apiService, ApiError } from '@/services/api';
import { 
  Provider, 
  ProviderWithUser, 
  ProviderDetail,
  CreateProviderRequest, 
  UpdateProviderRequest, 
  ProviderVerificationRequest,
  ProviderSearchFilters,
  ProviderStats
} from '@/types/providers';
import { ApiResponse, PaginatedApiResponse } from '@/types/common';
import { PROVIDER_ENDPOINTS } from '@/constants/providers';

export const providerService = {
  /**
   * Search providers with filters and pagination
   * @param filters - Search filters and pagination parameters
   * @returns Promise<PaginatedApiResponse<ProviderWithUser>> - Backend response with providers and pagination
   * @throws ApiError - When search fails
   */
  searchProviders: async (filters: ProviderSearchFilters): Promise<PaginatedApiResponse<ProviderWithUser>> => {
    try {
      const params = new URLSearchParams();
      
      // Add search filters (only if not empty)
      if (filters.search && filters.search.trim()) params.append('search', filters.search.trim());
      if (filters.category) params.append('category', filters.category);
      if (filters.service) params.append('service', filters.service);
      if (filters.country_id) params.append('country_id', filters.country_id);
      if (filters.province_id) params.append('province_id', filters.province_id);
      if (filters.city_id) params.append('city_id', filters.city_id);
      
      // Add sorting
      if (filters.sort) params.append('sort', filters.sort);
      if (filters.order) params.append('order', filters.order);
      
      // Add pagination
      if (filters.page) params.append('page', filters.page.toString());
      if (filters.limit) params.append('limit', filters.limit.toString());
      
      // Return backend response directly
      return await apiService.get(`${PROVIDER_ENDPOINTS.PROVIDERS}?${params.toString()}`);
    } catch (error) {
      console.error('🔍 searchProviders error:', error);
      if (error instanceof ApiError) {
        console.error(`🔍 API Error ${error.statusCode}: ${error.message}`);
      }
      throw error;
    }
  },

  /**
   * Get provider by ID
   * @param id - Provider unique identifier
   * @returns Promise<ProviderWithUser> - Provider data with user info
   * @throws ApiError - When provider fetch fails
   */
  getProvider: async (id: string): Promise<ProviderWithUser> => {
    try {
      const response: ApiResponse<ProviderWithUser> = await apiService.get(PROVIDER_ENDPOINTS.PROVIDER_BY_ID(id));
      return response.data;
    } catch (error) {
      console.error(`🔍 getProvider error for ID ${id}:`, error);
      if (error instanceof ApiError) {
        console.error(`🔍 API Error ${error.statusCode}: ${error.message}`);
      }
      throw error;
    }
  },

  /**
   * Get provider detail by ID with services, categories and reviews
   * @param id - Provider unique identifier
   * @returns Promise<ProviderDetail> - Complete provider data with services, categories and reviews
   * @throws ApiError - When provider detail fetch fails
   */
  getProviderDetail: async (id: string): Promise<ProviderDetail> => {
    try {
      const response: ApiResponse<ProviderDetail> = await apiService.get(PROVIDER_ENDPOINTS.PROVIDER_BY_ID(id));
      return response.data;
    } catch (error) {
      console.error(`🔍 getProviderDetail error for ID ${id}:`, error);
      if (error instanceof ApiError) {
        console.error(`🔍 API Error ${error.statusCode}: ${error.message}`);
      }
      throw error;
    }
  },



  /**
   * Create new provider
   * @param data - Provider creation data
   * @returns Promise<Provider> - Created provider data
   * @throws ApiError - When provider creation fails
   */
  createProvider: async (data: CreateProviderRequest): Promise<Provider> => {
    try {
      const response: ApiResponse<Provider> = await apiService.post(PROVIDER_ENDPOINTS.PROVIDERS, data);
      return response.data;
    } catch (error) {
      console.error('🔍 createProvider error:', error);
      if (error instanceof ApiError) {
        console.error(`🔍 API Error ${error.statusCode}: ${error.message}`);
      }
      throw error;
    }
  },

  /**
   * Update provider
   * @param id - Provider unique identifier
   * @param data - Provider update data
   * @returns Promise<Provider> - Updated provider data
   * @throws ApiError - When provider update fails
   */
  updateProvider: async (id: string, data: UpdateProviderRequest): Promise<Provider> => {
    try {
      const response: ApiResponse<Provider> = await apiService.put(PROVIDER_ENDPOINTS.PROVIDER_BY_ID(id), data);
      return response.data;
    } catch (error) {
      console.error(`🔍 updateProvider error for ID ${id}:`, error);
      if (error instanceof ApiError) {
        console.error(`🔍 API Error ${error.statusCode}: ${error.message}`);
      }
      throw error;
    }
  },

  /**
   * Delete provider
   * @param id - Provider unique identifier
   * @returns Promise<void>
   * @throws ApiError - When provider deletion fails
   */
  deleteProvider: async (id: string): Promise<void> => {
    try {
      await apiService.delete(PROVIDER_ENDPOINTS.PROVIDER_BY_ID(id));
    } catch (error) {
      console.error(`🔍 deleteProvider error for ID ${id}:`, error);
      if (error instanceof ApiError) {
        console.error(`🔍 API Error ${error.statusCode}: ${error.message}`);
      }
      throw error;
    }
  },

  /**
   * Verify provider
   * @param id - Provider unique identifier
   * @param data - Verification data
   * @returns Promise<Provider> - Updated provider data
   * @throws ApiError - When provider verification fails
   */
  verifyProvider: async (id: string, data: ProviderVerificationRequest): Promise<Provider> => {
    try {
      const response: ApiResponse<Provider> = await apiService.patch(PROVIDER_ENDPOINTS.VERIFY_PROVIDER(id), data);
      return response.data;
    } catch (error) {
      console.error(`🔍 verifyProvider error for ID ${id}:`, error);
      if (error instanceof ApiError) {
        console.error(`🔍 API Error ${error.statusCode}: ${error.message}`);
      }
      throw error;
    }
  },

  /**
   * Get provider services
   * @param id - Provider unique identifier
   * @returns Promise<ProviderServicesResponse> - Provider services organized by category
   * @throws ApiError - When services fetch fails
   */
  getProviderServices: async (id: string): Promise<any> => {
    try {
      const response: ApiResponse<any> = await apiService.get(PROVIDER_ENDPOINTS.PROVIDER_SERVICES(id));
      return response.data;
    } catch (error) {
      console.error(`🔍 getProviderServices error for ID ${id}:`, error);
      if (error instanceof ApiError) {
        console.error(`🔍 API Error ${error.statusCode}: ${error.message}`);
      }
      throw error;
    }
  },



  /**
   * Assign services to provider
   * @param id - Provider unique identifier
   * @param serviceIds - Array of service IDs to assign
   * @returns Promise<void>
   * @throws ApiError - When service assignment fails
   */
  assignServices: async (id: string, serviceIds: string[]): Promise<void> => {
    try {
      await apiService.post(PROVIDER_ENDPOINTS.ASSIGN_SERVICES(id), { service_ids: serviceIds });
    } catch (error) {
      console.error(`🔍 assignServices error for provider ID ${id}:`, error);
      if (error instanceof ApiError) {
        console.error(`🔍 API Error ${error.statusCode}: ${error.message}`);
      }
      throw error;
    }
  },
};
