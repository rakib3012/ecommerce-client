import { Suspense } from "react";
import type { Metadata } from "next";
import { AdminNewProductView } from "@/components/admin/products/product-editor-view";
import { requirePermission } from "@/lib/auth/session";

export const metadata: Metadata = {
  title: "Add New Product",
  description: "Add a new product to the storefront catalog.",
  robots: {
    index: false,
    follow: false,
  },
};

async function ProtectedNewProduct() {
  await requirePermission("admin:products", "/admin/products/new");
  return <AdminNewProductView />;
}

export default function AdminNewProductPage() {
  return (
    <Suspense
      fallback={
        <div className="py-12 text-center text-sm text-muted-foreground">
          Loading product editor...
        </div>
      }
    >
      <ProtectedNewProduct />
    </Suspense>
  );
}
