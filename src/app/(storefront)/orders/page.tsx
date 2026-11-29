import { Suspense } from "react";
import type { Metadata } from "next";
import { MyOrdersView } from "@/components/storefront/my-orders-view";

export const metadata: Metadata = {
  title: "My Orders",
  description: "View your order history, payment status, and tracking updates.",
  robots: {
    index: false,
    follow: false,
  },
};

export default function MyOrdersPage() {
  return (
    <Suspense
      fallback={
        <div className="mx-auto max-w-5xl px-4 py-12 sm:px-6 lg:px-8">
          <div className="h-64 animate-pulse rounded-2xl border border-border/60 bg-card" />
        </div>
      }
    >
      <MyOrdersView />
    </Suspense>
  );
}
