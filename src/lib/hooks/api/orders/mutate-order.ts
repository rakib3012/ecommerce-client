import { useMutation, useQueryClient } from "@tanstack/react-query";
import { apiProxyRequest } from "@/lib/api-client";
import { queryKeys } from "@/lib/query-keys";
import type {
  Order,
  OrderCreatePayload,
  OrderStatusUpdatePayload,
} from "@/lib/types/order";

export interface UpdateOrderStatusInput {
  orderId: number;
  payload: OrderStatusUpdatePayload;
}

const placeOrder = async (payload: OrderCreatePayload): Promise<Order> => {
  return apiProxyRequest<Order>(
    "/v1/orders/",
    {
      method: "POST",
      body: JSON.stringify(payload),
    },
    "Failed to place order. Please review your details and try again."
  );
};

const updateOrderStatus = async ({
  orderId,
  payload,
}: UpdateOrderStatusInput): Promise<Order> => {
  return apiProxyRequest<Order>(
    `/v1/orders/${orderId}/status`,
    {
      method: "PATCH",
      body: JSON.stringify(payload),
    },
    "Failed to update order status."
  );
};

const cancelOrder = async (orderId: number): Promise<Order> => {
  return apiProxyRequest<Order>(
    `/v1/orders/${orderId}/cancel`,
    {
      method: "POST",
    },
    "Failed to cancel order."
  );
};

export function usePlaceOrder() {
  const queryClient = useQueryClient();

  return useMutation<Order, Error, OrderCreatePayload>({
    mutationKey: ["place-order"],
    mutationFn: placeOrder,
    onSuccess: async () => {
      await queryClient.invalidateQueries({ queryKey: queryKeys.orders.all });
      await queryClient.invalidateQueries({ queryKey: queryKeys.cart.all });
    },
  });
}

export function useUpdateOrderStatus() {
  const queryClient = useQueryClient();

  return useMutation<Order, Error, UpdateOrderStatusInput>({
    mutationKey: ["update-order-status"],
    mutationFn: updateOrderStatus,
    onSuccess: async () => {
      await queryClient.invalidateQueries({ queryKey: queryKeys.orders.all });
    },
  });
}

export function useCancelOrder() {
  const queryClient = useQueryClient();

  return useMutation<Order, Error, number>({
    mutationKey: ["cancel-order"],
    mutationFn: cancelOrder,
    onSuccess: async () => {
      await queryClient.invalidateQueries({ queryKey: queryKeys.orders.all });
    },
  });
}
