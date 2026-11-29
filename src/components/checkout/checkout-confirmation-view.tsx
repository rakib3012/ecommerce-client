"use client";

import Link from "next/link";
import { CheckCircle2 } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import type { Order } from "@/lib/types/order";

function formatPriceBdt(amountInput: string): string {
  const numericAmount = Number(amountInput);
  if (Number.isNaN(numericAmount)) {
    return `৳${amountInput}`;
  }
  return `৳${numericAmount.toLocaleString("en-BD", {
    minimumFractionDigits: 0,
    maximumFractionDigits: 2,
  })}`;
}

export function CheckoutConfirmationView({
  confirmedOrder,
}: {
  confirmedOrder: Order;
}) {
  return (
    <section className="mx-auto max-w-2xl rounded-2xl border border-border/60 bg-card p-6 shadow-xs sm:p-8">
      <div className="flex flex-col items-center text-center">
        <div className="flex size-14 items-center justify-center rounded-2xl bg-emerald-500/15 text-emerald-700 dark:text-emerald-300">
          <CheckCircle2 className="size-7" aria-hidden="true" />
        </div>
        <p className="mt-4 text-xs font-semibold tracking-widest text-muted-foreground uppercase">
          Order Confirmed
        </p>
        <h1 className="mt-1 text-2xl font-bold tracking-tight text-card-foreground sm:text-3xl">
          Thank you for your order!
        </h1>
        <p className="mt-2 text-sm text-muted-foreground">
          Order Number:{" "}
          <span className="font-semibold text-foreground">
            {confirmedOrder.order_number}
          </span>
        </p>
      </div>

      <div className="mt-6 grid grid-cols-2 gap-3 rounded-xl border border-border/60 bg-background p-4 text-sm sm:grid-cols-3">
        <div>
          <p className="text-xs text-muted-foreground">Status</p>
          <Badge variant="secondary" className="mt-1">
            {confirmedOrder.status.replaceAll("_", " ")}
          </Badge>
        </div>
        <div>
          <p className="text-xs text-muted-foreground">Payment</p>
          <p className="mt-1 font-semibold text-foreground">
            {confirmedOrder.payment_method} ({confirmedOrder.payment_status})
          </p>
        </div>
        <div>
          <p className="text-xs text-muted-foreground">Delivery Zone</p>
          <p className="mt-1 font-semibold text-foreground">
            {confirmedOrder.delivery_zone.replaceAll("_", " ")}
          </p>
        </div>
      </div>

      <div className="mt-5 space-y-2 rounded-xl border border-border/60 bg-background p-4 text-sm">
        <div className="flex justify-between text-muted-foreground">
          <span>Subtotal</span>
          <span className="font-medium text-foreground">
            {formatPriceBdt(confirmedOrder.subtotal)}
          </span>
        </div>
        <div className="flex justify-between text-muted-foreground">
          <span>Discount</span>
          <span className="font-medium text-foreground">
            -{formatPriceBdt(confirmedOrder.discount_amount)}
          </span>
        </div>
        <div className="flex justify-between text-muted-foreground">
          <span>Delivery Fee</span>
          <span className="font-medium text-foreground">
            {formatPriceBdt(confirmedOrder.delivery_fee)}
          </span>
        </div>
        <div className="flex justify-between border-t border-border/60 pt-2 text-base font-bold text-foreground">
          <span>Total Payable</span>
          <span>{formatPriceBdt(confirmedOrder.total_amount)}</span>
        </div>
      </div>

      <div className="mt-6 flex flex-wrap justify-center gap-3">
        <Link
          href="/orders"
          className="inline-flex min-h-11 items-center justify-center rounded-xl bg-accent px-6 text-sm font-semibold text-accent-foreground transition-opacity hover:opacity-90"
        >
          View My Orders
        </Link>
        <Link
          href="/shop"
          className="inline-flex min-h-11 items-center justify-center rounded-xl border border-border/60 bg-background px-6 text-sm font-medium text-foreground transition-colors hover:bg-muted"
        >
          Continue Shopping
        </Link>
      </div>
    </section>
  );
}
