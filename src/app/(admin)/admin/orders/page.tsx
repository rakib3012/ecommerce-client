import { Suspense } from "react";
import type { Metadata } from "next";
import { AdminOrdersView } from "@/components/admin/orders/admin-orders-view";
import { requirePermission } from "@/lib/auth/session";

export const metadata: Metadata = {
  title: "Admin Orders",
  description: "Review and manage customer orders and status updates.",
  robots: {
    index: false,
    follow: false,
  },
};

async function ProtectedAdminOrders() {
  await requirePermission("admin:orders:read", "/admin/orders");
  return <AdminOrdersView />;
}

export default function AdminOrdersPage() {
  return (
    <Suspense
      fallback={
        <div className="py-12 text-center text-sm text-muted-foreground">
          Loading orders...
        </div>
      }
    >
      <ProtectedAdminOrders />
    </Suspense>
  );
}
