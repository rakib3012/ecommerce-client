import "server-only";

import { cookies } from "next/headers";
import {
  getApiBaseUrl,
  type AuthenticatedUser,
  type User,
} from "@/lib/types/auth";
import { normalizeUserRole } from "@/lib/auth/permissions";
import { SESSION_COOKIE_NAME } from "@/lib/auth/routes";

export async function getServerSessionToken(): Promise<string | null> {
  const cookieStore = await cookies();
  const token = cookieStore.get(SESSION_COOKIE_NAME)?.value?.trim();
  return token && token.length > 0 ? token : null;
}

export async function getCurrentUser(): Promise<AuthenticatedUser | null> {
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
