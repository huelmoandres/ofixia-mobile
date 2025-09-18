// Categories types for Ofixia app
// This file can be imported using: import { Category } from '@/types/categories';

export interface Category {
  id: string;          
  name: string;        
  description?: string; 
  created_at: string;   
  updated_at: string;   
}

export interface CreateCategoryRequest {
  name: string;
  description?: string;
}

export interface UpdateCategoryRequest extends Partial<CreateCategoryRequest> {
  id: string;
}
