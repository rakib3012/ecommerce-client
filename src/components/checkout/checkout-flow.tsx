"use client";

import * as React from "react";
import Link from "next/link";
import { ShoppingBag, Trash2 } from "lucide-react";
import { CheckoutAddressStep } from "@/components/checkout/checkout-address-step";
import { CheckoutBillingStep } from "@/components/checkout/checkout-billing-step";
import { CheckoutConfirmationView } from "@/components/checkout/checkout-confirmation-view";
import { SafeProductImage } from "@/components/shared/safe-product-image";
import {
  useDeleteServerCartItem,
  useMyCart,
} from "@/lib/hooks/api/cart/use-cart";
import { useResolvedCartCatalog } from "@/lib/hooks/api/cart/use-resolved-cart-items";
import { usePlaceOrder } from "@/lib/hooks/api/orders/mutate-order";
import type { CheckoutAddressFormValues } from "@/lib/schemas/checkout";
import type { Order, PaymentMethod } from "@/lib/types/order";
import { cn } from "@/lib/utils";
import { useAuthStore } from "@/stores/auth-store";
import { useCartStore } from "@/stores/cart-store";

type CheckoutStage = "address" | "billing" | "confirmed";
const emptySubscribe = () => () => {};

function formatPriceBdt(amountInput: number | string): string {
  const numericAmount = Number(amountInput);
  if (Number.isNaN(numericAmount)) {
    return `৳${amountInput}`;
  }
  return `৳${numericAmount.toLocaleString("en-BD", {
    minimumFractionDigits: 0,
    maximumFractionDigits: 2,
  })}`;
}

