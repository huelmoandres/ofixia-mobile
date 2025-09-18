// Provider types for Ofixia app
// This file can be imported using: import { Provider, CreateProviderRequest } from '@/types/providers';

import { Country, Province, City } from '@/types/location';
import { User } from '@/types/auth';
import { Service } from '@/types/services';
import { Category } from '@/types/categories';
import { Review } from '@/types/reviews';

export interface Provider {
  id: string;
  description: string;
  years_of_experience: number;
  is_verified: boolean;
  rating_avg: string;
  rating_count: number;
  created_at: string;
  updated_at: string;
  avatar_url?: string;
}

export interface ProviderWithUser extends Provider {
  user: User;
  country: Country;
  province: Province;
  city: City;
  services_count: number;
  categories_count: number;
  reviews_count: number;
  average_rating: number;
}

export interface ProviderDetail extends ProviderWithUser {
  services: Service[];
  categories: Category[];
  reviews: Review[];
}

export interface CreateProviderRequest {
  description: string;
  years_of_experience: number;
}

export interface UpdateProviderRequest {
  description?: string;
  years_of_experience?: number;
}

export interface ProviderVerificationRequest {
  is_verified: boolean;
}

// Search and filter types
export interface ProviderSearchFilters {
  search?: string;
  category?: string;
  service?: string;
  country_id?: string;
  province_id?: string;
  city_id?: string;
  sort?: 'rating' | 'created_at' | 'name';
  order?: 'asc' | 'desc';
  page?: number;
  limit?: number;
}

export interface ProviderStats {
  services_count: number;
  categories_count: number;
  reviews_count: number;
  average_rating: number;
}
