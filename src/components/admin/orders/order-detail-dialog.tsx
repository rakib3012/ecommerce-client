"use client";

import * as React from "react";
import { Loader2 } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Label } from "@/components/ui/label";
import {
  useCancelOrder,
  useUpdateOrderStatus,
} from "@/lib/hooks/api/orders/mutate-order";
import type { Order, OrderStatus } from "@/lib/types/order";

const ORDER_STATUS_OPTIONS: OrderStatus[] = [
  "PENDING_PAYMENT",
  "CONFIRMED",
  "PROCESSING",
  "SHIPPED",
  "DELIVERED",
  "PAYMENT_FAILED",
  "CANCELLED",
];

interface OrderDetailDialogProps {
  selectedOrder: Order;
  isOpen: boolean;
  onClose: () => void;
}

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

export function OrderDetailDialog({
  selectedOrder,
  isOpen,
  onClose,
}: OrderDetailDialogProps) {
  const [nextStatus, setNextStatus] = React.useState<OrderStatus>(
    selectedOrder.status
  );
  const updateStatusMutation = useUpdateOrderStatus();
  const cancelOrderMutation = useCancelOrder();

  const isPending =
    updateStatusMutation.isPending || cancelOrderMutation.isPending;
  const activeError = updateStatusMutation.error || cancelOrderMutation.error;
  const canCancel =
    selectedOrder.status !== "CANCELLED" &&
    selectedOrder.status !== "DELIVERED";

  const handleStatusSave = async () => {
    try {
      await updateStatusMutation.mutateAsync({
        orderId: selectedOrder.id,
        payload: { status: nextStatus },
      });
      onClose();
    } catch {
      // Displayed inline via activeError
    }
  };

  const handleCancelOrder = async () => {
    try {
      await cancelOrderMutation.mutateAsync(selectedOrder.id);
      onClose();
    } catch {
      // Displayed inline via activeError
    }
  };

  return (
    <Dialog open={isOpen} onOpenChange={(nextOpen) => !nextOpen && onClose()}>
      <DialogContent className="max-w-2xl">
        <DialogHeader>
          <DialogTitle>Order {selectedOrder.order_number}</DialogTitle>
          <DialogDescription>
            Placed on{" "}
            {new Date(selectedOrder.created_at).toLocaleString("en-BD")} ·{" "}
            {selectedOrder.delivery_zone.replaceAll("_", " ")}
          </DialogDescription>
        </DialogHeader>

        {activeError ? (
          <div
            role="alert"
            className="mt-4 rounded-xl border border-destructive/40 bg-destructive/10 px-4 py-3 text-sm font-medium text-destructive"
          >
            {activeError.message}
          </div>
        ) : null}

        <div className="mt-4 space-y-5">
          {/* Payment & Status summary */}
          <div className="grid grid-cols-2 gap-3 rounded-xl border border-border/60 bg-background p-4 text-sm sm:grid-cols-4">
            <div>
              <p className="text-xs text-muted-foreground">Payment</p>
              <p className="mt-1 font-semibold text-foreground">
                {selectedOrder.payment_method}
              </p>
            </div>
            <div>
              <p className="text-xs text-muted-foreground">Payment Status</p>
              <Badge variant="outline" className="mt-1">
                {selectedOrder.payment_status}
              </Badge>
            </div>
            <div>
              <p className="text-xs text-muted-foreground">Order Status</p>
              <Badge variant="secondary" className="mt-1">
                {selectedOrder.status}
              </Badge>
            </div>
            <div>
              <p className="text-xs text-muted-foreground">Total</p>
              <p className="mt-1 font-bold text-foreground">
                {formatPriceBdt(selectedOrder.total_amount)}
              </p>
            </div>
          </div>

          {/* Order Items */}
          <div className="space-y-2">
            <h3 className="text-sm font-semibold text-foreground">
              Items ({selectedOrder.items.length})
            </h3>
            <div className="divide-y divide-border/60 rounded-xl border border-border/60 bg-background">
              {selectedOrder.items.length === 0 ? (
                <p className="p-4 text-sm text-muted-foreground">
                  No line items recorded.
                </p>
              ) : (
                selectedOrder.items.map((orderItem) => (
                  <div
                    key={orderItem.id}
                    className="flex items-center justify-between gap-4 px-4 py-3 text-sm"
                  >
                    <div className="min-w-0">
                      <p className="font-medium text-foreground">
                        {orderItem.product_title}
                      </p>
                      <p className="text-xs text-muted-foreground">
                        SKU: {orderItem.sku} · {orderItem.size} /{" "}
                        {orderItem.color} × {orderItem.quantity}
                      </p>
                    </div>
                    <p className="shrink-0 font-semibold text-foreground">
                      {formatPriceBdt(orderItem.line_total)}
                    </p>
                  </div>
                ))
              )}
            </div>
          </div>

          {/* Shipping Snapshot & Notes */}
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div className="rounded-xl border border-border/60 bg-background p-4 text-xs">
              <p className="font-semibold text-foreground uppercase">
                Shipping Snapshot
              </p>
              <dl className="mt-2 space-y-1 text-muted-foreground">
                {Object.entries(selectedOrder.shipping_address_snapshot).map(
                  ([snapshotKey, snapshotValue]) => (
                    <div key={snapshotKey} className="flex justify-between gap-2">
                      <dt className="capitalize">
                        {snapshotKey.replaceAll("_", " ")}:
                      </dt>
                      <dd className="text-right font-medium text-foreground">
                        {String(snapshotValue ?? "—")}
                      </dd>
                    </div>
                  )
                )}
              </dl>
            </div>

            <div className="rounded-xl border border-border/60 bg-background p-4 text-xs">
              <p className="font-semibold text-foreground uppercase">
                Totals Breakdown
              </p>
              <dl className="mt-2 space-y-1 text-muted-foreground">
                <div className="flex justify-between">
                  <dt>Subtotal</dt>
                  <dd className="font-medium text-foreground">
                    {formatPriceBdt(selectedOrder.subtotal)}
                  </dd>
                </div>
                <div className="flex justify-between">
                  <dt>Discount</dt>
                  <dd className="font-medium text-foreground">
                    -{formatPriceBdt(selectedOrder.discount_amount)}
                  </dd>
                </div>
                <div className="flex justify-between">
                  <dt>Delivery Fee</dt>
                  <dd className="font-medium text-foreground">
                    {formatPriceBdt(selectedOrder.delivery_fee)}
                  </dd>
                </div>
                <div className="flex justify-between border-t border-border/60 pt-1 text-sm font-bold text-foreground">
                  <dt>Total</dt>
                  <dd>{formatPriceBdt(selectedOrder.total_amount)}</dd>
                </div>
              </dl>
              {selectedOrder.notes ? (
                <p className="mt-3 text-muted-foreground">
                  Note: {selectedOrder.notes}
                </p>
              ) : null}
            </div>
          </div>

          {/* Update Status */}
          <div className="space-y-2 rounded-xl border border-border/60 bg-background p-4">
            <Label htmlFor="order-status-select">Update Order Status</Label>
            <div className="flex flex-col gap-2 sm:flex-row">
              <select
                id="order-status-select"
                value={nextStatus}
                disabled={isPending}
                onChange={(changeEvent) =>
                  setNextStatus(changeEvent.target.value as OrderStatus)
                }
                className="h-10 flex-1 rounded-xl border border-input bg-card px-3 text-sm text-foreground outline-none focus-visible:border-ring focus-visible:ring-[3px] focus-visible:ring-ring/50"
              >
                {ORDER_STATUS_OPTIONS.map((statusOption) => (
                  <option key={statusOption} value={statusOption}>
                    {statusOption.replaceAll("_", " ")}
                  </option>
                ))}
              </select>
              <Button
                type="button"
                disabled={isPending || nextStatus === selectedOrder.status}
                onClick={() => void handleStatusSave()}
                className="min-h-10 rounded-xl bg-accent px-5 font-semibold text-accent-foreground hover:opacity-90"
              >
                {updateStatusMutation.isPending ? (
                  <>
                    <Loader2
                      className="size-4 animate-spin"
                      aria-hidden="true"
                    />
                    <span>Updating...</span>
                  </>
                ) : (
                  <span>Update Status</span>
                )}
              </Button>
            </div>
          </div>
        </div>

        <DialogFooter className="justify-between">
          <div>
            {canCancel ? (
              <Button
                type="button"
                variant="destructive"
                disabled={isPending}
                onClick={() => void handleCancelOrder()}
                className="min-h-10 rounded-xl"
              >
                {cancelOrderMutation.isPending ? (
                  <>
                    <Loader2
                      className="size-4 animate-spin"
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
          <Button
            type="button"
            variant="outline"
            disabled={isPending}
            onClick={onClose}
            className="min-h-10 rounded-xl"
          >
            Close
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
