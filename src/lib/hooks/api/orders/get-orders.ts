import { useQuery } from "@tanstack/react-query";
import { apiProxyRequest } from "@/lib/api-client";
import { queryKeys } from "@/lib/query-keys";
import type { Order, OrderAdminListParams } from "@/lib/types/order";
import { useAuthStore } from "@/stores/auth-store";

const fetchMyOrders = async (signal?: AbortSignal): Promise<Order[]> => {
  return apiProxyRequest<Order[]>(
    "/v1/orders",
    { method: "GET", signal },
    "Failed to load your orders."
  );
};

const fetchAdminOrders = async (
  params: OrderAdminListParams = {},
  signal?: AbortSignal
): Promise<Order[]> => {
  const searchParams = new URLSearchParams();
  searchParams.set("skip", String(params.skip ?? 0));
  searchParams.set("limit", String(params.limit ?? 20));

  if (params.status) {
    searchParams.set("status", params.status);
  }

  return apiProxyRequest<Order[]>(
    `/v1/orders/admin/all?${searchParams.toString()}`,
    { method: "GET", signal },
    "Failed to load orders."
  );
};

const fetchOrderDetail = async (
  orderId: number,
  signal?: AbortSignal
): Promise<Order> => {
  return apiProxyRequest<Order>(
    `/v1/orders/${orderId}`,
    { method: "GET", signal },
    "Failed to load order details."
  );
};

export function useMyOrders() {
  const currentUser = useAuthStore((state) => state.currentUser);
  return useQuery<Order[], Error>({
    queryKey: queryKeys.orders.myList(),
    queryFn: ({ signal }) => fetchMyOrders(signal),
    enabled: Boolean(currentUser),
  });
}

export function useAdminOrders(params: OrderAdminListParams = {}) {
  return useQuery<Order[], Error>({
    queryKey: queryKeys.orders.adminList(params),
    queryFn: ({ signal }) => fetchAdminOrders(params, signal),
  });
}

export function useOrderDetail(orderId: number | null) {
  return useQuery<Order, Error>({
    queryKey: queryKeys.orders.detail(orderId ?? 0),
    queryFn: ({ signal }) => fetchOrderDetail(orderId ?? 0, signal),
    enabled: orderId !== null && orderId > 0,
  });
}