export function CheckoutFlow() {
  const currentUser = useAuthStore((state) => state.currentUser);
  const cartItems = useCartStore((state) => state.items);
  const removeItem = useCartStore((state) => state.removeItem);
  const clearCart = useCartStore((state) => state.clearCart);
  const placeOrderMutation = usePlaceOrder();
  const deleteServerItemMutation = useDeleteServerCartItem();

  const isClientHydrated = React.useSyncExternalStore(
    emptySubscribe,
    () => true,
    () => false
  );

  const serverCartQuery = useMyCart(isClientHydrated);
  const { resolveServerItem } = useResolvedCartCatalog(isClientHydrated);
  const serverCartItems = serverCartQuery.data?.items ?? [];

  const [checkoutStage, setCheckoutStage] =
    React.useState<CheckoutStage>("address");
  const [addressDraft, setAddressDraft] =
    React.useState<CheckoutAddressFormValues | null>(null);
  const [paymentMethod, setPaymentMethod] =
    React.useState<PaymentMethod>("COD");
  const [confirmedOrder, setConfirmedOrder] = React.useState<Order | null>(
    null
  );
  const [checkoutGuardError, setCheckoutGuardError] = React.useState<
    string | null
  >(null);

  if (!isClientHydrated) {
    return (
      <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="h-72 animate-pulse rounded-2xl border border-border/60 bg-card" />
      </div>
    );
  }

  if (checkoutStage === "confirmed" && confirmedOrder) {
    return (
      <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 lg:px-8">
        <CheckoutConfirmationView confirmedOrder={confirmedOrder} />
      </div>
    );
  }

  if (cartItems.length === 0 && serverCartItems.length === 0) {
    return (
      <div className="mx-auto max-w-2xl px-4 py-16 text-center sm:px-6">
        <div className="rounded-2xl border border-border/60 bg-card p-10 shadow-xs">
          <div className="mx-auto flex size-14 items-center justify-center rounded-2xl bg-secondary text-secondary-foreground">
            <ShoppingBag className="size-6" aria-hidden="true" />
          </div>
          <h1 className="mt-4 text-2xl font-semibold tracking-tight text-card-foreground">
            Your shopping bag is empty
          </h1>
          <p className="mt-2 text-sm text-muted-foreground">
            Add products to your bag before proceeding to checkout.
          </p>
          <Link
            href="/shop"
            className="mt-6 inline-flex min-h-11 items-center justify-center rounded-xl bg-accent px-6 text-sm font-semibold text-accent-foreground transition-opacity hover:opacity-90"
          >
            Browse Shop
          </Link>
        </div>
      </div>
    );
  }

  const defaultAddressValues: CheckoutAddressFormValues = addressDraft ?? {
    phone: currentUser?.mobile ?? "",
    full_name: currentUser
      ? `${currentUser.first_name} ${currentUser.last_name}`.trim()
      : "",
    district: "",
    area: "",
    address_line: "",
    delivery_zone: "INSIDE_DHAKA",
    coupon_code: "",
    notes: "",
  };

  const localOnlyItems = cartItems.filter(
    (localEntry) =>
      !localEntry.variantId ||
      !serverCartItems.some(
        (serverEntry) => serverEntry.variant_id === localEntry.variantId
      )
  );

  const resolvedServerLines = serverCartItems.map((serverEntry) => ({
    serverEntry,
    resolved: resolveServerItem(serverEntry, cartItems),
  }));

  const combinedLineCount = resolvedServerLines.length + localOnlyItems.length;

  const bagSubtotal =
    resolvedServerLines.reduce((runningTotal, { serverEntry, resolved }) => {
      const unitPrice = Number(resolved.unitPrice);
      if (Number.isNaN(unitPrice)) {
        return runningTotal;
      }
      return runningTotal + unitPrice * serverEntry.quantity;
    }, 0) +
    localOnlyItems.reduce((runningTotal, cartEntry) => {
      const unitPrice = Number(cartEntry.unitPrice);
      if (Number.isNaN(unitPrice)) {
        return runningTotal;
      }
      return runningTotal + unitPrice * cartEntry.quantity;
    }, 0);

  const handleContinueToBilling = (
    validatedAddress: CheckoutAddressFormValues
  ) => {
    setCheckoutGuardError(null);
    setAddressDraft(validatedAddress);
    setCheckoutStage("billing");
  };

  const handleConfirmOrder = async () => {
    if (!addressDraft) {
      return;
    }

    setCheckoutGuardError(null);

    const serverVariantItems = serverCartItems.map((serverEntry) => ({
      variant_id: serverEntry.variant_id,
      quantity: serverEntry.quantity,
    }));

    const localOnlyVariantItems = localOnlyItems
      .filter(
        (cartEntry) =>
          typeof cartEntry.variantId === "number" && cartEntry.variantId > 0
      )
      .map((cartEntry) => ({
        variant_id: cartEntry.variantId as number,
        quantity: cartEntry.quantity,
      }));

    if (serverVariantItems.length === 0 && localOnlyVariantItems.length === 0) {
      setCheckoutGuardError(
        "Your bag only contains legacy items missing a product variant. Remove them from the summary and re-add an in-stock variant from the shop."
      );
      return;
    }

    const explicitItems =
      serverVariantItems.length > 0 && localOnlyVariantItems.length === 0
        ? null
        : [...serverVariantItems, ...localOnlyVariantItems];

    try {
      const createdOrder = await placeOrderMutation.mutateAsync({
        shipping_address_snapshot: {
          full_name: addressDraft.full_name.trim(),
          phone: addressDraft.phone.trim(),
          district: addressDraft.district.trim(),
          area: addressDraft.area.trim(),
          address_line: addressDraft.address_line.trim(),
        },
        delivery_zone: addressDraft.delivery_zone,
        payment_method: paymentMethod,
        coupon_code: addressDraft.coupon_code?.trim()
          ? addressDraft.coupon_code.trim().toUpperCase()
          : null,
        notes: addressDraft.notes?.trim() ? addressDraft.notes.trim() : null,
        items: explicitItems,
      });

      setConfirmedOrder(createdOrder);
      setCheckoutStage("confirmed");
      clearCart();
    } catch {
      // Displayed inline via placeOrderMutation.error
    }
  };

  return (
    <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6 lg:px-8">
      {/* Stepper Header */}
      <div className="mb-8 flex flex-wrap items-center justify-between gap-4 border-b border-border/60 pb-6">
        <div>
          <p className="text-xs font-semibold tracking-widest text-muted-foreground uppercase">
            Order Checkout
          </p>
          <h1 className="mt-1 text-3xl font-semibold tracking-tight text-foreground">
            Complete Your Order
          </h1>
        </div>

        <ol className="flex items-center gap-2 text-xs font-semibold">
          <li
            className={cn(
              "rounded-full px-3.5 py-1.5",
              checkoutStage === "address"
                ? "bg-foreground text-background"
                : "bg-secondary text-secondary-foreground"
            )}
          >
            1. Delivery Address
          </li>
          <span className="text-muted-foreground">/</span>
          <li
            className={cn(
              "rounded-full px-3.5 py-1.5",
              checkoutStage === "billing"
                ? "bg-foreground text-background"
                : "bg-muted text-muted-foreground"
            )}
          >
            2. Billing Details
          </li>
        </ol>
      </div>

      <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
        <div className="lg:col-span-7">
          {checkoutStage === "address" ? (
            <CheckoutAddressStep
              key={currentUser?.id ?? "guest-address"}
              initialValues={defaultAddressValues}
              onContinueToBilling={handleContinueToBilling}
            />
          ) : addressDraft ? (
            <CheckoutBillingStep
              addressValues={addressDraft}
              cartItems={cartItems}
              resolvedSubtotal={bagSubtotal}
              resolvedLineCount={combinedLineCount}
              paymentMethod={paymentMethod}
              isAuthenticated={Boolean(currentUser)}
              isSubmitting={placeOrderMutation.isPending}
              errorMessage={
                checkoutGuardError ?? placeOrderMutation.error?.message ?? null
              }
              onSelectPaymentMethod={setPaymentMethod}
              onEditAddress={() => setCheckoutStage("address")}
              onConfirmOrder={() => void handleConfirmOrder()}
            />
          ) : null}
        </div>

        {/* Order Bag Summary Sidebar */}
        <aside className="lg:col-span-5">
          <div className="sticky top-20 rounded-2xl border border-border/60 bg-card p-6 shadow-xs">
            <h2 className="text-base font-semibold text-card-foreground">
              Order Summary ({combinedLineCount})
            </h2>

            <ul className="mt-4 divide-y divide-border/60">
              {resolvedServerLines.map(({ serverEntry, resolved }) => {
                const variantMeta = [
                  resolved.size ? `Size: ${resolved.size}` : null,
                  resolved.color ? `Color: ${resolved.color}` : null,
                  resolved.sku ? `SKU: ${resolved.sku}` : null,
                ]
                  .filter((part): part is string => part !== null)
                  .join(" · ");

                const matchingLocal = cartItems.find(
                  (localEntry) =>
                    localEntry.variantId === serverEntry.variant_id
                );

                return (
                  <li
                    key={`server-summary-${serverEntry.id}`}
                    className="flex gap-3 py-3.5"
                  >
                    <div className="flex size-16 shrink-0 items-center justify-center overflow-hidden rounded-xl bg-secondary">
                      <SafeProductImage
                        src={resolved.imageUrl}
                        alt={resolved.title}
                        fallbackText={resolved.fabric ?? "Item"}
                      />
                    </div>

                    <div className="min-w-0 flex-1">
                      <div className="flex items-start justify-between gap-2">
                        <p className="line-clamp-1 text-sm font-semibold capitalize text-foreground">
                          {resolved.title}
                        </p>
                        <button
                          type="button"
                          disabled={deleteServerItemMutation.isPending}
                          onClick={() => {
                            if (matchingLocal) {
                              removeItem(matchingLocal.lineKey);
                            }
                            void deleteServerItemMutation.mutateAsync(
                              serverEntry.id
                            );
                          }}
                          aria-label={`Remove ${resolved.title}`}
                          className="text-muted-foreground hover:text-destructive"
                        >
                          <Trash2 className="size-3.5" aria-hidden="true" />
                        </button>
                      </div>
                      {variantMeta ? (
                        <p className="text-xs text-muted-foreground">
                          {variantMeta}
                        </p>
                      ) : null}
                      <div className="mt-1 flex items-center justify-between text-xs text-muted-foreground">
                        <span>Qty: {serverEntry.quantity}</span>
                        <span className="font-semibold text-foreground">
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
                  <li key={cartEntry.lineKey} className="flex gap-3 py-3.5">
                    <div className="flex size-16 shrink-0 items-center justify-center overflow-hidden rounded-xl bg-secondary">
                      <SafeProductImage
                        src={cartEntry.imageUrl}
                        alt={cartEntry.title}
                        fallbackText={cartEntry.fabric ?? "Item"}
                      />
                    </div>

                    <div className="min-w-0 flex-1">
                      <div className="flex items-start justify-between gap-2">
                        <p className="line-clamp-1 text-sm font-semibold capitalize text-foreground">
                          {cartEntry.title}
                        </p>
                        <button
                          type="button"
                          onClick={() => removeItem(cartEntry.lineKey)}
                          aria-label={`Remove ${cartEntry.title}`}
                          className="text-muted-foreground hover:text-destructive"
                        >
                          <Trash2 className="size-3.5" aria-hidden="true" />
                        </button>
                      </div>
                      {attributeEntries.length > 0 ? (
                        <p className="text-xs text-muted-foreground">
                          {attributeEntries
                            .map(([key, value]) => `${key}: ${value}`)
                            .join(" · ")}
                        </p>
                      ) : !cartEntry.variantId ? (
                        <p className="text-xs text-amber-600 dark:text-amber-400">
                          Variant missing — remove &amp; re-add from shop
                        </p>
                      ) : null}
                      <div className="mt-1 flex items-center justify-between text-xs text-muted-foreground">
                        <span>Qty: {cartEntry.quantity}</span>
                        <span className="font-semibold text-foreground">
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

            <div className="mt-4 space-y-2 border-t border-border/60 pt-4 text-sm">
              <div className="flex items-center justify-between">
                <span className="text-muted-foreground">Items Subtotal</span>
                <span className="text-base font-bold text-foreground">
                  {formatPriceBdt(bagSubtotal)}
                </span>
              </div>
              <p className="text-xs text-muted-foreground">
                Delivery fee &amp; coupon discount are calculated when you
                confirm your order.
              </p>
            </div>
          </div>
        </aside>
      </div>
    </div>
  );
}
