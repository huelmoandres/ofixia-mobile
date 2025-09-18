// Home types for Ofixia app
// This file can be imported using: import { FeaturedProvider, SearchFilters } from '@/types/home';

import { Provider } from '@/types/providers';

export interface FeaturedProvider extends Provider {
  is_featured: boolean;
  featured_order: number;
  rating_display: string;
}

export interface SearchFilters {
  category?: string;
  location?: string;
  rating?: number;
  price?: {
    min?: number;
    max?: number;
  };
}

export interface HomeScreenProps {
  onProviderPress: (providerId: string) => void;
  onSearchPress: () => void;
  onCategoryPress: (categoryId: string) => void;
}

export interface SearchBarProps {
  placeholder?: string;
  value?: string;
  onPress?: () => void;
  onSearch?: (text: string) => void;
  onSubmit?: () => void;
  size?: 'sm' | 'md' | 'lg';
}
