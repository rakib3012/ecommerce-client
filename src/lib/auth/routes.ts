export const SESSION_COOKIE_NAME = "session_token";

export const PUBLIC_ROUTES = [
  "/",
  "/home",
  "/shop",
  "/products",
  "/about",
  "/contact",
  "/login",
  "/register",
  "/access-denied",
] as const;

export const CUSTOMER_PROTECTED_PREFIXES = ["/user"] as const;
export const ADMIN_PROTECTED_PREFIXES = ["/admin"] as const;
export const PROTECTED_PREFIXES = ["/user", "/admin", "/dashboard"] as const;

const AUTH_ROUTES = ["/login", "/register"] as const;

export function isAuthRoute(pathname: string): boolean {
  return AUTH_ROUTES.some(
    (route) => pathname === route || pathname.startsWith(`${route}/`)
  );
}

export function isProtectedRoute(pathname: string): boolean {
  return PROTECTED_PREFIXES.some(
    (prefix) => pathname === prefix || pathname.startsWith(`${prefix}/`)
  );
}

export function sanitizeReturnTo(
  rawReturnTo: string | null | undefined
): string | null {
  if (!rawReturnTo) {
    return null;
  }

  const trimmed = rawReturnTo.trim();
  if (!trimmed.startsWith("/") || trimmed.startsWith("//")) {
    return null;
  }

  if (trimmed.includes("\\") || trimmed.includes("://")) {
    return null;
  }

  if (isAuthRoute(trimmed) || trimmed === "/access-denied") {
    return null;
  }

  return trimmed;
}

export function getDefaultDashboardForRole(role: string): string {
  const normalizedRole = role.toUpperCase();
  if (normalizedRole === "ADMIN" || normalizedRole === "OPERATOR") {
    return "/admin/dashboard";
  }

  return "/user/dashboard";
}

export function isRouteAllowedForRole(pathname: string, role: string): boolean {
  const normalizedRole = role.toUpperCase();

  if (
    ADMIN_PROTECTED_PREFIXES.some(
      (prefix) => pathname === prefix || pathname.startsWith(`${prefix}/`)
    )
  ) {
    return normalizedRole === "ADMIN" || normalizedRole === "OPERATOR";
  }

  return true;
}
