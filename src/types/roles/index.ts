// Roles types for Ofixia app
// This file can be imported using: import { Role } from '@/types/roles';

export interface Role {
  id: string;
  name: string;
  description: string;
  created_at: string;
  updated_at: string;
}

export interface CreateRoleRequest {
  name: string;
  description: string;
}

export interface UpdateRoleRequest extends Partial<CreateRoleRequest> {
  id: string;
}
