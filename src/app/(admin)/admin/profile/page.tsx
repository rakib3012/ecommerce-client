import { Suspense } from "react";
import type { Metadata } from "next";
import { AdminProfileView } from "@/components/admin/profile/admin-profile-view";
import { requirePermission } from "@/lib/auth/session";

export const metadata: Metadata = {
  title: "Admin Profile",
  description: "View and update your admin account profile details.",
  robots: {
    index: false,
    follow: false,
  },
};

async function ProtectedAdminProfile() {
  await requirePermission("admin:dashboard", "/admin/profile");
  return <AdminProfileView />;
}

export default function AdminProfilePage() {
  return (
    <Suspense
      fallback={
        <div className="py-12 text-center text-sm text-muted-foreground">
          Loading profile...
        </div>
      }
    >
      <ProtectedAdminProfile />
    </Suspense>
  );
}
