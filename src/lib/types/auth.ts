export type UserRole = "CUSTOMER" | "ADMIN" | "SUPER_ADMIN";

export interface User {
  id: number;
  first_name: string;
  last_name: string;
  email: string;
  mobile: string;
  role: UserRole;
  is_active: boolean;
  is_verified: boolean;
  created_at: string;
  updated_at: string;
}

export interface AuthenticatedUser {
  id: number;
  first_name: string;
  last_name: string;
  email: string;
  mobile: string;
  role: UserRole;
  is_active: boolean;
  is_verified: boolean;
}

export interface RegisterRequest {
  first_name: string;
  last_name: string;
  email: string;
  mobile: string;
  password: string;
}

export type RegisterResponse = User;

export interface LoginRequest {
  email: string;
  password: string;
}

export interface LoginSessionResponse {
  user: AuthenticatedUser;
}

export function getApiBaseUrl(): string {
  const configuredBaseUrl = process.env.NEXT_PUBLIC_API_BASE_URL?.trim();
  if (configuredBaseUrl && configuredBaseUrl.length > 0) {
    return configuredBaseUrl.replace(/\/+$/, "");
  }

  return "http://127.0.0.1:8000";
}
