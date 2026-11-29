import "server-only";

import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { connection } from "next/server";
import {
  hasPermission,
  hasRole,
  normalizeUserRole,
  sanitizeReturnTo,
  SESSION_COOKIE_NAME,
  type AppPermission,
} from "@/lib/auth/permissions";
import {
  getApiBaseUrl,
  type AuthenticatedUser,
  type User,
  type UserRole,
} from "@/lib/types/auth";

export async function getServerSessionToken(): Promise<string | null> {
  const cookieStore = await cookies();
  const token = cookieStore.get(SESSION_COOKIE_NAME)?.value?.trim();
  return token && token.length > 0 ? token : null;
}

export async function getCurrentUser(): Promise<AuthenticatedUser | null> {
  await connection();
  const sessionToken = await getServerSessionToken();
  if (!sessionToken) {
    return null;
  }

  try {
    const response = await fetch(`${getApiBaseUrl()}/api/v1/users/me`, {
      method: "GET",
      headers: {
        Accept: "application/json",
        Authorization: `Bearer ${sessionToken}`,
      },
      cache: "no-store",
    });

    if (!response.ok) {
      return null;
    }

    const userPayload = (await response.json()) as Partial<User>;
    const normalizedRole =
      typeof userPayload.role === "string"
        ? normalizeUserRole(userPayload.role)
        : null;

    if (
      typeof userPayload.id !== "number" ||
      typeof userPayload.email !== "string" ||
      typeof userPayload.first_name !== "string" ||
      typeof userPayload.last_name !== "string" ||
      typeof userPayload.mobile !== "string" ||
      userPayload.is_active !== true ||
      !normalizedRole
    ) {
      return null;
    }

    return {
      id: userPayload.id,
      first_name: userPayload.first_name,
      last_name: userPayload.last_name,
      email: userPayload.email,
      mobile: userPayload.mobile,
      role: normalizedRole,
      is_active: userPayload.is_active,
      is_verified: Boolean(userPayload.is_verified),
    };
  } catch {
    return null;
  }
}

export async function requireAuth(
  returnTo?: string
): Promise<AuthenticatedUser> {
  const currentUser = await getCurrentUser();

  if (!currentUser) {
    const safeReturnTo = sanitizeReturnTo(returnTo);
    const loginUrl = safeReturnTo
      ? `/login?returnTo=${encodeURIComponent(safeReturnTo)}`
      : "/login";
    redirect(loginUrl);
  }

  return currentUser;
}

export async function requireRole(
  allowedRoles: readonly UserRole[],
  returnTo?: string
): Promise<AuthenticatedUser> {
  const currentUser = await requireAuth(returnTo);

  if (!hasRole(currentUser.role, allowedRoles)) {
    redirect("/access-denied");
  }

  return currentUser;
}

export async function requirePermission(
  requiredPermission: AppPermission,
  returnTo?: string
): Promise<AuthenticatedUser> {
  const currentUser = await requireAuth(returnTo);

  if (!hasPermission(currentUser.role, requiredPermission)) {
    redirect("/access-denied");
  }

  return currentUser;
}
