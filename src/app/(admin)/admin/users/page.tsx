import { Suspense } from "react";
import type { Metadata } from "next";
import { AdminUsersView } from "@/components/admin/users/admin-users-view";
import { requirePermission } from "@/lib/auth/session";

export const metadata: Metadata = {
  title: "Admin Users",
  description: "Manage user accounts, roles, and verification status.",
  robots: {
    index: false,
    follow: false,
  },
};

async function ProtectedAdminUsers() {
  await requirePermission("admin:users", "/admin/users");
  return <AdminUsersView />;
}

export default function AdminUsersPage() {
  return (
    <Suspense
      fallback={
        <div className="py-12 text-center text-sm text-muted-foreground">
          Loading users...
        </div>
      }
    >
      <ProtectedAdminUsers />
    </Suspense>
  );
}
