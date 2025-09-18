import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { requestService } from '@/services/requests';
import { CreateServiceRequestRequest, UpdateRequestRequest } from '@/types/requests';
import { showSuccess, showApiError } from '@/utils/notifications';

export const useServiceRequests = (options?: { enabled?: boolean }) => {
  return useQuery({
    queryKey: ['service-requests'],
    queryFn: async () => {
      try {
        return await requestService.getServiceRequests();
      } catch (error) {
        console.error('Error fetching service requests:', error);
        return [];
      }
    },
    staleTime: 5 * 60 * 1000, // 5 minutes
    gcTime: 10 * 60 * 1000, // 10 minutes
    enabled: options?.enabled ?? true,
  });
};

export const useServiceRequestsAdmin = (options?: { enabled?: boolean }) => {
  return useQuery({
    queryKey: ['service-requests-admin'],
    queryFn: async () => {
      try {
        return await requestService.getServiceRequestsAdmin();
      } catch (error) {
        console.error('Error fetching service requests admin:', error);
        return [];
      }
    },
    staleTime: 5 * 60 * 1000, // 5 minutes
    gcTime: 10 * 60 * 1000, // 10 minutes
    enabled: options?.enabled ?? true,
  });
};

export const useServiceRequest = (id: string) => {
  return useQuery({
    queryKey: ['service-request', id],
    queryFn: async () => {
      try {
        return await requestService.getServiceRequest(id);
      } catch (error) {
        console.error('Error fetching service request:', error);
        throw error;
      }
    },
    enabled: !!id,
    staleTime: 5 * 60 * 1000, // 5 minutes
    gcTime: 10 * 60 * 1000, // 10 minutes
  });
};

export const useCreateServiceRequest = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (data: CreateServiceRequestRequest) => {
      return await requestService.createServiceRequest(data);
    },
    onSuccess: () => {
      showSuccess('Solicitud de servicio enviada correctamente');
      queryClient.invalidateQueries({ queryKey: ['service-requests'] });
    },
    onError: (error) => {
      showApiError(error, 'Error al enviar solicitud de servicio');
    },
  });
};

export const useUpdateServiceRequest = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async ({ id, data }: { id: string; data: UpdateRequestRequest }) => {
      return await requestService.updateServiceRequest(id, data);
    },
    onSuccess: () => {
      showSuccess('Solicitud de servicio actualizada correctamente');
      queryClient.invalidateQueries({ queryKey: ['service-requests'] });
      queryClient.invalidateQueries({ queryKey: ['service-requests-admin'] });
    },
    onError: (error) => {
      showApiError(error, 'Error al actualizar solicitud de servicio');
    },
  });
};

export const useDeleteServiceRequest = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (id: string) => {
      return await requestService.deleteServiceRequest(id);
    },
    onSuccess: () => {
      showSuccess('Solicitud de servicio eliminada correctamente');
      queryClient.invalidateQueries({ queryKey: ['service-requests'] });
      queryClient.invalidateQueries({ queryKey: ['service-requests-admin'] });
    },
    onError: (error) => {
      showApiError(error, 'Error al eliminar solicitud de servicio');
    },
  });
};
