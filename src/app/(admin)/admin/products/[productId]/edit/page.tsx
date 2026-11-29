import { Suspense } from "react";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { AdminEditProductView } from "@/components/admin/products/product-editor-view";
import { requirePermission } from "@/lib/auth/session";

export const metadata: Metadata = {
  title: "Edit Product",
  description: "Edit product details, pricing, images, and attributes.",
  robots: {
    index: false,
    follow: false,
  },
};

interface EditProductPageProps {
  params: Promise<{ productId: string }>;
}

async function ProtectedEditProduct({ params }: EditProductPageProps) {
  const { productId } = await params;
  const numericProductId = Number(productId);
  if (Number.isNaN(numericProductId) || numericProductId <= 0) {
    notFound();
  }

  await requirePermission(
    "admin:products",
    `/admin/products/${numericProductId}/edit`
  );
  return <AdminEditProductView productId={numericProductId} />;
}

export default function AdminEditProductPage({
  params,
}: EditProductPageProps) {
  return (
    <Suspense
      fallback={
        <div className="py-12 text-center text-sm text-muted-foreground">
          Loading product...
        </div>
      }
    >
      <ProtectedEditProduct params={params} />
    </Suspense>
  );
}
