// Products types for Ofixia app
// This file can be imported using: import { Product, ProductStatus } from '@/types/products';

import { User } from '@/types/auth';

export interface Product {
  id: string;
  title: string;
  description: string;
  price: number;
  images: string[];
  category: string;
  seller_id: string;
  seller: User;
  status: ProductStatus;
  created_at: string;
  updated_at: string;
}

export type ProductStatus = 'active' | 'sold' | 'inactive';

export interface CreateProductRequest {
  title: string;
  description: string;
  price: number;
  images: string[];
  category: string;
}

export interface UpdateProductRequest extends Partial<CreateProductRequest> {
  id: string;
}

export interface ProductFilters {
  category?: string;
  min_price?: number;
  max_price?: number;
  status?: ProductStatus;
  search?: string;
  seller_id?: string;
}
