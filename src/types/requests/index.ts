// Request types for Ofixia app
// This file can be imported using: import { CategoryRequest, ServiceRequest } from '@/types/requests';

export interface CategoryRequest {
  id: string;
  name: string;
  description: string;
  status: 'PENDING' | 'APPROVED' | 'REJECTED';
  admin_notes?: string;
  user_id: string;
  created_at: string;
  updated_at: string;
}

export interface ServiceRequest {
  id: string;
  name: string;
  description: string;
  category_id: string;
  status: 'PENDING' | 'APPROVED' | 'REJECTED';
  admin_notes?: string;
  user_id: string;
  created_at: string;
  updated_at: string;
  category?: {
    id: string;
    name: string;
  };
  requester?: {
    id: string;
    full_name: string;
    email: string;
  };
}

export interface CreateCategoryRequestRequest {
  name: string;
  description: string;
}

export interface CreateServiceRequestRequest {
  name: string;
  description: string;
  category_id: string;
}

export interface UpdateRequestRequest {
  status: 'APPROVED' | 'REJECTED';
  admin_notes?: string;
}

// API Response types
export interface CategoryRequestsResponse {
  data: CategoryRequest[];
  status: string;
}

export interface ServiceRequestsResponse {
  data: ServiceRequest[];
  status: string;
}

export interface CategoryRequestResponse {
  data: CategoryRequest;
  status: string;
}

export interface ServiceRequestResponse {
  data: ServiceRequest;
  status: string;
}
