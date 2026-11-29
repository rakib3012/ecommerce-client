import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { apiProxyRequest } from "@/lib/api-client";
import { queryKeys } from "@/lib/query-keys";
import { useAuthStore } from "@/stores/auth-store";
import {
  useWishlistStore,
  type WishlistProductSnapshot,
} from "@/stores/wishlist-store";

export interface WishlistRecord {
  id: number;
  user_id: number;
  product_id: number;
  created_at: string;
}

const fetchMyWishlist = async (
  signal?: AbortSignal
): Promise<WishlistRecord[]> => {
  return apiProxyRequest<WishlistRecord[]>(
    "/v1/wishlists/",
    { method: "GET", signal },
    "Failed to load wishlist."
  );
};

const addWishlistItem = async (productId: number): Promise<WishlistRecord> => {
  return apiProxyRequest<WishlistRecord>(
    "/v1/wishlists/",
    {
      method: "POST",
      body: JSON.stringify({ product_id: productId }),
    },
    "Failed to save product to wishlist."
  );
};

const removeWishlistItem = async (productId: number): Promise<void> => {
  return apiProxyRequest<void>(
    `/v1/wishlists/${productId}`,
    { method: "DELETE" },
    "Failed to remove product from wishlist."
  );
};

export function useMyWishlist() {
  const currentUser = useAuthStore((state) => state.currentUser);
  return useQuery<WishlistRecord[], Error>({
    queryKey: queryKeys.wishlist.list(),
    queryFn: ({ signal }) => fetchMyWishlist(signal),
    enabled: Boolean(currentUser),
  });
}

export function useAddToWishlist() {
  const queryClient = useQueryClient();
  return useMutation<WishlistRecord, Error, number>({
    mutationKey: ["add-to-wishlist"],
    mutationFn: addWishlistItem,
    onSuccess: async () => {
      await queryClient.invalidateQueries({ queryKey: queryKeys.wishlist.all });
    },
  });
}

export function useRemoveFromWishlist() {
  const queryClient = useQueryClient();
  return useMutation<void, Error, number>({
    mutationKey: ["remove-from-wishlist"],
    mutationFn: removeWishlistItem,
    onSuccess: async () => {
      await queryClient.invalidateQueries({ queryKey: queryKeys.wishlist.all });
    },
  });
}

export function useWishlistController() {
  const currentUser = useAuthStore((state) => state.currentUser);
  const guestItems = useWishlistStore((state) => state.guestItems);
  const toggleGuestItem = useWishlistStore((state) => state.toggleGuestItem);
  const removeGuestItem = useWishlistStore((state) => state.removeGuestItem);

  const serverWishlistQuery = useMyWishlist();
  const addServerWishlistMutation = useAddToWishlist();
  const removeServerWishlistMutation = useRemoveFromWishlist();

  const isAuthenticated = Boolean(currentUser);
  const serverRecords = serverWishlistQuery.data ?? [];

  const savedProductIds = new Set(
    isAuthenticated
      ? serverRecords.map((wishlistRecord) => wishlistRecord.product_id)
      : guestItems.map((guestEntry) => guestEntry.productId)
  );

  const isProductSaved = (productId: number): boolean => {
    return savedProductIds.has(productId);
  };

  const handleToggleWishlist = async (snapshot: WishlistProductSnapshot) => {
    if (!isAuthenticated) {
      toggleGuestItem(snapshot);
      return;
    }

    if (savedProductIds.has(snapshot.productId)) {
      await removeServerWishlistMutation.mutateAsync(snapshot.productId);
      return;
    }

    await addServerWishlistMutation.mutateAsync(snapshot.productId);
  };

  const handleRemoveWishlist = async (productId: number) => {
    if (!isAuthenticated) {
      removeGuestItem(productId);
      return;
    }

    await removeServerWishlistMutation.mutateAsync(productId);
  };

  return {
    isAuthenticated,
    isLoading: isAuthenticated && serverWishlistQuery.isLoading,
    isMutating:
      addServerWishlistMutation.isPending ||
      removeServerWishlistMutation.isPending,
    savedProductIds,
    guestItems,
    serverRecords,
    totalCount: savedProductIds.size,
    isProductSaved,
    handleToggleWishlist,
    handleRemoveWishlist,
  };
}
