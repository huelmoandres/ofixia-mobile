// Auth types for Ofixia app
// This file can be imported using: import { AuthState, LoginCredentials } from '@/types/auth';

import { Role } from '@/types/roles';
import { Provider } from '@/types/providers';

export interface User {
  id: string;
  email: string;
  full_name: string;
  phone: string;
  is_active: boolean;
  created_at: string;
  updated_at: string;
  roles: Role[];
  provider: Provider | null;
}

export interface AuthState {
  user: User | null;
  token: string | null;
  refreshToken: string | null;
  isAuthenticated: boolean;
  isLoading: boolean;
}

export interface LoginCredentials {
  email: string;
  password: string;
}

export interface RegisterCredentials extends LoginCredentials {
  full_name: string;
  phone: string;
  phone_country: string;
  confirmPassword: string;
  userType: 'user' | 'provider';
  // Campos adicionales para proveedores
  description?: string;
  years_of_experience?: number | string;
  country_id?: string;
  province_id?: string;
  city_id?: string;
}

// Tipos específicos para registro según endpoints
export interface UserRegisterRequest {
  email: string;
  password: string;
  full_name: string;
  phone: string;
}

export interface ProviderRegisterRequest {
  email: string;
  password: string;
  full_name: string;
  phone: string;
  description: string;
  years_of_experience: number;
  country_id: string;
  province_id: string;
  city_id: string;
}

export interface AuthResponse {
  user: User;
  token: string;
  refresh_token: string;
  message: string;
}
