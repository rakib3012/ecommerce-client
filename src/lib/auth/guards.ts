import "server-only";

import { redirect } from "next/navigation";
import {
  hasPermission,
  hasRole,
  type AppPermission,
} from "@/lib/auth/permissions";
import { sanitizeReturnTo } from "@/lib/auth/routes";
import { getCurrentUser } from "@/lib/auth/session";
import type { AuthenticatedUser, UserRole } from "@/lib/types/auth";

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
