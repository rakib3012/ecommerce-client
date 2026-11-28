---
name: auth-and-route-protection
description: >-
  Production-ready Next.js 16 App Router authentication, HttpOnly BFF session management, Proxy pre-checks, server-only DAL guards, and FastAPI RBAC integration.
---

# Skill — Authentication & Route Protection

## 1. Authentication vs Authorization
- **Authentication:** Verifying *who* the user is via a validated backend session (`getCurrentUser()` calling FastAPI `GET /api/v1/users/me` with the `HttpOnly` `session_token` cookie).
- **Authorization:** Verifying *what* the user can access via `requireRole()` / `requirePermission()` against backend-issued roles (`CUSTOMER`, `OPERATOR`, `ADMIN`).
- Never treat cookie presence or Zustand client state as proof of authorization.

## 2. Public and Protected Route Conventions
- **Public routes:** `/`, `/home`, `/shop`, `/products`, `/products/[slug]`, `/about`, `/contact`, `/login`, `/register`, `/access-denied`.
- **Customer protected routes:** `/user/*` (`/user/dashboard`, `/user/profile`, `/user/orders`, `/user/settings`).
- **Admin protected routes:** `/admin/*` (`/admin/dashboard`, `/admin/products`, `/admin/orders`, `/admin/users`, `/admin/settings`).
- Centralize prefixes, `sanitizeReturnTo`, `getDefaultDashboardForRole`, and `isRouteAllowedForRole` in `src/lib/auth/routes.ts`.

## 3. Proxy Implementation Rules (`src/proxy.ts`)
- Use Next.js 16 `export function proxy(request: NextRequest)` (never deprecated `middleware.ts`).
- Check only for the presence of `SESSION_COOKIE_NAME` (`session_token`) on protected prefixes (`/admin/:path*`, `/user/:path*`, `/dashboard/:path*`).
- Redirect unauthenticated requests to `/login?returnTo=<safe-path>`.
- Never block public pages.
- Never perform slow database or FastAPI HTTP calls inside `proxy.ts`.
- Never trust a client-writable `role` cookie in `proxy.ts`.

## 4. Server-Only DAL Patterns (`src/lib/auth/`)
- Mark `src/lib/auth/session.ts` and `src/lib/auth/guards.ts` with `import "server-only"`.
- `getCurrentUser()` reads `session_token` from `cookies()` and validates it against FastAPI `GET /api/v1/users/me` (`cache: "no-store"`), returning `null` if missing, expired, 401/403, or `is_active !== true`.
- `requireAuth(returnTo)` redirects to `/login?returnTo=...` when `getCurrentUser()` returns `null`.
- `requireRole(allowedRoles, returnTo)` and `requirePermission(permission, returnTo)` redirect to `/access-denied` when unauthorized.
- With `cacheComponents: true`, wrap async Server Components calling `cookies()` / `requireAuth()` in `<Suspense>`.
- Never pass `session_token` or `access_token` to Client Components.

## 5. RBAC and Permission Checks
- Use FastAPI's exact `UserRole` enum (`CUSTOMER`, `ADMIN`, `OPERATOR`) in `src/lib/auth/permissions.ts`.
- Map roles to least-privilege permissions (`admin:dashboard`, `admin:products`, `admin:users`, `customer:read`, etc.).
- FastAPI backend must independently enforce RBAC on every protected API endpoint.

## 6. FastAPI Integration
- BFF route handlers (`src/app/api/auth/login/route.ts`, `logout/route.ts`, `me/route.ts`) bridge FastAPI `POST /api/v1/users/login` and `GET /api/v1/users/me` to an `HttpOnly`, `SameSite=Lax`, `Path=/` `session_token` cookie.
- Client hooks (`useLogin`, `useLogout`) use `fetch` with `credentials: "include"` and TanStack Query (never Axios).
- `useAuthStore` stores only non-sensitive `AuthenticatedUser` profile data hydrated from `/api/auth/me`.

## 7. Session Security
- Never store tokens, passwords, or OTPs in `localStorage`, `sessionStorage`, or JS-readable cookies (`js-cookie`).
- Always sanitize `returnTo` (`sanitizeReturnTo`) to prevent open redirects (`//evil.com`, `https://...`, `\\`, `/login` loops).
- On logout: call `POST /api/auth/logout`, expire `session_token` and `refresh_token` cookies (`maxAge: 0, path: "/"`), clear Zustand state and `queryClient.clear()`, and redirect to `/home`.

## 8. Common Authentication Mistakes to Avoid
- Trusting `Cookies.get("role")` or `Cookies.get("token")` in `proxy.ts` without server-side FastAPI validation.
- Checking auth only in a layout without page/DAL guards, or causing redirect loops with expired cookies on `/login`.
- Allowing unvalidated `returnTo` query parameters (open redirect vulnerability).
- Forgetting `cache: "no-store"` on `/api/v1/users/me` or `/api/auth/me`.

## 9. Testing Requirements
- Verify guest access on public routes (`/home`, `/shop`, `/about`, `/contact`, `/login`, `/register`).
- Verify guest redirect to `/login?returnTo=...` on `/user/dashboard` and `/admin/dashboard`.
- Verify invalid/expired `session_token` cookie is rejected (`401` on `/api/auth/me`, redirected to `/login` on protected pages).
- Verify customer access to `/user/dashboard` and 403 `/access-denied` on `/admin/dashboard`.
- Verify admin access to `/admin/dashboard`.
- Verify logout clears session and blocks subsequent `/admin/dashboard` or `/user/dashboard` access.
- Verify `sanitizeReturnTo` rejects external URLs and unauthorized post-login destinations.
