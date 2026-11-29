"use client";

import * as React from "react";
import { Eye } from "lucide-react";
import { OrderDetailDialog } from "@/components/admin/orders/order-detail-dialog";
import { StandardDataTable } from "@/components/shared/standard-data-table";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { useAdminOrders } from "@/lib/hooks/api/orders/get-orders";
import type { Order, OrderStatus } from "@/lib/types/order";

const STATUS_FILTER_OPTIONS: Array<{ value: OrderStatus | "ALL"; label: string }> =
  [
    { value: "ALL", label: "All Statuses" },
    { value: "PENDING_PAYMENT", label: "Pending Payment" },
    { value: "CONFIRMED", label: "Confirmed" },
    { value: "PROCESSING", label: "Processing" },
    { value: "SHIPPED", label: "Shipped" },
    { value: "DELIVERED", label: "Delivered" },
    { value: "PAYMENT_FAILED", label: "Payment Failed" },
    { value: "CANCELLED", label: "Cancelled" },
  ];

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

function getOrderStatusVariant(
  orderStatus: OrderStatus
): "default" | "secondary" | "outline" | "destructive" | "success" | "warning" {
  switch (orderStatus) {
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

export function AdminOrdersView() {
  const [selectedStatus, setSelectedStatus] = React.useState<
    OrderStatus | "ALL"
  >("ALL");
  const [pageIndex, setPageIndex] = React.useState(0);
  const [rowsPerPage, setRowsPerPage] = React.useState(10);
  const [selectedOrder, setSelectedOrder] = React.useState<Order | null>(null);

  const {
    data: orders = [],
    isLoading,
    isError,
    error,
    refetch,
  } = useAdminOrders({
    status: selectedStatus === "ALL" ? null : selectedStatus,
    skip: pageIndex * rowsPerPage,
    limit: rowsPerPage,
  });

  return (
    <div className="mx-auto max-w-7xl space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold tracking-tight text-foreground">
            Orders
          </h1>
          <p className="mt-1 text-sm text-muted-foreground">
            Monitor customer orders, inspect line items, and update fulfillment
            statuses.
          </p>
        </div>
      </div>

      {/* Status Filter */}
      <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-border/60 bg-card p-4 shadow-xs">
        <div className="flex items-center gap-3">
          <label
            htmlFor="admin-order-status-filter"
            className="text-sm font-medium text-muted-foreground"
          >
            Filter by Status:
          </label>
          <select
            id="admin-order-status-filter"
            value={selectedStatus}
            onChange={(changeEvent) => {
              setPageIndex(0);
              setSelectedStatus(
                changeEvent.target.value as OrderStatus | "ALL"
              );
            }}
            className="h-10 rounded-xl border border-input bg-background px-3 text-sm font-medium text-foreground outline-none focus-visible:border-ring focus-visible:ring-[3px] focus-visible:ring-ring/50"
          >
            {STATUS_FILTER_OPTIONS.map((option) => (
              <option key={option.value} value={option.value}>
                {option.label}
              </option>
            ))}
          </select>
        </div>
      </div>

      <StandardDataTable
        recordLabel="orders"
        currentCount={orders.length}
        pageIndex={pageIndex}
        rowsPerPage={rowsPerPage}
        isLoading={isLoading}
        isError={isError}
        errorMessage={error?.message}
        hasNextPage={orders.length >= rowsPerPage}
        emptyTitle="No orders found"
        emptyDescription="Orders placed by customers will appear here."
        onRowsPerPageChange={(nextSize) => {
          setPageIndex(0);
          setRowsPerPage(nextSize);
        }}
        onPageChange={setPageIndex}
        onRetry={() => void refetch()}
      >
        <Table>
          <TableHeader className="bg-muted/50">
            <TableRow>
              <TableHead>Order #</TableHead>
              <TableHead>Delivery Zone</TableHead>
              <TableHead>Payment</TableHead>
              <TableHead>Status</TableHead>
              <TableHead>Items</TableHead>
              <TableHead>Total</TableHead>
              <TableHead className="text-right">Action</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {orders.map((orderRecord) => (
              <TableRow key={orderRecord.id}>
                <TableCell>
                  <div>
                    <p className="font-semibold text-foreground">
                      {orderRecord.order_number}
                    </p>
                    <p className="text-xs text-muted-foreground">
                      {new Date(orderRecord.created_at).toLocaleDateString(
                        "en-BD"
                      )}
                    </p>
                  </div>
                </TableCell>
                <TableCell className="text-sm text-muted-foreground">
                  {orderRecord.delivery_zone.replaceAll("_", " ")}
                </TableCell>
                <TableCell>
                  <div className="space-y-0.5">
                    <p className="text-xs font-semibold text-foreground">
                      {orderRecord.payment_method}
                    </p>
                    <p className="text-xs text-muted-foreground">
                      {orderRecord.payment_status}
                    </p>
                  </div>
                </TableCell>
                <TableCell>
                  <Badge variant={getOrderStatusVariant(orderRecord.status)}>
                    {orderRecord.status.replaceAll("_", " ")}
                  </Badge>
                </TableCell>
                <TableCell className="text-sm text-muted-foreground">
                  {orderRecord.items.length}
                </TableCell>
                <TableCell className="font-semibold text-foreground">
                  {formatPriceBdt(orderRecord.total_amount)}
                </TableCell>
                <TableCell className="text-right">
                  <Button
                    type="button"
                    variant="outline"
                    size="sm"
                    onClick={() => setSelectedOrder(orderRecord)}
                    className="min-h-8 gap-1.5 rounded-xl"
                  >
                    <Eye className="size-3.5" aria-hidden="true" />
                    <span>Manage</span>
                  </Button>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </StandardDataTable>

      {selectedOrder ? (
        <OrderDetailDialog
          key={`${selectedOrder.id}-${selectedOrder.status}`}
          selectedOrder={selectedOrder}
          isOpen={true}
          onClose={() => setSelectedOrder(null)}
        />
      ) : null}
    </div>
  );
}
