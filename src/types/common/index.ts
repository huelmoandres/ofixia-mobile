// Common types for Ofixia app
// This file can be imported using: import { ApiResponse, ApiErrorResponse, PaginatedApiResponse } from '@/types/common';
// These types define the standard API response structures used throughout the application.

/**
 * Base API response structure for non-paginated endpoints
 * Used when the backend returns a single object or simple data
 */
export interface ApiResponse<T> {
  data: T;
  status: string;
}

/**
 * Error response structure from backend
 * Used when API calls fail and return error information
 */
export interface ApiErrorResponse {
  data: null;
  status: 'error';
  message: string;
  statusCode: number;
}

/**
 * Paginated API response structure for paginated endpoints
 * Used when the backend returns a list of items with pagination metadata
 * Extends ApiResponse to include pagination information in the meta field
 */
export interface PaginatedApiResponse<T> extends ApiResponse<T[]> {
  meta: {
    page: number;           // Current page number
    limit: number;          // Items per page
    total: number;          // Total number of items
    totalPages: number;     // Total number of pages
    hasPreviousPage: boolean; // Whether there's a previous page
    hasNextPage: boolean;   // Whether there's a next page
    previousPage: number | null; // Previous page number or null
    nextPage: number | null;     // Next page number or null
  };
}
