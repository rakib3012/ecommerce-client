import { Suspense } from "react";
import type { Metadata } from "next";
import { AdminProductsView } from "@/components/admin/products/admin-products-view";
import { requirePermission } from "@/lib/auth/session";

export const metadata: Metadata = {
  title: "Admin Products",
  description: "Manage catalog products, pricing, and visibility.",
  robots: {
    index: false,
    follow: false,
  },
};

async function ProtectedAdminProducts() {
  await requirePermission("admin:products", "/admin/products");
  return <AdminProductsView />;
}

export default function AdminProductsPage() {
  return (
    <Suspense
      fallback={
        <div className="py-12 text-center text-sm text-muted-foreground">
          Loading products...
        </div>
      }
    >
      <ProtectedAdminProducts />
    </Suspense>
  );
}
