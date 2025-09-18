// Location service for Ofixia app
// This file can be imported using: import { locationService } from '@/services/location';

import { apiService, ApiError } from '@/services/api';
import { Country, Province, City } from '@/types/location';
import { ApiResponse } from '@/types/common';

export const locationService = {
  /**
   * Get all countries
   * @returns Promise<Country[]> - List of all countries
   * @throws ApiError - When countries fetch fails
   */
  getCountries: async (): Promise<Country[]> => {
    try {
      const response: ApiResponse<Country[]> = await apiService.get('/countries');
      return response.data;
    } catch (error) {
      console.error('🌍 getCountries error:', error);
      if (error instanceof ApiError) {
        console.error(`🌍 API Error ${error.statusCode}: ${error.message}`);
      }
      throw error;
    }
  },

  /**
   * Get provinces by country ID
   * @param countryId - Country unique identifier
   * @returns Promise<Province[]> - List of provinces for the country
   * @throws ApiError - When provinces fetch fails
   */
  getProvinces: async (countryId: string): Promise<Province[]> => {
    try {
      const response: ApiResponse<Province[]> = await apiService.get(`provinces/country/${countryId}`);
      return response.data;
    } catch (error) {
      console.error(`🌍 getProvinces error for country ${countryId}:`, error);
      if (error instanceof ApiError) {
        console.error(`🌍 API Error ${error.statusCode}: ${error.message}`);
      }
      throw error;
    }
  },

  /**
   * Get cities by province ID
   * @param provinceId - Province unique identifier
   * @returns Promise<City[]> - List of cities for the province
   * @throws ApiError - When cities fetch fails
   */
  getCities: async (provinceId: string): Promise<City[]> => {
    try {
      const response: ApiResponse<City[]> = await apiService.get(`cities/province/${provinceId}`);
      return response.data;
    } catch (error) {
      console.error(`🌍 getCities error for province ${provinceId}:`, error);
      if (error instanceof ApiError) {
        console.error(`🌍 API Error ${error.statusCode}: ${error.message}`);
      }
      throw error;
    }
  },

  /**
   * Search locations by term
   * @param searchTerm - Search term for countries, provinces, or cities
   * @returns Promise<{ countries?: Country[]; provinces?: Province[]; cities?: City[] }> - Search results
   * @throws ApiError - When search fails
   */
  searchLocations: async (searchTerm: string): Promise<{ countries?: Country[]; provinces?: Province[]; cities?: City[] }> => {
    try {
      const response: ApiResponse<{ countries?: Country[]; provinces?: Province[]; cities?: City[] }> = 
        await apiService.get(`/locations/search?term=${encodeURIComponent(searchTerm)}`);
      return response.data;
    } catch (error) {
      console.error(`🌍 searchLocations error for term "${searchTerm}":`, error);
      if (error instanceof ApiError) {
        console.error(`🌍 API Error ${error.statusCode}: ${error.message}`);
      }
      throw error;
    }
  },
};
