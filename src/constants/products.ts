// Products API constants for Ofixia app
// This file can be imported using: import { PRODUCT_ENDPOINTS } from '@/constants/products';

export const PRODUCT_ENDPOINTS = {
  PRODUCTS: '/products',
  PRODUCT_BY_ID: (id: string) => `/products/${id}`,
  PRODUCTS_BY_CATEGORY: (category: string) => `/products/category/${category}`,
  PRODUCTS_BY_USER: (userId: string) => `/products/user/${userId}`,
  PRODUCTS_BY_PROVIDER: (providerId: string) => `/products/provider/${providerId}`,
  SEARCH_PRODUCTS: '/products/search',
  UPLOAD_IMAGE: '/products/upload-image',
} as const;
