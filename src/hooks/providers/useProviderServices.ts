import { useQuery } from '@tanstack/react-query';
import { providerService } from '@/services/providers';
import { ProviderServicesResponse } from '@/types/services';

export const useProviderServices = (providerId: string) => {
  return useQuery({
    queryKey: ['provider-services', providerId],
    queryFn: async (): Promise<ProviderServicesResponse> => {
      try {
        return await providerService.getProviderServices(providerId);
      } catch (error) {
        console.error('Error fetching provider services:', error);
        // Return empty response if API fails
        return {
          provider_id: providerId,
          services_by_category: [],
        };
      }
    },
    enabled: !!providerId,
    staleTime: 5 * 60 * 1000, // 5 minutes
    gcTime: 10 * 60 * 1000, // 10 minutes
  });
};
