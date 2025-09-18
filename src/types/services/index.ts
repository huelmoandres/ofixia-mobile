// Service types for Ofixia app
// This file can be imported using: import { Service, ServiceWithCategory } from '@/types/services';

export interface Service {
  id: string;
  name: string;
  description: string;
  category_id: string;
  created_at: string;
  updated_at: string;
}

export interface ServiceWithCategory extends Service {
  category: Category;
}

export interface Category {
  id: string;
  name: string;
  description: string;
  created_at: string;
  updated_at: string;
}

export interface ServicesByCategory {
  category: Category;
  services: Service[];
}

export interface ProviderServicesResponse {
  provider_id: string;
  services_by_category: ServicesByCategory[];
}

// API Response wrapper
export interface ApiServicesResponse {
  data: ProviderServicesResponse;
  status: string;
}

// Request types for creating/updating services
export interface CreateServiceRequest {
  name: string;
  description: string;
  category_id: string;
}

export interface UpdateServiceRequest {
  name?: string;
  description?: string;
  category_id?: string;
}

// Service search and filter types
export interface ServiceSearchFilters {
  search?: string;
  category_id?: string;
  provider_id?: string;
  sort?: 'name' | 'created_at' | 'category';
  order?: 'asc' | 'desc';
  page?: number;
  limit?: number;
}
