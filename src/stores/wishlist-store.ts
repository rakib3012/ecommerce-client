"use client";

import { create } from "zustand";
import { persist } from "zustand/middleware";

export interface WishlistProductSnapshot {
  productId: number;
  slug: string;
  title: string;
  unitPrice: string;
  basePrice: string;
  fabric: string | null;
  imageUrl: string | null;
}

interface WishlistStoreState {
  guestItems: WishlistProductSnapshot[];
  isWishlistDrawerOpen: boolean;
  openWishlistDrawer: () => void;
  closeWishlistDrawer: () => void;
  toggleGuestItem: (snapshot: WishlistProductSnapshot) => void;
  removeGuestItem: (productId: number) => void;
}

export const useWishlistStore = create<WishlistStoreState>()(
  persist(
    (set) => ({
      guestItems: [],
      isWishlistDrawerOpen: false,
      openWishlistDrawer: () => set({ isWishlistDrawerOpen: true }),
      closeWishlistDrawer: () => set({ isWishlistDrawerOpen: false }),
      toggleGuestItem: (snapshot) =>
        set((state) => {
          const isAlreadySaved = state.guestItems.some(
            (savedItem) => savedItem.productId === snapshot.productId
          );
          if (isAlreadySaved) {
            return {
              guestItems: state.guestItems.filter(
                (savedItem) => savedItem.productId !== snapshot.productId
              ),
            };
          }
          return { guestItems: [...state.guestItems, snapshot] };
        }),
      removeGuestItem: (productId) =>
        set((state) => ({
          guestItems: state.guestItems.filter(
            (savedItem) => savedItem.productId !== productId
          ),
        })),
    }),
    {
      name: "atelier-dhaka-wishlist",
      partialize: (state) => ({ guestItems: state.guestItems }),
    }
  )
);
