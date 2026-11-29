"use client";

import { create } from "zustand";
import { persist } from "zustand/middleware";

export interface CartBagItem {
  lineKey: string;
  productId: number;
  variantId?: number | null;
  slug: string;
  title: string;
  unitPrice: string;
  basePrice: string;
  fabric: string | null;
  imageUrl: string | null;
  selectedAttributes: Record<string, string>;
  quantity: number;
}

export interface AddToCartPayload {
  productId: number;
  variantId?: number | null;
  slug: string;
  title: string;
  unitPrice: string;
  basePrice: string;
  fabric: string | null;
  imageUrl: string | null;
  selectedAttributes?: Record<string, string>;
  quantity?: number;
}

interface CartStoreState {
  items: CartBagItem[];
  isCartDrawerOpen: boolean;
  openCartDrawer: () => void;
  closeCartDrawer: () => void;
  addItem: (payload: AddToCartPayload) => void;
  updateQuantity: (lineKey: string, nextQuantity: number) => void;
  removeItem: (lineKey: string) => void;
  clearCart: () => void;
}

function buildLineKey(
  productId: number,
  selectedAttributes: Record<string, string>
): string {
  const sortedEntries = Object.entries(selectedAttributes).sort(
    ([keyLeft], [keyRight]) => keyLeft.localeCompare(keyRight)
  );
  if (sortedEntries.length === 0) {
    return `${productId}`;
  }
  const suffix = sortedEntries
    .map(([attrKey, attrValue]) => `${attrKey}:${attrValue}`)
    .join("|");
  return `${productId}::${suffix}`;
}

export const useCartStore = create<CartStoreState>()(
  persist(
    (set) => ({
      items: [],
      isCartDrawerOpen: false,
      openCartDrawer: () => set({ isCartDrawerOpen: true }),
      closeCartDrawer: () => set({ isCartDrawerOpen: false }),
      addItem: (payload) =>
        set((state) => {
          const attributes = payload.selectedAttributes ?? {};
          const lineKey = buildLineKey(payload.productId, attributes);
          const addedQuantity = Math.max(1, payload.quantity ?? 1);
          const existingIndex = state.items.findIndex(
            (cartEntry) => cartEntry.lineKey === lineKey
          );

          if (existingIndex !== -1) {
            const updatedItems = state.items.map((cartEntry, entryIndex) =>
              entryIndex === existingIndex
                ? {
                    ...cartEntry,
                    quantity: cartEntry.quantity + addedQuantity,
                    imageUrl: payload.imageUrl ?? cartEntry.imageUrl,
                  }
                : cartEntry
            );
            return { items: updatedItems, isCartDrawerOpen: true };
          }

          return {
            items: [
              ...state.items,
              {
                lineKey,
                productId: payload.productId,
                variantId: payload.variantId ?? null,
                slug: payload.slug,
                title: payload.title,
                unitPrice: payload.unitPrice,
                basePrice: payload.basePrice,
                fabric: payload.fabric,
                imageUrl: payload.imageUrl,
                selectedAttributes: attributes,
                quantity: addedQuantity,
              },
            ],
            isCartDrawerOpen: true,
          };
        }),
      updateQuantity: (lineKey, nextQuantity) =>
        set((state) => {
          if (nextQuantity <= 0) {
            return {
              items: state.items.filter(
                (cartEntry) => cartEntry.lineKey !== lineKey
              ),
            };
          }
          return {
            items: state.items.map((cartEntry) =>
              cartEntry.lineKey === lineKey
                ? { ...cartEntry, quantity: nextQuantity }
                : cartEntry
            ),
          };
        }),
      removeItem: (lineKey) =>
        set((state) => ({
          items: state.items.filter(
            (cartEntry) => cartEntry.lineKey !== lineKey
          ),
        })),
      clearCart: () => set({ items: [] }),
    }),
    {
      name: "atelier-dhaka-cart",
      partialize: (state) => ({ items: state.items }),
    }
  )
);
