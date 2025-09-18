// Location hooks for Ofixia app
// This file can be imported using: import { useCountries, useProvinces, useCities } from '@/hooks/location/useLocation';

import { useQuery } from '@tanstack/react-query';
import { locationService } from '@/services/location';
import { queryKeys } from '@/utils/queryKeys';

// Hook for getting all countries
export const useCountries = () => {
  return useQuery({
    queryKey: [queryKeys.locations.countries],
    queryFn: locationService.getCountries,
    staleTime: 30 * 60 * 1000, // 30 minutes (countries don't change often)
    gcTime: 60 * 60 * 1000, // 1 hour
  });
};

// Hook for getting provinces by country
export const useProvinces = (countryId: string) => {
  return useQuery({
    queryKey: [queryKeys.locations.provinces, countryId],
    queryFn: () => locationService.getProvinces(countryId),
    enabled: !!countryId,
    staleTime: 30 * 60 * 1000, // 30 minutes
    gcTime: 60 * 60 * 1000, // 1 hour
  });
};

// Hook for getting cities by province
export const useCities = (provinceId: string) => {
  return useQuery({
    queryKey: [queryKeys.locations.cities, provinceId],
    queryFn: () => locationService.getCities(provinceId),
    enabled: !!provinceId,
    staleTime: 30 * 60 * 1000, // 30 minutes
    gcTime: 60 * 60 * 1000, // 1 hour
  });
};

// Hook for searching locations
export const useLocationSearch = (searchTerm: string) => {
  return useQuery({
    queryKey: [queryKeys.locations.search, searchTerm],
    queryFn: () => locationService.searchLocations(searchTerm),
    enabled: !!searchTerm.trim(),
    staleTime: 5 * 60 * 1000, // 5 minutes
    gcTime: 10 * 60 * 1000, // 10 minutes
  });
};
