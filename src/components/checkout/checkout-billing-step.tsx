"use client";

import Link from "next/link";
import {
  ArrowLeft,
  CreditCard,
  Loader2,
  MapPin,
  ReceiptText,
  ShieldCheck,
  Truck,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import type { CheckoutAddressFormValues } from "@/lib/schemas/checkout";
import type { PaymentMethod } from "@/lib/types/order";
import { cn } from "@/lib/utils";
import type { CartBagItem } from "@/stores/cart-store";

interface CheckoutBillingStepProps {
  addressValues: CheckoutAddressFormValues;
  cartItems: CartBagItem[];
  resolvedSubtotal?: number;
  resolvedLineCount?: number;
  paymentMethod: PaymentMethod;
  isAuthenticated: boolean;
  isSubmitting: boolean;
  errorMessage: string | null;
  onSelectPaymentMethod: (method: PaymentMethod) => void;
  onEditAddress: () => void;
  onConfirmOrder: () => void;
}

function formatPriceBdt(amountInput: number | string): string {
  const numericAmount = Number(amountInput);
  if (Number.isNaN(numericAmount)) {
    return `৳${amountInput}`;
  }
  return `৳${numericAmount.toLocaleString("en-BD", {
    minimumFractionDigits: 0,
    maximumFractionDigits: 2,
  })}`;
}

export function CheckoutBillingStep({
  addressValues,
  cartItems,
  resolvedSubtotal,
  resolvedLineCount,
  paymentMethod,
  isAuthenticated,
  isSubmitting,
  errorMessage,
  onSelectPaymentMethod,
  onEditAddress,
  onConfirmOrder,
}: CheckoutBillingStepProps) {
  const localBagSubtotal = cartItems.reduce((runningTotal, cartEntry) => {
    const unitPrice = Number(cartEntry.unitPrice);
    if (Number.isNaN(unitPrice)) {
      return runningTotal;
    }
    return runningTotal + unitPrice * cartEntry.quantity;
  }, 0);

  const bagSubtotal =
    typeof resolvedSubtotal === "number" ? resolvedSubtotal : localBagSubtotal;
  const lineCount =
    typeof resolvedLineCount === "number"
      ? resolvedLineCount
      : cartItems.length;

  return (
    <section className="space-y-6">
      {/* Billing Header & Address Review */}
      <div className="rounded-2xl border border-border/60 bg-card p-6 shadow-xs sm:p-8">
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-border/60 pb-5">
          <div className="flex items-start gap-3">
            <div className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-secondary text-secondary-foreground">
              <ReceiptText className="size-5" aria-hidden="true" />
            </div>
            <div>
              <h2 className="text-xl font-semibold tracking-tight text-card-foreground">
                Billing Details
              </h2>
              <p className="mt-0.5 text-sm text-muted-foreground">
                Review your shipping address, select payment method, and confirm
                your order.
              </p>
            </div>
          </div>

          <Button
            type="button"
            variant="outline"
            size="sm"
            disabled={isSubmitting}
            onClick={onEditAddress}
            className="gap-1.5 rounded-xl"
          >
            <ArrowLeft className="size-3.5" aria-hidden="true" />
            <span>Edit Address</span>
          </Button>
        </div>

        {/* Shipping snapshot */}
        <div className="mt-5 rounded-xl border border-border/60 bg-background p-4">
          <div className="flex items-center gap-2 text-xs font-semibold tracking-wider text-muted-foreground uppercase">
            <MapPin className="size-3.5" aria-hidden="true" />
            <span>Shipping To</span>
          </div>
          <p className="mt-2 text-sm font-semibold text-foreground">
            {addressValues.full_name} · {addressValues.phone}
          </p>
          <p className="mt-0.5 text-sm text-muted-foreground">
            {addressValues.address_line}, {addressValues.area},{" "}
            {addressValues.district}
          </p>
          <p className="mt-1 text-xs font-medium text-muted-foreground">
            Zone:{" "}
            {addressValues.delivery_zone === "INSIDE_DHAKA"
              ? "Inside Dhaka"
              : "Outside Dhaka"}
            {addressValues.coupon_code
              ? ` · Coupon: ${addressValues.coupon_code.toUpperCase()}`
              : ""}
          </p>
          {addressValues.notes ? (
            <p className="mt-1 text-xs text-muted-foreground">
              Note: {addressValues.notes}
            </p>
          ) : null}
        </div>

        {/* Payment Method */}
        <div className="mt-6 space-y-3">
          <h3 className="text-sm font-semibold text-foreground">
            Payment Method
          </h3>
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
            <button
              type="button"
              disabled={isSubmitting}
              onClick={() => onSelectPaymentMethod("COD")}
              className={cn(
                "flex items-start gap-3 rounded-xl border p-4 text-left transition-all",
                paymentMethod === "COD"
                  ? "border-foreground bg-secondary/70 ring-2 ring-ring"
                  : "border-border/60 bg-background hover:bg-muted/50"
              )}
            >
              <Truck
                className="mt-0.5 size-5 shrink-0 text-foreground"
                aria-hidden="true"
              />
              <div>
                <p className="text-sm font-semibold text-foreground">
                  Cash on Delivery (COD)
                </p>
                <p className="mt-0.5 text-xs text-muted-foreground">
                  Pay in cash when your parcel arrives at your doorstep.
                </p>
              </div>
            </button>

            <button
              type="button"
              disabled={isSubmitting}
              onClick={() => onSelectPaymentMethod("SSLCOMMERZ")}
              className={cn(
                "flex items-start gap-3 rounded-xl border p-4 text-left transition-all",
                paymentMethod === "SSLCOMMERZ"
                  ? "border-foreground bg-secondary/70 ring-2 ring-ring"
                  : "border-border/60 bg-background hover:bg-muted/50"
              )}
            >
              <CreditCard
                className="mt-0.5 size-5 shrink-0 text-foreground"
                aria-hidden="true"
              />
              <div>
                <p className="text-sm font-semibold text-foreground">
                  Online Payment (SSLCommerz)
                </p>
                <p className="mt-0.5 text-xs text-muted-foreground">
                  Card, bKash, Nagad, or mobile banking via SSLCommerz.
                </p>
              </div>
            </button>
          </div>
        </div>

        {/* Billing Totals Breakdown */}
        <div className="mt-6 space-y-2.5 rounded-xl border border-border/60 bg-background p-4 text-sm">
          <div className="flex items-center justify-between text-muted-foreground">
            <span>Items Subtotal ({lineCount} line items)</span>
            <span className="font-semibold text-foreground">
              {formatPriceBdt(bagSubtotal)}
            </span>
          </div>
          <div className="flex items-center justify-between text-muted-foreground">
            <span>Delivery Charge &amp; Coupon Discount</span>
            <span className="text-xs font-medium text-muted-foreground">
              Calculated by server upon confirmation
            </span>
          </div>
          <div className="flex items-center justify-between border-t border-border/60 pt-2.5 text-base font-bold text-foreground">
            <span>Estimated Items Total</span>
            <span>{formatPriceBdt(bagSubtotal)}</span>
          </div>
        </div>

        {!isAuthenticated ? (
          <div
            role="status"
            className="mt-5 flex flex-col justify-between gap-3 rounded-xl border border-amber-500/40 bg-amber-500/10 p-4 text-sm sm:flex-row sm:items-center"
          >
            <p className="font-medium text-foreground">
              Please sign in to submit and track your order.
            </p>
            <Link
              href="/login?returnTo=/checkout"
              className="inline-flex min-h-9 shrink-0 items-center justify-center rounded-xl bg-foreground px-4 text-xs font-semibold text-background transition-opacity hover:opacity-90"
            >
              Sign in to Continue
            </Link>
          </div>
        ) : null}

        {errorMessage ? (
          <div
            role="alert"
            className="mt-5 rounded-xl border border-destructive/40 bg-destructive/10 px-4 py-3 text-sm font-medium text-destructive"
          >
            {errorMessage}
          </div>
        ) : null}

        <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-border/60 pt-5">
          <div className="flex items-center gap-2 text-xs text-muted-foreground">
            <ShieldCheck className="size-4 text-foreground" aria-hidden="true" />
            <span>Server-verified pricing &amp; stock check on confirm</span>
          </div>

          <Button
            type="button"
            disabled={isSubmitting || !isAuthenticated}
            onClick={onConfirmOrder}
            className="min-h-12 gap-2 rounded-xl bg-accent px-7 text-sm font-semibold text-accent-foreground hover:opacity-90"
          >
            {isSubmitting ? (
              <>
                <Loader2 className="size-4 animate-spin" aria-hidden="true" />
                <span>Placing Order...</span>
              </>
            ) : (
              <span>Confirm Order</span>
            )}
          </Button>
        </div>
      </div>
    </section>
  );
}
