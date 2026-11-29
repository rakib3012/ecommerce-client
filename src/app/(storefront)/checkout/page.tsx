import { Suspense } from "react";
import type { Metadata } from "next";
import { CheckoutFlow } from "@/components/checkout/checkout-flow";

export const metadata: Metadata = {
  title: "Checkout",
  description:
    "Enter delivery address, review billing details, and confirm your order.",
};

export default function CheckoutPage() {
  return (
    <Suspense
      fallback={
        <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 lg:px-8">
          <div className="h-72 animate-pulse rounded-2xl border border-border/60 bg-card" />
        </div>
      }
    >
      <CheckoutFlow />
    </Suspense>
  );
}
