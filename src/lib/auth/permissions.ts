import type { UserRole } from "@/lib/types/auth";

export type AppPermission =
  | "customer:read"
  | "customer:orders"
  | "customer:profile"
  | "admin:dashboard"
  | "admin:products"
  | "admin:orders:read"
  | "admin:orders:update"
  | "admin:users"
  | "admin:settings";

const ROLE_PERMISSIONS: Record<UserRole, readonly AppPermission[]> = {
  CUSTOMER: ["customer:read", "customer:orders", "customer:profile"],
  OPERATOR: [
    "customer:read",
    "customer:orders",
    "customer:profile",
    "admin:dashboard",
    "admin:orders:read",
    "admin:orders:update",
  ],
  ADMIN: [
    "customer:read",
    "customer:orders",
    "customer:profile",
    "admin:dashboard",
    "admin:products",
    "admin:orders:read",
    "admin:orders:update",
    "admin:users",
    "admin:settings",
  ],
};

export function normalizeUserRole(rawRole: string): UserRole | null {
  const upperRole = rawRole.toUpperCase();
  if (
    upperRole === "CUSTOMER" ||
    upperRole === "ADMIN" ||
    upperRole === "OPERATOR"
  ) {
    return upperRole;
  }
  return null;
}

export function hasRole(
  userRole: string,
  allowedRoles: readonly UserRole[]
): boolean {
  const normalized = normalizeUserRole(userRole);
  if (!normalized) {
    return false;
  }
  return allowedRoles.includes(normalized);
}

export function hasPermission(
  userRole: string,
  requiredPermission: AppPermission
): boolean {
  const normalized = normalizeUserRole(userRole);
  if (!normalized) {
    return false;
  }
  return ROLE_PERMISSIONS[normalized].includes(requiredPermission);
}
