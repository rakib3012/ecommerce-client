import * as React from "react";
import { Suspense } from "react";
import ShopSidebar from "@/components/storefront/shop-sidebar";

export default function ShopLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <Suspense
      fallback={
        <div className="mx-auto max-w-7xl px-4 py-12 text-sm text-muted-foreground sm:px-6 lg:px-8">
          Loading shop…
        </div>
      }
    >
      <section className="mx-auto flex w-full max-w-7xl flex-col gap-6 px-4 py-6 sm:px-6 sm:py-8 lg:flex-row lg:items-start lg:gap-8 lg:px-8">
        <div className="w-full shrink-0 lg:w-64 xl:w-72">
          <ShopSidebar />
        </div>
        <div className="min-w-0 flex-1">{children}</div>
      </section>
    </Suspense>
  );
}
