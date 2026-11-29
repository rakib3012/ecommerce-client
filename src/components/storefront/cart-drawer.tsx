"use client";

import Link from "next/link";
import { Minus, Plus, ShoppingBag, Trash2, X } from "lucide-react";
import { SafeProductImage } from "@/components/shared/safe-product-image";
import { Button } from "@/components/ui/button";
import {
  useClearServerCart,
  useDeleteServerCartItem,
  useMyCart,
  useUpdateServerCartItem,
} from "@/lib/hooks/api/cart/use-cart";
import { useResolvedCartCatalog } from "@/lib/hooks/api/cart/use-resolved-cart-items";
import { useCartStore } from "@/stores/cart-store";

function formatPriceBdt(priceInput: number | string): string {
  const numericPrice = Number(priceInput);
  if (Number.isNaN(numericPrice)) {
    return `৳${priceInput}`;
  }
  return `৳${numericPrice.toLocaleString("en-BD", {
    minimumFractionDigits: 0,
    maximumFractionDigits: 2,
  })}`;
}

export function CartDrawer() {
  const items = useCartStore((state) => state.items);
  const isCartDrawerOpen = useCartStore((state) => state.isCartDrawerOpen);
  const closeCartDrawer = useCartStore((state) => state.closeCartDrawer);
  const updateQuantity = useCartStore((state) => state.updateQuantity);
  const removeItem = useCartStore((state) => state.removeItem);
  const clearCart = useCartStore((state) => state.clearCart);

  const serverCartQuery = useMyCart(isCartDrawerOpen);
  const { resolveServerItem } = useResolvedCartCatalog(isCartDrawerOpen);
  const updateServerItemMutation = useUpdateServerCartItem();
  const deleteServerItemMutation = useDeleteServerCartItem();
  const clearServerCartMutation = useClearServerCart();

  if (!isCartDrawerOpen) {
    return null;
  }

  const serverItems = serverCartQuery.data?.items ?? [];
  const localOnlyItems = items.filter(
    (localEntry) =>
      !localEntry.variantId ||
      !serverItems.some(
        (serverEntry) => serverEntry.variant_id === localEntry.variantId
      )
  );

  const totalItemCount =
    localOnlyItems.reduce(
      (runningCount, cartEntry) => runningCount + cartEntry.quantity,
      0
    ) +
    serverItems.reduce(
      (runningCount, serverEntry) => runningCount + serverEntry.quantity,
      0
    );

  const serverSubtotalAmount = serverItems.reduce(
    (runningTotal, serverEntry) => {
      const resolved = resolveServerItem(serverEntry, items);
      const unitNumeric = Number(resolved.unitPrice);
      if (Number.isNaN(unitNumeric)) {
        return runningTotal;
      }
      return runningTotal + unitNumeric * serverEntry.quantity;
    },
    0
  );

  const localSubtotalAmount = localOnlyItems.reduce(
    (runningTotal, cartEntry) => {
      const unitNumeric = Number(cartEntry.unitPrice);
      if (Number.isNaN(unitNumeric)) {
        return runningTotal;
      }
      return runningTotal + unitNumeric * cartEntry.quantity;
    },
    0
  );

  const subtotalAmount = serverSubtotalAmount + localSubtotalAmount;

  const hasAnyItems = localOnlyItems.length > 0 || serverItems.length > 0;
  const isMutatingServerCart =
    updateServerItemMutation.isPending ||
    deleteServerItemMutation.isPending ||
    clearServerCartMutation.isPending;

  const handleClearAllCarts = () => {
    clearCart();
    if (serverItems.length > 0) {
      void clearServerCartMutation.mutateAsync().catch(() => null);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex justify-end">
      <div
        className="fixed inset-0 bg-black/50 backdrop-blur-xs"
        onClick={closeCartDrawer}
        aria-hidden="true"
      />

      <aside
        aria-label="Shopping bag"
        className="relative z-10 flex h-full w-full max-w-md flex-col border-l border-border/60 bg-card text-card-foreground shadow-2xl"
      >
        <div className="flex items-center justify-between border-b border-border/60 px-5 py-4">
          <div className="flex items-center gap-2.5">
            <ShoppingBag className="size-5 text-foreground" aria-hidden="true" />
            <h2 className="text-lg font-semibold tracking-tight">
              Shopping Bag ({totalItemCount})
            </h2>
          </div>

          <Button
            type="button"
            variant="ghost"
            size="icon"
            onClick={closeCartDrawer}
            aria-label="Close shopping bag"
            className="min-h-9 min-w-9 rounded-xl"
          >
            <X className="size-4" aria-hidden="true" />
          </Button>
        </div>

        <div className="flex-1 overflow-y-auto p-5">
          {!hasAnyItems ? (
            <div className="flex h-full flex-col items-center justify-center gap-3 text-center">
              <div className="flex size-14 items-center justify-center rounded-2xl bg-secondary text-secondary-foreground">
                <ShoppingBag className="size-6" aria-hidden="true" />
              </div>
              <p className="text-base font-semibold text-foreground">
                Your bag is empty
              </p>
              <p className="max-w-xs text-sm text-muted-foreground">
                Explore seasonal pieces and add your favorite items to your bag.
              </p>
              <Link
                href="/shop"
                onClick={closeCartDrawer}
                className="mt-2 inline-flex min-h-10 items-center justify-center rounded-xl bg-accent px-5 text-sm font-semibold text-accent-foreground transition-opacity hover:opacity-90"
              >
                Browse Shop
              </Link>
            </div>
          ) : (
            <ul className="space-y-4">
              {serverItems.map((serverEntry) => {
                const resolved = resolveServerItem(serverEntry, items);
                const matchedLocal = items.find(
                  (localEntry) => localEntry.variantId === serverEntry.variant_id
                );
                const variantMetaParts = [
                  resolved.size ? `Size: ${resolved.size}` : null,
                  resolved.color ? `Color: ${resolved.color}` : null,
                  resolved.sku ? `SKU: ${resolved.sku}` : null,
                ].filter((part): part is string => part !== null);

                return (
                  <li
                    key={`server-${serverEntry.id}`}
                    className="flex gap-4 rounded-2xl border border-border/60 bg-background p-3.5"
                  >
                    {resolved.slug ? (
                      <Link
                        href={`/products/${resolved.slug}`}
                        onClick={closeCartDrawer}
                        className="flex size-20 shrink-0 items-center justify-center overflow-hidden rounded-xl bg-secondary"
                      >
                        <SafeProductImage
                          src={resolved.imageUrl}
                          alt={resolved.title}
                          fallbackText={
                            resolved.fabric ?? `SKU #${serverEntry.variant_id}`
                          }
                        />
                      </Link>
                    ) : (
                      <div className="flex size-20 shrink-0 items-center justify-center overflow-hidden rounded-xl bg-secondary">
                        <SafeProductImage
                          src={resolved.imageUrl}
                          alt={resolved.title}
                          fallbackText={
                            resolved.fabric ?? `SKU #${serverEntry.variant_id}`
                          }
                        />
                      </div>
                    )}

                    <div className="flex min-w-0 flex-1 flex-col justify-between">
                      <div className="flex items-start justify-between gap-2">
                        <div className="min-w-0">
                          {resolved.slug ? (
                            <Link
                              href={`/products/${resolved.slug}`}
                              onClick={closeCartDrawer}
                              className="line-clamp-1 text-sm font-semibold capitalize text-foreground hover:underline"
                            >
                              {resolved.title}
                            </Link>
                          ) : (
                            <p className="line-clamp-1 text-sm font-semibold capitalize text-foreground">
                              {resolved.title}
                            </p>
                          )}
                          {variantMetaParts.length > 0 ? (
                            <p className="mt-0.5 text-xs text-muted-foreground">
                              {variantMetaParts.join(" · ")}
                            </p>
                          ) : null}
                        </div>

                        <button
                          type="button"
                          disabled={isMutatingServerCart}
                          onClick={() => {
                            if (matchedLocal) {
                              removeItem(matchedLocal.lineKey);
                            }
                            void deleteServerItemMutation.mutateAsync(
                              serverEntry.id
                            );
                          }}
                          aria-label={`Remove ${resolved.title}`}
                          className="inline-flex size-7 shrink-0 items-center justify-center rounded-lg text-muted-foreground transition-colors hover:bg-muted hover:text-destructive"
                        >
                          <Trash2 className="size-3.5" aria-hidden="true" />
                        </button>
                      </div>

                      <div className="mt-3 flex items-center justify-between gap-2">
                        <div className="inline-flex items-center rounded-xl border border-border/60 bg-card p-0.5">
                          <button
                            type="button"
                            disabled={isMutatingServerCart}
                            onClick={() => {
                              if (serverEntry.quantity <= 1) {
                                if (matchedLocal) {
                                  removeItem(matchedLocal.lineKey);
                                }
                                void deleteServerItemMutation.mutateAsync(
                                  serverEntry.id
                                );
                              } else {
                                const nextQty = serverEntry.quantity - 1;
                                if (matchedLocal) {
                                  updateQuantity(matchedLocal.lineKey, nextQty);
                                }
                                void updateServerItemMutation.mutateAsync({
                                  cartItemId: serverEntry.id,
                                  payload: {
                                    quantity: nextQty,
                                  },
                                });
                              }
                            }}
                            aria-label="Decrease quantity"
                            className="inline-flex size-7 items-center justify-center rounded-lg text-foreground transition-colors hover:bg-muted"
                          >
                            <Minus className="size-3" aria-hidden="true" />
                          </button>
                          <span className="min-w-7 text-center text-xs font-semibold text-foreground">
                            {serverEntry.quantity}
                          </span>
                          <button
                            type="button"
                            disabled={
                              isMutatingServerCart ||
                              (typeof resolved.stock === "number" &&
                                serverEntry.quantity >= resolved.stock)
                            }
                            onClick={() => {
                              const nextQty = serverEntry.quantity + 1;
                              if (matchedLocal) {
                                updateQuantity(matchedLocal.lineKey, nextQty);
                              }
                              void updateServerItemMutation.mutateAsync({
                                cartItemId: serverEntry.id,
                                payload: { quantity: nextQty },
                              });
                            }}
                            aria-label="Increase quantity"
                            className="inline-flex size-7 items-center justify-center rounded-lg text-foreground transition-colors hover:bg-muted disabled:opacity-45"
                          >
                            <Plus className="size-3" aria-hidden="true" />
                          </button>
                        </div>

                        <span className="text-sm font-bold text-foreground">
                          {formatPriceBdt(
                            Number(resolved.unitPrice) * serverEntry.quantity
                          )}
                        </span>
                      </div>
                    </div>
                  </li>
                );
              })}

              {localOnlyItems.map((cartEntry) => {
                const attributeEntries = Object.entries(
                  cartEntry.selectedAttributes
                );
                return (
                  <li
                    key={cartEntry.lineKey}
                    className="flex gap-4 rounded-2xl border border-border/60 bg-background p-3.5"
                  >
                    <Link
                      href={`/products/${cartEntry.slug}`}
                      onClick={closeCartDrawer}
                      className="flex size-20 shrink-0 items-center justify-center overflow-hidden rounded-xl bg-secondary"
                    >
                      <SafeProductImage
                        src={cartEntry.imageUrl}
                        alt={cartEntry.title}
                        fallbackText={cartEntry.fabric ?? "Atelier"}
                      />
                    </Link>

                    <div className="flex min-w-0 flex-1 flex-col justify-between">
                      <div className="flex items-start justify-between gap-2">
                        <div className="min-w-0">
                          <Link
                            href={`/products/${cartEntry.slug}`}
                            onClick={closeCartDrawer}
                            className="line-clamp-1 text-sm font-semibold capitalize text-foreground hover:underline"
                          >
                            {cartEntry.title}
                          </Link>
                          {attributeEntries.length > 0 ? (
                            <p className="mt-0.5 text-xs text-muted-foreground">
                              {attributeEntries
                                .map(([key, value]) => `${key}: ${value}`)
                                .join(" · ")}
                            </p>
                          ) : cartEntry.fabric ? (
                            <p className="mt-0.5 text-xs text-muted-foreground">
                              {cartEntry.fabric}
                            </p>
                          ) : null}
                        </div>

                        <button
                          type="button"
                          onClick={() => removeItem(cartEntry.lineKey)}
                          aria-label={`Remove ${cartEntry.title}`}
                          className="inline-flex size-7 shrink-0 items-center justify-center rounded-lg text-muted-foreground transition-colors hover:bg-muted hover:text-destructive"
                        >
                          <Trash2 className="size-3.5" aria-hidden="true" />
                        </button>
                      </div>

                      <div className="mt-3 flex items-center justify-between gap-2">
                        <div className="inline-flex items-center rounded-xl border border-border/60 bg-card p-0.5">
                          <button
                            type="button"
                            onClick={() =>
                              updateQuantity(
                                cartEntry.lineKey,
                                cartEntry.quantity - 1
                              )
                            }
                            aria-label={`Decrease quantity for ${cartEntry.title}`}
                            className="inline-flex size-7 items-center justify-center rounded-lg text-foreground transition-colors hover:bg-muted"
                          >
                            <Minus className="size-3" aria-hidden="true" />
                          </button>
                          <span className="min-w-7 text-center text-xs font-semibold text-foreground">
                            {cartEntry.quantity}
                          </span>
                          <button
                            type="button"
                            onClick={() =>
                              updateQuantity(
                                cartEntry.lineKey,
                                cartEntry.quantity + 1
                              )
                            }
                            aria-label={`Increase quantity for ${cartEntry.title}`}
                            className="inline-flex size-7 items-center justify-center rounded-lg text-foreground transition-colors hover:bg-muted"
                          >
                            <Plus className="size-3" aria-hidden="true" />
                          </button>
                        </div>

                        <span className="text-sm font-bold text-foreground">
                          {formatPriceBdt(
                            Number(cartEntry.unitPrice) * cartEntry.quantity
                          )}
                        </span>
                      </div>
                    </div>
                  </li>
                );
              })}
            </ul>
          )}
        </div>

        {hasAnyItems ? (
          <div className="space-y-3 border-t border-border/60 bg-background/60 p-5">
            <div className="flex items-center justify-between text-sm">
              <span className="text-muted-foreground">Estimated Subtotal</span>
              <span className="text-lg font-bold text-foreground">
                {formatPriceBdt(subtotalAmount)}
              </span>
            </div>
            <p className="text-xs text-muted-foreground">
              Delivery charges and final totals are calculated at checkout.
            </p>
            <div className="flex gap-2.5 pt-1">
              <Button
                type="button"
                variant="outline"
                disabled={isMutatingServerCart}
                onClick={handleClearAllCarts}
                className="min-h-11 rounded-xl"
              >
                Clear
              </Button>
              <Link
                href="/checkout"
                onClick={closeCartDrawer}
                className="inline-flex min-h-11 flex-1 items-center justify-center rounded-xl bg-accent px-5 text-sm font-semibold text-accent-foreground transition-opacity hover:opacity-90"
              >
                Order Now
              </Link>
            </div>
          </div>
        ) : null}
      </aside>
    </div>
  );
}
