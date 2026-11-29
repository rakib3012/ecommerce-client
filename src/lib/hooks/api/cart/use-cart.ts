import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { apiProxyRequest } from "@/lib/api-client";
import { queryKeys } from "@/lib/query-keys";
import type {
  CartItemCreatePayload,
  CartItemResponse,
  CartItemUpdatePayload,
  CartResponse,
} from "@/lib/types/cart";

const GUEST_SESSION_STORAGE_KEY = "atelier-dhaka-guest-session-id";

export function getExistingGuestSessionId(): string | null {
  if (typeof window === "undefined") {
    return null;
  }
  const existingValue = window.localStorage.getItem(GUEST_SESSION_STORAGE_KEY);
  return existingValue && existingValue.trim().length > 0
    ? existingValue.trim()
    : null;
}

export function getOrCreateGuestSessionId(): string | null {
  if (typeof window === "undefined") {
    return null;
  }

  const existingValue = getExistingGuestSessionId();
  if (existingValue) {
    return existingValue;
  }

  const generatedId =
    typeof crypto !== "undefined" && typeof crypto.randomUUID === "function"
      ? crypto.randomUUID()
      : `guest-${Date.now()}-${Math.random().toString(36).slice(2, 10)}`;

  window.localStorage.setItem(GUEST_SESSION_STORAGE_KEY, generatedId);
  return generatedId;
}

function buildCartSessionHeaders(
  createIfMissing = true
): Record<string, string> {
  const guestSessionId = createIfMissing
    ? getOrCreateGuestSessionId()
    : getExistingGuestSessionId();
  return guestSessionId ? { "X-Session-Id": guestSessionId } : {};
}

export const fetchMyCart = async (
  signal?: AbortSignal
): Promise<CartResponse> => {
  return apiProxyRequest<CartResponse>(
    "/v1/carts",
    {
      method: "GET",
      headers: buildCartSessionHeaders(true),
      signal,
    },
    "Failed to load cart."
  );
};

export const fetchServerCartItems = async (
  signal?: AbortSignal
): Promise<CartItemResponse[]> => {
  return apiProxyRequest<CartItemResponse[]>(
    "/v1/cart-items",
    {
      method: "GET",
      headers: buildCartSessionHeaders(true),
      signal,
    },
    "Failed to load cart items."
  );
};

export const addServerCartItem = async (
  payload: CartItemCreatePayload
): Promise<CartItemResponse> => {
  return apiProxyRequest<CartItemResponse>(
    "/v1/cart-items",
    {
      method: "POST",
      headers: buildCartSessionHeaders(true),
      body: JSON.stringify(payload),
    },
    "Failed to add item to cart."
  );
};

export const updateServerCartItem = async ({
  cartItemId,
  payload,
}: {
  cartItemId: number;
  payload: CartItemUpdatePayload;
}): Promise<CartItemResponse> => {
  return apiProxyRequest<CartItemResponse>(
    `/v1/cart-items/${cartItemId}`,
    {
      method: "PATCH",
      headers: buildCartSessionHeaders(true),
      body: JSON.stringify(payload),
    },
    "Failed to update cart item quantity."
  );
};

export const deleteServerCartItem = async (
  cartItemId: number
): Promise<void> => {
  return apiProxyRequest<void>(
    `/v1/cart-items/${cartItemId}`,
    {
      method: "DELETE",
      headers: buildCartSessionHeaders(true),
    },
    "Failed to remove cart item."
  );
};

export const clearServerCart = async (): Promise<void> => {
  return apiProxyRequest<void>(
    "/v1/carts",
    {
      method: "DELETE",
      headers: buildCartSessionHeaders(true),
    },
    "Failed to clear cart."
  );
};

export const mergeGuestCartSession = async (): Promise<CartResponse | null> => {
  const existingSessionId = getExistingGuestSessionId();
  if (!existingSessionId) {
    return null;
  }

  return apiProxyRequest<CartResponse>(
    "/v1/carts/merge",
    {
      method: "POST",
      headers: { "X-Session-Id": existingSessionId },
    },
    "Failed to merge guest cart."
  );
};

export function useMyCart(enabled = true) {
  return useQuery<CartResponse, Error>({
    queryKey: queryKeys.cart.detail(),
    queryFn: ({ signal }) => fetchMyCart(signal),
    enabled,
  });
}

export function useServerCartItems(enabled = true) {
  return useQuery<CartItemResponse[], Error>({
    queryKey: queryKeys.cart.items(),
    queryFn: ({ signal }) => fetchServerCartItems(signal),
    enabled,
  });
}

export function useAddServerCartItem() {
  const queryClient = useQueryClient();
  return useMutation<CartItemResponse, Error, CartItemCreatePayload>({
    mutationKey: ["add-server-cart-item"],
    mutationFn: addServerCartItem,
    onSuccess: async () => {
      await queryClient.invalidateQueries({ queryKey: queryKeys.cart.all });
    },
  });
}

export function useUpdateServerCartItem() {
  const queryClient = useQueryClient();
  return useMutation<
    CartItemResponse,
    Error,
    { cartItemId: number; payload: CartItemUpdatePayload }
  >({
    mutationKey: ["update-server-cart-item"],
    mutationFn: updateServerCartItem,
    onSuccess: async () => {
      await queryClient.invalidateQueries({ queryKey: queryKeys.cart.all });
    },
  });
}

export function useDeleteServerCartItem() {
  const queryClient = useQueryClient();
  return useMutation<void, Error, number>({
    mutationKey: ["delete-server-cart-item"],
    mutationFn: deleteServerCartItem,
    onSuccess: async () => {
      await queryClient.invalidateQueries({ queryKey: queryKeys.cart.all });
    },
  });
}

export function useClearServerCart() {
  const queryClient = useQueryClient();
  return useMutation<void, Error, void>({
    mutationKey: ["clear-server-cart"],
    mutationFn: clearServerCart,
    onSuccess: async () => {
      await queryClient.invalidateQueries({ queryKey: queryKeys.cart.all });
    },
  });
}

export function useMergeGuestCart() {
  const queryClient = useQueryClient();
  return useMutation<CartResponse | null, Error, void>({
    mutationKey: ["merge-guest-cart"],
    mutationFn: mergeGuestCartSession,
    onSuccess: async () => {
      await queryClient.invalidateQueries({ queryKey: queryKeys.cart.all });
    },
  });
}
