"use client";

import Link from "next/link";
import { Heart, ShoppingBag, Trash2, X } from "lucide-react";
import { SafeProductImage } from "@/components/shared/safe-product-image";
import { Button } from "@/components/ui/button";
import { useAllPublicProductImages } from "@/lib/hooks/api/products/get-product-details";
import { useProducts } from "@/lib/hooks/api/products/get-products";
import { useWishlistController } from "@/lib/hooks/api/wishlist/use-wishlist";
import { useCartStore } from "@/stores/cart-store";
import {
  useWishlistStore,
  type WishlistProductSnapshot,
} from "@/stores/wishlist-store";

function formatPriceBdt(priceInput: string): string {
  const numericPrice = Number(priceInput);
  if (Number.isNaN(numericPrice)) {
    return `৳${priceInput}`;
  }
  return `৳${numericPrice.toLocaleString("en-BD", {
    minimumFractionDigits: 0,
    maximumFractionDigits: 2,
  })}`;
}

export function WishlistDrawer() {
  const isWishlistDrawerOpen = useWishlistStore(
    (state) => state.isWishlistDrawerOpen
  );
  const closeWishlistDrawer = useWishlistStore(
    (state) => state.closeWishlistDrawer
  );
  const addItemToCart = useCartStore((state) => state.addItem);

  const {
    isAuthenticated,
    isLoading,
    isMutating,
    guestItems,
    serverRecords,
    handleRemoveWishlist,
  } = useWishlistController();

  const { data: catalogProducts = [] } = useProducts({
    limit: 100,
    active_only: false,
  });
  const { data: catalogImages = [] } = useAllPublicProductImages();

  if (!isWishlistDrawerOpen) {
    return null;
  }

  const productById = new Map(
    catalogProducts.map((product) => [product.id, product])
  );
  const primaryImageByProductId = new Map<number, string>();
  for (const productImage of catalogImages) {
    if (
      !primaryImageByProductId.has(productImage.product_id) ||
      productImage.is_primary
    ) {
      primaryImageByProductId.set(
        productImage.product_id,
        productImage.image_url
      );
    }
  }

  const resolvedWishlistItems: WishlistProductSnapshot[] = isAuthenticated
    ? serverRecords.map((wishlistRecord) => {
        const matchedProduct = productById.get(wishlistRecord.product_id);
        return {
          productId: wishlistRecord.product_id,
          slug: matchedProduct?.slug ?? "",
          title:
            matchedProduct?.title ?? `Product #${wishlistRecord.product_id}`,
          unitPrice:
            matchedProduct?.sale_price ?? matchedProduct?.base_price ?? "0",
          basePrice: matchedProduct?.base_price ?? "0",
          fabric: matchedProduct?.fabric ?? null,
          imageUrl:
            primaryImageByProductId.get(wishlistRecord.product_id) ?? null,
        };
      })
    : guestItems;

  const handleMoveToCart = (wishlistEntry: WishlistProductSnapshot) => {
    addItemToCart({
      productId: wishlistEntry.productId,
      slug: wishlistEntry.slug,
      title: wishlistEntry.title,
      unitPrice: wishlistEntry.unitPrice,
      basePrice: wishlistEntry.basePrice,
      fabric: wishlistEntry.fabric,
      imageUrl: wishlistEntry.imageUrl,
      quantity: 1,
    });
    closeWishlistDrawer();
  };

  return (
    <div className="fixed inset-0 z-50 flex justify-end">
      <div
        className="fixed inset-0 bg-black/50 backdrop-blur-xs"
        onClick={closeWishlistDrawer}
        aria-hidden="true"
      />

      <aside
        aria-label="Saved wishlist"
        className="relative z-10 flex h-full w-full max-w-md flex-col border-l border-border/60 bg-card text-card-foreground shadow-2xl"
      >
        <div className="flex items-center justify-between border-b border-border/60 px-5 py-4">
          <div className="flex items-center gap-2.5">
            <Heart className="size-5 text-foreground" aria-hidden="true" />
            <h2 className="text-lg font-semibold tracking-tight">
              Wishlist ({resolvedWishlistItems.length})
            </h2>
          </div>

          <Button
            type="button"
            variant="ghost"
            size="icon"
            onClick={closeWishlistDrawer}
            aria-label="Close wishlist"
            className="min-h-9 min-w-9 rounded-xl"
          >
            <X className="size-4" aria-hidden="true" />
          </Button>
        </div>

        <div className="flex-1 overflow-y-auto p-5">
          {isLoading ? (
            <div className="space-y-3">
              {Array.from({ length: 3 }).map((_, rowNumber) => (
                <div
                  key={rowNumber}
                  className="h-24 animate-pulse rounded-2xl bg-muted"
                />
              ))}
            </div>
          ) : resolvedWishlistItems.length === 0 ? (
            <div className="flex h-full flex-col items-center justify-center gap-3 text-center">
              <div className="flex size-14 items-center justify-center rounded-2xl bg-secondary text-secondary-foreground">
                <Heart className="size-6" aria-hidden="true" />
              </div>
              <p className="text-base font-semibold text-foreground">
                Your wishlist is empty
              </p>
              <p className="max-w-xs text-sm text-muted-foreground">
                Tap the heart icon on any product to save it here for later.
              </p>
              <Link
                href="/shop"
                onClick={closeWishlistDrawer}
                className="mt-2 inline-flex min-h-10 items-center justify-center rounded-xl bg-accent px-5 text-sm font-semibold text-accent-foreground transition-opacity hover:opacity-90"
              >
                Explore Products
              </Link>
            </div>
          ) : (
            <ul className="space-y-4">
              {resolvedWishlistItems.map((wishlistEntry) => (
                <li
                  key={wishlistEntry.productId}
                  className="flex gap-4 rounded-2xl border border-border/60 bg-background p-3.5"
                >
                  <Link
                    href={
                      wishlistEntry.slug
                        ? `/products/${wishlistEntry.slug}`
                        : "/shop"
                    }
                    onClick={closeWishlistDrawer}
                    className="flex size-20 shrink-0 items-center justify-center overflow-hidden rounded-xl bg-secondary"
                  >
                    <SafeProductImage
                      src={wishlistEntry.imageUrl}
                      alt={wishlistEntry.title}
                      fallbackText={wishlistEntry.fabric ?? "Atelier"}
                    />
                  </Link>

                  <div className="flex min-w-0 flex-1 flex-col justify-between">
                    <div className="flex items-start justify-between gap-2">
                      <div className="min-w-0">
                        <Link
                          href={
                            wishlistEntry.slug
                              ? `/products/${wishlistEntry.slug}`
                              : "/shop"
                          }
                          onClick={closeWishlistDrawer}
                          className="line-clamp-1 text-sm font-semibold capitalize text-foreground hover:underline"
                        >
                          {wishlistEntry.title}
                        </Link>
                        <p className="mt-0.5 text-sm font-bold text-foreground">
                          {formatPriceBdt(wishlistEntry.unitPrice)}
                        </p>
                      </div>

                      <button
                        type="button"
                        disabled={isMutating}
                        onClick={() =>
                          void handleRemoveWishlist(wishlistEntry.productId)
                        }
                        aria-label={`Remove ${wishlistEntry.title} from wishlist`}
                        className="inline-flex size-7 shrink-0 items-center justify-center rounded-lg text-muted-foreground transition-colors hover:bg-muted hover:text-destructive"
                      >
                        <Trash2 className="size-3.5" aria-hidden="true" />
                      </button>
                    </div>

                    <div className="mt-3 flex justify-end">
                      <Button
                        type="button"
                        size="sm"
                        onClick={() => handleMoveToCart(wishlistEntry)}
                        className="h-8 gap-1.5 rounded-xl bg-accent px-3 text-xs font-semibold text-accent-foreground hover:opacity-90"
                      >
                        <ShoppingBag className="size-3.5" aria-hidden="true" />
                        <span>Add to Bag</span>
                      </Button>
                    </div>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </div>
      </aside>
    </div>
  );
}
