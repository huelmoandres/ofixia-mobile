// Users types for Ofixia app
// This file can be imported using: import { UserProfile, UpdateUserRequest } from '@/types/users';

import { User } from '@/types/auth';

export interface UserProfile extends User {
  // Inherits all User properties
  // Additional profile-specific properties can be added here if needed
}

export interface UpdateUserRequest {
  full_name?: string;
  email?: string;
  phone?: string;
}

export interface UserStats {
  totalProducts: number;
  totalSales: number;
  averageRating: number;
  totalReviews: number;
}

export interface UserPreferences {
  notifications_enabled: boolean;
  email_notifications: boolean;
  push_notifications: boolean;
  language: string;
  timezone: string;
}

export interface UserActivity {
  last_login: string;
  login_count: number;
  created_products: number;
  completed_transactions: number;
}
