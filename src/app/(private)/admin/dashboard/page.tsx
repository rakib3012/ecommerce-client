import { Suspense } from "react";
import type { Metadata } from "next";
import { AdminDashboardView } from "@/components/admin/admin-dashboard-view";
import { requirePermission } from "@/lib/auth/guards";

export const metadata: Metadata = {
  title: "Admin Dashboard",
  description: "Storefront operations and analytics overview.",
  robots: {
    index: false,
    follow: false,
  },
};

async function ProtectedAdminDashboard() {
  await requirePermission("admin:dashboard", "/admin/dashboard");
  return <AdminDashboardView />;
}

export default function AdminDashboardPage() {
  return (
    <Suspense
      fallback={
        <div className="py-12 text-center text-sm text-muted-foreground">
          Loading dashboard...
        </div>
      }
    >
      <ProtectedAdminDashboard />
    </Suspense>
  );
}
