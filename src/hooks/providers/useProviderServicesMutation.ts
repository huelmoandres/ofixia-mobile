import { useMutation, useQueryClient } from '@tanstack/react-query';
import { providerService } from '@/services/providers';
import { showSuccess, showApiError } from '@/utils/notifications';

export const useProviderServicesMutation = (providerId: string) => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (serviceIds: string[]): Promise<void> => {
      return await providerService.assignServices(providerId, serviceIds);
    },
    onSuccess: () => {
      showSuccess('Servicios asignados correctamente');
      // Invalidate related queries
      queryClient.invalidateQueries({ queryKey: ['provider-stats', providerId] });
      queryClient.invalidateQueries({ queryKey: ['provider-services', providerId] });
    },
    onError: (error) => {
      showApiError(error, 'Error al asignar servicios');
    },
  });
};
