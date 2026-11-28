import { Suspense } from "react";
import type { Metadata } from "next";
import ShopCatalog from "@/components/Shop/ShopCatalog";

export const metadata: Metadata = {
  title: "Products",
  description:
    "Browse seasonal apparel and fashion essentials at Atelier Dhaka.",
};

export default function ProductsPage() {
  return (
    <Suspense
      fallback={
        <div className="mx-auto max-w-7xl px-4 py-12 text-sm text-muted-foreground sm:px-6 lg:px-8">
          Loading products...
        </div>
      }
    >
      <ShopCatalog />
    </Suspense>
  );
}
