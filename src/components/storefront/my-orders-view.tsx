"use client";

import * as React from "react";
import Link from "next/link";
import { Loader2, PackageOpen, RefreshCw, ShoppingBag } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { useMyOrders } from "@/lib/hooks/api/orders/get-orders";
import { useCancelOrder } from "@/lib/hooks/api/orders/mutate-order";
import type { OrderStatus } from "@/lib/types/order";
import { useAuthStore } from "@/stores/auth-store";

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

function getStatusBadgeVariant(
  status: OrderStatus
): "default" | "secondary" | "outline" | "destructive" | "success" | "warning" {
  switch (status) {
    case "DELIVERED":
    case "CONFIRMED":
      return "success";
    case "CANCELLED":
    case "PAYMENT_FAILED":
      return "destructive";
    case "PENDING_PAYMENT":
      return "warning";
    case "PROCESSING":
    case "SHIPPED":
      return "secondary";
    default:
      return "outline";
  }
}

export function MyOrdersView() {
  const currentUser = useAuthStore((state) => state.currentUser);
  const { data: orders = [], isLoading, isError, error, refetch } =
    useMyOrders();
  const cancelOrderMutation = useCancelOrder();
  const [cancellingOrderId, setCancellingOrderId] = React.useState<
    number | null
  >(null);

  if (!currentUser) {
    return (
      <div className="mx-auto max-w-2xl px-4 py-16 text-center sm:px-6">
        <div className="rounded-2xl border border-border/60 bg-card p-10 shadow-xs">
          <div className="mx-auto flex size-14 items-center justify-center rounded-2xl bg-secondary text-secondary-foreground">
            <ShoppingBag className="size-6" aria-hidden="true" />
          </div>
          <h1 className="mt-4 text-2xl font-semibold tracking-tight text-card-foreground">
            Sign in to view your orders
          </h1>
          <p className="mt-2 text-sm text-muted-foreground">
            Track order status, delivery details, and order history from your
            account.
          </p>
          <Link
            href="/login?returnTo=/orders"
            className="mt-6 inline-flex min-h-11 items-center justify-center rounded-xl bg-accent px-6 text-sm font-semibold text-accent-foreground transition-opacity hover:opacity-90"
          >
            Sign in
          </Link>
        </div>
      </div>
    );
  }

  const handleCancelOrder = async (orderId: number) => {
    setCancellingOrderId(orderId);
    try {
      await cancelOrderMutation.mutateAsync(orderId);
    } catch {
      // Displayed via cancelOrderMutation.error
    } finally {
      setCancellingOrderId(null);
    }
  };

  return (
    <div className="mx-auto max-w-5xl space-y-6 px-4 py-10 sm:px-6 lg:px-8">
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-border/60 pb-6">
        <div>
          <p className="text-xs font-semibold tracking-widest text-muted-foreground uppercase">
            Order History
          </p>
          <h1 className="mt-1 text-3xl font-semibold tracking-tight text-foreground">
            My Orders
          </h1>
        </div>

        <Link
          href="/shop"
          className="inline-flex min-h-10 items-center justify-center rounded-xl border border-border/60 bg-card px-4 text-sm font-semibold text-card-foreground transition-colors hover:bg-muted"
        >
          Browse Shop
        </Link>
      </div>

      {cancelOrderMutation.error ? (
        <div
          role="alert"
          className="rounded-2xl border border-destructive/40 bg-destructive/10 px-4 py-3 text-sm font-medium text-destructive"
        >
          {cancelOrderMutation.error.message}
        </div>
      ) : null}

      {isLoading ? (
        <div className="space-y-4">
          {Array.from({ length: 3 }).map((_, cardIndex) => (
            <div
              key={cardIndex}
              className="h-36 animate-pulse rounded-2xl border border-border/60 bg-card"
            />
          ))}
        </div>
      ) : isError ? (
        <div
          role="alert"
          className="flex flex-col items-center justify-center gap-4 rounded-2xl border border-destructive/40 bg-destructive/5 px-6 py-12 text-center"
        >
          <p className="text-sm font-medium text-destructive">
            {error?.message || "Unable to load your orders."}
          </p>
          <Button
            type="button"
            variant="outline"
            onClick={() => void refetch()}
            className="min-h-10 gap-2 rounded-xl"
          >
            <RefreshCw className="size-4" aria-hidden="true" />
            <span>Retry</span>
          </Button>
        </div>
      ) : orders.length === 0 ? (
        <div className="flex flex-col items-center justify-center gap-3 rounded-2xl border border-border/60 bg-card px-6 py-14 text-center">
          <PackageOpen
            className="size-10 text-muted-foreground"
            aria-hidden="true"
          />
          <h2 className="text-lg font-semibold text-card-foreground">
            No orders yet
          </h2>
          <p className="max-w-md text-sm text-muted-foreground">
            When you place an order, it will appear here with live fulfillment
            tracking.
          </p>
          <Link
            href="/shop"
            className="mt-2 inline-flex min-h-10 items-center justify-center rounded-xl bg-accent px-5 text-sm font-semibold text-accent-foreground transition-opacity hover:opacity-90"
          >
            Explore Collection
          </Link>
        </div>
      ) : (
        <div className="space-y-4">
          {orders.map((orderRecord) => {
            const canCancel =
              orderRecord.status === "PENDING_PAYMENT" ||
              orderRecord.status === "CONFIRMED";
            const isCancellingThis = cancellingOrderId === orderRecord.id;

            return (
              <article
                key={orderRecord.id}
                className="rounded-2xl border border-border/60 bg-card p-6 shadow-xs"
              >
                <div className="flex flex-wrap items-start justify-between gap-4 border-b border-border/60 pb-4">
                  <div>
                    <p className="text-base font-bold text-card-foreground">
                      {orderRecord.order_number}
                    </p>
                    <p className="mt-0.5 text-xs text-muted-foreground">
                      Placed on{" "}
                      {new Date(orderRecord.created_at).toLocaleString("en-BD")}{" "}
                      · {orderRecord.delivery_zone.replaceAll("_", " ")}
                    </p>
                  </div>

                  <div className="flex flex-wrap items-center gap-2">
                    <Badge variant={getStatusBadgeVariant(orderRecord.status)}>
                      {orderRecord.status.replaceAll("_", " ")}
                    </Badge>
                    <Badge variant="outline">
                      {orderRecord.payment_method} ·{" "}
                      {orderRecord.payment_status}
                    </Badge>
                  </div>
                </div>

                {orderRecord.items.length > 0 ? (
                  <ul className="mt-4 divide-y divide-border/60">
                    {orderRecord.items.map((orderItem) => (
                      <li
                        key={orderItem.id}
                        className="flex items-center justify-between gap-4 py-2.5 text-sm"
                      >
                        <div>
                          <p className="font-medium text-foreground">
                            {orderItem.product_title}
                          </p>
                          <p className="text-xs text-muted-foreground">
                            {orderItem.size} / {orderItem.color} ×{" "}
                            {orderItem.quantity}
                          </p>
                        </div>
                        <p className="font-semibold text-foreground">
                          {formatPriceBdt(orderItem.line_total)}
                        </p>
                      </li>
                    ))}
                  </ul>
                ) : null}

                <div className="mt-4 flex flex-wrap items-center justify-between gap-3 border-t border-border/60 pt-4">
                  <p className="text-sm text-muted-foreground">
                    Total:{" "}
                    <span className="text-base font-bold text-foreground">
                      {formatPriceBdt(orderRecord.total_amount)}
                    </span>
                  </p>

                  {canCancel ? (
                    <Button
                      type="button"
                      variant="destructive"
                      size="sm"
                      disabled={isCancellingThis}
                      onClick={() => void handleCancelOrder(orderRecord.id)}
                      className="min-h-9 rounded-xl"
                    >
                      {isCancellingThis ? (
                        <>
                          <Loader2
                            className="size-3.5 animate-spin"
                            aria-hidden="true"
                          />
                          <span>Cancelling...</span>
                        </>
                      ) : (
                        <span>Cancel Order</span>
                      )}
                    </Button>
                  ) : null}
                </div>
              </article>
            );
          })}
        </div>
      )}
    </div>
  );
}
