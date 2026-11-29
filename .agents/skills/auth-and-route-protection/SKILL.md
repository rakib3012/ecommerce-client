---
name: auth-and-route-protection
description: Implements clean 3-file authentication, 3-role RBAC permissions (CUSTOMER, ADMIN, SUPER_ADMIN), and Next.js Edge proxy route protection without file sprawl.
---

# Skill: Clean Auth & RBAC Route Protection

## Strict File Limit (Maximum 3 Auth Files)

NEVER create extra files like `verify-cookies.ts`, `guards.ts`, or `routes.ts`. Maintain ONLY these 3 files:

1. `src/lib/auth/permissions.ts` — Role types (`CUSTOMER`, `ADMIN`, `SUPER_ADMIN`), permission matrix, and route-to-role map.
2. `src/lib/auth/session.ts` — Server & client helpers to read current user session and handle `401` token refresh.
3. `src/proxy.ts` — Next.js Edge proxy protecting `/admin/:path*` and `/account/:path*`.

## Canonical Roles & Access Matrix (`src/lib/auth/permissions.ts`)

```typescript
export type UserRole = "CUSTOMER" | "ADMIN" | "SUPER_ADMIN";

export const ADMIN_CONSOLE_ROLES: readonly UserRole[] = [
  "ADMIN",
  "SUPER_ADMIN",
];

export function canAccessAdminConsole(userRole: UserRole): boolean {
  return ADMIN_CONSOLE_ROLES.includes(userRole);
}

export function isSuperAdmin(userRole: UserRole): boolean {
  return userRole === "SUPER_ADMIN";
}

export function getDefaultDashboardPath(userRole: UserRole): string {
  return canAccessAdminConsole(userRole) ? "/admin" : "/account/orders";
}
```
