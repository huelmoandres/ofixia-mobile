import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { requestService } from '@/services/requests';
import { CreateCategoryRequestRequest, UpdateRequestRequest } from '@/types/requests';
import { showSuccess, showApiError } from '@/utils/notifications';

export const useCategoryRequests = (options?: { enabled?: boolean }) => {
  return useQuery({
    queryKey: ['category-requests'],
    queryFn: async () => {
      try {
        return await requestService.getCategoryRequests();
      } catch (error) {
        console.error('Error fetching category requests:', error);
        return [];
      }
    },
    staleTime: 5 * 60 * 1000, // 5 minutes
    gcTime: 10 * 60 * 1000, // 10 minutes
    enabled: options?.enabled ?? true,
  });
};

export const useCategoryRequestsAdmin = (options?: { enabled?: boolean }) => {
  return useQuery({
    queryKey: ['category-requests-admin'],
    queryFn: async () => {
      try {
        return await requestService.getCategoryRequestsAdmin();
      } catch (error) {
        console.error('Error fetching category requests admin:', error);
        return [];
      }
    },
    staleTime: 5 * 60 * 1000, // 5 minutes
    gcTime: 10 * 60 * 1000, // 10 minutes
    enabled: options?.enabled ?? true,
  });
};

export const useCategoryRequest = (id: string) => {
  return useQuery({
    queryKey: ['category-request', id],
    queryFn: async () => {
      try {
        return await requestService.getCategoryRequest(id);
      } catch (error) {
        console.error('Error fetching category request:', error);
        throw error;
      }
    },
    enabled: !!id,
    staleTime: 5 * 60 * 1000, // 5 minutes
    gcTime: 10 * 60 * 1000, // 10 minutes
  });
};

export const useCreateCategoryRequest = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (data: CreateCategoryRequestRequest) => {
      return await requestService.createCategoryRequest(data);
    },
    onSuccess: () => {
      showSuccess('Solicitud de categoría enviada correctamente');
      queryClient.invalidateQueries({ queryKey: ['category-requests'] });
    },
    onError: (error) => {
      showApiError(error, 'Error al enviar solicitud de categoría');
    },
  });
};

export const useUpdateCategoryRequest = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async ({ id, data }: { id: string; data: UpdateRequestRequest }) => {
      return await requestService.updateCategoryRequest(id, data);
    },
    onSuccess: () => {
      showSuccess('Solicitud de categoría actualizada correctamente');
      queryClient.invalidateQueries({ queryKey: ['category-requests'] });
      queryClient.invalidateQueries({ queryKey: ['category-requests-admin'] });
    },
    onError: (error) => {
      showApiError(error, 'Error al actualizar solicitud de categoría');
    },
  });
};

export const useDeleteCategoryRequest = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (id: string) => {
      return await requestService.deleteCategoryRequest(id);
    },
    onSuccess: () => {
      showSuccess('Solicitud de categoría eliminada correctamente');
      queryClient.invalidateQueries({ queryKey: ['category-requests'] });
      queryClient.invalidateQueries({ queryKey: ['category-requests-admin'] });
    },
    onError: (error) => {
      showApiError(error, 'Error al eliminar solicitud de categoría');
    },
  });
};
