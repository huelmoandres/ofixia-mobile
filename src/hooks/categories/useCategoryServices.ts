import { useQuery } from '@tanstack/react-query';
import { categoryService } from '@/services/categories';
import { Service } from '@/types/services';

export const useCategoryServices = (categoryId: string) => {
  return useQuery({
    queryKey: ['category-services', categoryId],
    queryFn: async (): Promise<Service[]> => {
      try {
        return await categoryService.getCategoryServices(categoryId);
      } catch (error) {
        console.error('Error fetching category services:', error);
        return [];
      }
    },
    enabled: !!categoryId,
    staleTime: 5 * 60 * 1000, // 5 minutes
    gcTime: 10 * 60 * 1000, // 10 minutes
  });
};
