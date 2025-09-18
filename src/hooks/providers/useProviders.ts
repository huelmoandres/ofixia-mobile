// Provider hooks for Ofixia app
// This file can be imported using: import { useProviders, useProviderSearch } from '@/hooks/providers/useProviders';

import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { providerService } from '@/services/providers';
import { queryKeys } from '@/utils/queryKeys';
import { 
  ProviderSearchFilters,
  CreateProviderRequest,
  UpdateProviderRequest,
  ProviderVerificationRequest,
  ProviderWithUser,
  ProviderDetail
} from '@/types/providers';
import { PaginatedApiResponse } from '@/types/common';


// Hook for searching providers
export const useProviderSearch = (filters: ProviderSearchFilters, options?: { enabled?: boolean }) => {
  const { search, ...otherFilters } = filters;
  
  return useQuery<PaginatedApiResponse<ProviderWithUser>>({
    queryKey: [queryKeys.providers.search, search, otherFilters],
    queryFn: () => providerService.searchProviders(filters),
    staleTime: 5 * 60 * 1000, // 5 minutes
    gcTime: 10 * 60 * 1000, // 10 minutes
    enabled: options?.enabled ?? true,
  });
};

// Hook for getting a single provider
export const useProvider = (id: string) => {
  return useQuery({
    queryKey: [queryKeys.providers.detail, id],
    queryFn: () => providerService.getProvider(id),
    enabled: !!id,
    staleTime: 5 * 60 * 1000,
    gcTime: 10 * 60 * 1000,
  });
};

// Hook for getting provider detail with services, categories and reviews
export const useProviderDetail = (id: string) => {
  return useQuery<ProviderDetail>({
    queryKey: [queryKeys.providers.detail, id],
    queryFn: () => providerService.getProviderDetail(id),
    staleTime: 5 * 60 * 1000,
    gcTime: 10 * 60 * 1000,
    enabled: !!id,
  });
};



// Hook for creating a provider
export const useCreateProvider = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (data: CreateProviderRequest) => providerService.createProvider(data),
    onSuccess: () => {
      // Invalidate and refetch provider lists
      queryClient.invalidateQueries({ queryKey: [queryKeys.providers.search] });
    },
  });
};

// Hook for updating a provider
export const useUpdateProvider = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({ id, data }: { id: string; data: UpdateProviderRequest }) =>
      providerService.updateProvider(id, data),
    onSuccess: (_, { id }) => {
      // Invalidate specific provider and lists
      queryClient.invalidateQueries({ queryKey: [queryKeys.providers.detail, id] });
      queryClient.invalidateQueries({ queryKey: [queryKeys.providers.search] });
    },
  });
};

// Hook for deleting a provider
export const useDeleteProvider = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (id: string) => providerService.deleteProvider(id),
    onSuccess: () => {
      // Invalidate all provider queries
      queryClient.invalidateQueries({ queryKey: [queryKeys.providers.search] });
    },
  });
};

// Hook for verifying a provider
export const useVerifyProvider = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({ id, data }: { id: string; data: ProviderVerificationRequest }) =>
      providerService.verifyProvider(id, data),
    onSuccess: (_, { id }) => {
      // Invalidate specific provider and lists
      queryClient.invalidateQueries({ queryKey: [queryKeys.providers.detail, id] });
      queryClient.invalidateQueries({ queryKey: [queryKeys.providers.search] });
    },
  });
};
