export type BackendUserRole = "CUSTOMER" | "ADMIN" | "OPERATOR";

export interface UserAdminRecord {
  id: number;
  first_name: string;
  last_name: string;
  email: string;
  mobile: string;
  role: BackendUserRole;
  is_active: boolean;
  is_verified: boolean;
  created_at: string;
  updated_at: string;
}

export interface UserListParams {
  skip?: number;
  limit?: number;
}

export interface UserAdminUpdatePayload {
  first_name?: string | null;
  last_name?: string | null;
  mobile?: string | null;
  role?: BackendUserRole | null;
  is_active?: boolean | null;
  is_verified?: boolean | null;
}
