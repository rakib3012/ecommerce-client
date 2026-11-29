import type { UserRole } from "@/lib/types/auth";

export const SESSION_COOKIE_NAME = "session_token";

export const PUBLIC_ROUTES = [
  "/",
  "/shop",
  "/about",
  "/contact",
  "/login",
  "/register",
  "/access-denied",
] as const;

export const PROTECTED_PREFIXES = ["/admin"] as const;

// শুধুমাত্র ADMIN এবং SUPER_ADMIN অ্যাডমিন কনসোলে ঢুকতে পারবে (CUSTOMER বাদ দেওয়া হয়েছে)
export const ADMIN_CONSOLE_ROLES: readonly UserRole[] = [
  "ADMIN",
  "SUPER_ADMIN",
];

export type AppPermission =
  | "customer:read"
  | "customer:orders"
  | "customer:profile"
  | "admin:dashboard"
  | "admin:products"
  | "admin:orders:read"
  | "admin:orders:update"
  | "admin:users"
  | "admin:settings"
  | "super_admin:audit_logs";

const ROLE_PERMISSIONS: Record<UserRole, readonly AppPermission[]> = {
  CUSTOMER: ["customer:read", "customer:orders", "customer:profile"],
  ADMIN: [
    "customer:read",
    "customer:orders",
    "customer:profile",
    "admin:dashboard",
    "admin:products",
    "admin:orders:read",
    "admin:orders:update",
    "admin:users",
  ],
  SUPER_ADMIN: [
    "customer:read",
    "customer:orders",
    "customer:profile",
    "admin:dashboard",
    "admin:products",
    "admin:orders:read",
    "admin:orders:update",
    "admin:users",
    "admin:settings",
    "super_admin:audit_logs",
  ],
};

export function normalizeUserRole(roleInput: string): UserRole | null {
  const normalizedRole = roleInput.trim().toUpperCase();
  if (
    normalizedRole === "CUSTOMER" ||
    normalizedRole === "ADMIN" ||
    normalizedRole === "SUPER_ADMIN"
  ) {
    return normalizedRole;
  }
  return null;
}

export function canAccessAdminConsole(userRole: UserRole): boolean {
  return ADMIN_CONSOLE_ROLES.includes(userRole);
}

export function isSuperAdmin(userRole: UserRole): boolean {
  return userRole === "SUPER_ADMIN";
}

export function hasRole(
  userRole: string,
  allowedRoles: readonly UserRole[],
): boolean {
  const normalizedRole = normalizeUserRole(userRole);
  if (!normalizedRole) {
    return false;
  }
  return allowedRoles.includes(normalizedRole);
}

export function hasPermission(
  userRole: string,
  requiredPermission: AppPermission,
): boolean {
  const normalizedRole = normalizeUserRole(userRole);
  if (!normalizedRole) {
    return false;
  }
  return ROLE_PERMISSIONS[normalizedRole].includes(requiredPermission);
}

export function isAuthRoute(pathname: string): boolean {
  return (
    pathname === "/login" ||
    pathname.startsWith("/login/") ||
    pathname === "/register" ||
    pathname.startsWith("/register/")
  );
}

export function isProtectedRoute(pathname: string): boolean {
  return PROTECTED_PREFIXES.some(
    (prefix) => pathname === prefix || pathname.startsWith(`${prefix}/`),
  );
}

export function sanitizeReturnTo(
  candidatePath: string | null | undefined,
): string | null {
  if (!candidatePath) {
    return null;
  }

  const trimmedPath = candidatePath.trim();
  if (
    !trimmedPath.startsWith("/") ||
    trimmedPath.startsWith("//") ||
    trimmedPath.includes("\\") ||
    trimmedPath.includes("://") ||
    isAuthRoute(trimmedPath) ||
    trimmedPath === "/access-denied"
  ) {
    return null;
  }

  return trimmedPath;
}

export function getDefaultDashboardPath(userRole: string): string {
  const normalizedRole = normalizeUserRole(userRole);
  if (normalizedRole && canAccessAdminConsole(normalizedRole)) {
    return "/admin";
  }
  return "/";
}

export function isRouteAllowedForRole(
  pathname: string,
  userRole: string,
): boolean {
  const normalizedRole = normalizeUserRole(userRole);
  if (!normalizedRole) {
    return false;
  }

  // Super Admin sensitive routes
  if (
    pathname.startsWith("/admin/settings") ||
    pathname.startsWith("/admin/audit-logs")
  ) {
    return isSuperAdmin(normalizedRole);
  }

  // General Admin Console routes
  if (pathname === "/admin" || pathname.startsWith("/admin/")) {
    return canAccessAdminConsole(normalizedRole);
  }

  return true;
}
