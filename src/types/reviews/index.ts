// Reviews types for Ofixia app
// This file can be imported using: import { Review } from '@/types/reviews';

export type ReviewType = 'provider' | 'client' | 'service';

export interface Review {
  id: string;                 
  rating: number;              
  comment: string;              
  created_at: string;            
  updated_at: string;            
  reviewer_name: string;         
  service_request_id?: string;  
  review_type: ReviewType;       
  reviewed_user_id?: string;     
}

export interface CreateReviewRequest {
  rating: number;
  comment: string;
  review_type: ReviewType;
  reviewed_user_id?: string;
  service_request_id?: string;
}

export interface UpdateReviewRequest extends Partial<CreateReviewRequest> {
  id: string;
}
