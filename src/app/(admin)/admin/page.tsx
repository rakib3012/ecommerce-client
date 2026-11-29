import { Suspense } from "react";
import type { Metadata } from "next";
import { AdminDashboardView } from "@/components/admin/admin-dashboard-view";
import { requirePermission } from "@/lib/auth/session";

export const metadata: Metadata = {
  title: "Admin Overview",
  description: "Storefront operations and analytics overview.",
  robots: {
    index: false,
    follow: false,
  },
};

async function ProtectedAdminOverview() {
  await requirePermission("admin:dashboard", "/admin");
  return <AdminDashboardView />;
}

export default function AdminOverviewPage() {
  return (
    <Suspense
      fallback={
        <div className="py-12 text-center text-sm text-muted-foreground">
          Loading dashboard...
        </div>
      }
    >
      <ProtectedAdminOverview />
    </Suspense>
  );
}
