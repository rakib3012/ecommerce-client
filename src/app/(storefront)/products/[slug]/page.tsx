import { Suspense } from "react";
import type { Metadata } from "next";
import { ProductDetailView } from "@/components/storefront/product-detail-view";

export const metadata: Metadata = {
  title: "Product Details",
  description: "View product details and pricing at Atelier Dhaka.",
};

interface ProductDetailPageProps {
  params: Promise<{ slug: string }>;
}

async function ProductDetailContent({ params }: ProductDetailPageProps) {
  const { slug } = await params;
  return <ProductDetailView slug={slug} />;
}

export default function ProductDetailPage({
  params,
}: ProductDetailPageProps) {
  return (
    <Suspense
      fallback={
        <div className="mx-auto max-w-5xl px-4 py-12 text-sm text-muted-foreground sm:px-6 lg:px-8">
          Loading product...
        </div>
      }
    >
      <ProductDetailContent params={params} />
    </Suspense>
  );
}
