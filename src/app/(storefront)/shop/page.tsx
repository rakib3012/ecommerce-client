import { Suspense } from "react";
import type { Metadata } from "next";
import { ShopCatalog } from "@/components/storefront/shop-catalog";

export const metadata: Metadata = {
  title: "Shop",
  description:
    "Browse seasonal apparel and fashion essentials at Atelier Dhaka.",
};

export default function ShopPage() {
  return (
    <Suspense
      fallback={
        <div className="py-12 text-sm text-muted-foreground">
          Loading products...
        </div>
      }
    >
      <ShopCatalog />
    </Suspense>
  );
}
