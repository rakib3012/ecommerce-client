"use client";

import * as React from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  ArrowLeft,
  ArrowRight,
  Heart,
  Minus,
  Plus,
  RefreshCw,
  ShoppingBag,
  Star,
} from "lucide-react";
import { SafeProductImage } from "@/components/shared/safe-product-image";
import { Button } from "@/components/ui/button";
import { useAddServerCartItem } from "@/lib/hooks/api/cart/use-cart";
import {
  usePublicProductAttributes,
  usePublicProductImages,
} from "@/lib/hooks/api/products/get-product-details";
import { useProductBySlug } from "@/lib/hooks/api/products/get-products";
import { usePublicProductVariants } from "@/lib/hooks/api/products/product-variants";
import { useWishlistController } from "@/lib/hooks/api/wishlist/use-wishlist";
import { cn } from "@/lib/utils";
import { useCartStore } from "@/stores/cart-store";

const emptySubscribe = () => () => {};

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

export function ProductDetailView({ slug }: { slug: string }) {
  const router = useRouter();
  const {
    data: product,
    isLoading,
    isError,
    error,
    refetch,
  } = useProductBySlug(slug);

  const productImagesQuery = usePublicProductImages(product?.id ?? null);
  const productAttributesQuery = usePublicProductAttributes(
    product?.id ?? null
  );
  const productVariantsQuery = usePublicProductVariants(product?.id ?? null);

  const addItemToCart = useCartStore((state) => state.addItem);
  const closeCartDrawer = useCartStore((state) => state.closeCartDrawer);
  const addServerCartItemMutation = useAddServerCartItem();
  const { isProductSaved, isMutating, handleToggleWishlist } =
    useWishlistController();

  const isClientHydrated = React.useSyncExternalStore(
    emptySubscribe,
    () => true,
    () => false
  );

  const [selectedImageId, setSelectedImageId] = React.useState<number | null>(
    null
  );
  const [selectedSize, setSelectedSize] = React.useState<string | null>(null);
  const [selectedColor, setSelectedColor] = React.useState<string | null>(null);
  const [quantity, setQuantity] = React.useState(1);
  const [cartFeedbackError, setCartFeedbackError] = React.useState<
    string | null
  >(null);
  const [selectedAttributes, setSelectedAttributes] = React.useState<
    Record<string, string>
  >({});

  const images = productImagesQuery.data ?? [];
  const attributes = productAttributesQuery.data ?? [];
  const variants = productVariantsQuery.data ?? [];
  const activeVariants = variants.filter(
    (variantRecord) => variantRecord.is_active
  );

  const sortedImages = [...images].sort((leftImage, rightImage) => {
    if (leftImage.is_primary !== rightImage.is_primary) {
      return leftImage.is_primary ? -1 : 1;
    }
    return leftImage.display_order - rightImage.display_order;
  });

  const activeImage =
    sortedImages.find((imageRecord) => imageRecord.id === selectedImageId) ??
    sortedImages[0] ??
    null;

  const defaultVariant =
    activeVariants.find((variantRecord) => variantRecord.stock > 0) ??
    activeVariants[0] ??
    null;

  const availableSizes: string[] = [];
  for (const variantRecord of activeVariants) {
    if (!availableSizes.includes(variantRecord.size)) {
      availableSizes.push(variantRecord.size);
    }
  }

  const activeSize =
    selectedSize && availableSizes.includes(selectedSize)
      ? selectedSize
      : (defaultVariant?.size ?? null);

  const colorVariantsForSize = activeSize
    ? activeVariants.filter((variantRecord) => variantRecord.size === activeSize)
    : activeVariants;

  const uniqueColors: Array<{ color: string; colorHex: string | null }> = [];
  for (const variantRecord of colorVariantsForSize) {
    if (!uniqueColors.some((entry) => entry.color === variantRecord.color)) {
      uniqueColors.push({
        color: variantRecord.color,
        colorHex: variantRecord.color_hex,
      });
    }
  }

  const activeColor =
    selectedColor &&
    uniqueColors.some((entry) => entry.color === selectedColor)
      ? selectedColor
      : (colorVariantsForSize.find((entry) => entry.stock > 0)?.color ??
        uniqueColors[0]?.color ??
        null);

  const selectedVariant =
    activeVariants.find(
      (variantRecord) =>
        variantRecord.size === activeSize && variantRecord.color === activeColor
    ) ?? defaultVariant;

  const availableStock = selectedVariant?.stock ?? 0;
  const clampedQuantity =
    availableStock > 0 ? Math.min(quantity, availableStock) : 1;

  const productEffectivePrice =
    product?.sale_price &&
    Number(product.sale_price) < Number(product.base_price)
      ? product.sale_price
      : (product?.base_price ?? "0");

  const displayUnitPrice =
    selectedVariant?.price_override &&
    !Number.isNaN(Number(selectedVariant.price_override))
      ? selectedVariant.price_override
      : productEffectivePrice;

  const canOrderProduct = Boolean(
    product?.is_active &&
      selectedVariant &&
      selectedVariant.is_active &&
      availableStock > 0
  );

  const isSaved =
    isClientHydrated && product ? isProductSaved(product.id) : false;

  const handleAddToCart = async (shouldNavigateToCheckout = false) => {
    if (!product || !selectedVariant || availableStock <= 0) {
      setCartFeedbackError(
        "Please select an in-stock variant before adding to your bag."
      );
      return;
    }

    setCartFeedbackError(null);

    const resolvedAttributes: Record<string, string> = {};
    for (const attributeRecord of attributes) {
      const optionList = attributeRecord.attribute_value
        .split(",")
        .map((optionPart) => optionPart.trim())
        .filter((optionPart) => optionPart.length > 0);
      resolvedAttributes[attributeRecord.attribute_name] =
        selectedAttributes[attributeRecord.attribute_name] ??
        optionList[0] ??
        attributeRecord.attribute_value;
    }

    resolvedAttributes.Size = selectedVariant.size;
    resolvedAttributes.Color = selectedVariant.color;
    resolvedAttributes.SKU = selectedVariant.sku;

    try {
      await addServerCartItemMutation.mutateAsync({
        variant_id: selectedVariant.id,
        quantity: clampedQuantity,
      });

      addItemToCart({
        productId: product.id,
        variantId: selectedVariant.id,
        slug: product.slug,
        title: product.title,
        unitPrice: displayUnitPrice,
        basePrice: product.base_price,
        fabric: product.fabric,
        imageUrl: sortedImages[0]?.image_url ?? null,
        selectedAttributes: resolvedAttributes,
        quantity: clampedQuantity,
      });

      if (shouldNavigateToCheckout) {
        closeCartDrawer();
        router.push("/checkout");
      }
    } catch (caughtError) {
      setCartFeedbackError(
        caughtError instanceof Error
          ? caughtError.message
          : "Unable to add this variant to your shopping bag."
      );
    }
  };

  const handleWishlistClick = () => {
    if (!product) {
      return;
    }

    void handleToggleWishlist({
      productId: product.id,
      slug: product.slug,
      title: product.title,
      unitPrice: displayUnitPrice,
      basePrice: product.base_price,
      fabric: product.fabric,
      imageUrl: sortedImages[0]?.image_url ?? null,
    });
  };

  return (
    <div className="mx-auto max-w-5xl px-4 py-10 sm:px-6 lg:px-8">
      <Link
        href="/shop"
        className="inline-flex min-h-10 items-center gap-2 text-sm font-medium text-muted-foreground transition-colors hover:text-foreground"
      >
        <ArrowLeft className="size-4" aria-hidden="true" />
        <span>Back to shop</span>
      </Link>

      {isLoading ? (
        <div className="mt-6 grid grid-cols-1 gap-8 md:grid-cols-2">
          <div className="aspect-square animate-pulse rounded-2xl bg-muted" />
          <div className="space-y-4">
            <div className="h-8 w-2/3 animate-pulse rounded bg-muted" />
            <div className="h-6 w-1/3 animate-pulse rounded bg-muted" />
            <div className="h-24 w-full animate-pulse rounded bg-muted" />
          </div>
        </div>
      ) : isError || !product ? (
        <div
          role="alert"
          className="mt-6 flex flex-col items-center justify-center gap-4 rounded-2xl border border-destructive/40 bg-destructive/5 px-6 py-12 text-center"
        >
          <p className="text-sm font-medium text-destructive">
            {error?.message || "Product not found."}
          </p>
          <Button
            type="button"
            variant="outline"
            onClick={() => void refetch()}
            className="min-h-11 gap-2 rounded-xl"
          >
            <RefreshCw className="size-4" aria-hidden="true" />
            <span>Retry</span>
          </Button>
        </div>
      ) : (
        <div className="mt-6 grid grid-cols-1 gap-8 rounded-2xl border border-border/60 bg-card p-6 shadow-xs md:grid-cols-2 md:p-8">
          {/* Image Gallery */}
          <div className="space-y-3">
            <div className="relative flex aspect-square items-center justify-center overflow-hidden rounded-2xl bg-gradient-to-br from-secondary via-muted to-[var(--kpi-peach)]">
              <SafeProductImage
                src={activeImage?.image_url}
                alt={activeImage?.alt_text || product.title}
                fallbackText={product.fabric || "Apparel"}
                fallbackClassName="p-6 text-sm tracking-widest"
              />
            </div>

            {sortedImages.length > 1 ? (
              <div className="grid grid-cols-4 gap-2.5">
                {sortedImages.map((imageRecord) => {
                  const isCurrent = activeImage?.id === imageRecord.id;
                  return (
                    <button
                      key={imageRecord.id}
                      type="button"
                      onClick={() => setSelectedImageId(imageRecord.id)}
                      className={cn(
                        "flex aspect-square items-center justify-center overflow-hidden rounded-xl border bg-muted transition-all",
                        isCurrent
                          ? "border-foreground ring-2 ring-ring"
                          : "border-border/60 opacity-75 hover:opacity-100"
                      )}
                    >
                      <SafeProductImage
                        src={imageRecord.image_url}
                        alt={imageRecord.alt_text || product.title}
                        fallbackText="Img"
                      />
                    </button>
                  );
                })}
              </div>
            ) : null}
          </div>

          {/* Info & Actions */}
          <div className="flex flex-col justify-between space-y-6">
            <div className="space-y-4">
              {product.fabric ? (
                <span className="inline-flex rounded-full bg-secondary px-3 py-1 text-xs font-semibold text-secondary-foreground">
                  {product.fabric}
                </span>
              ) : null}

              <h1 className="text-3xl font-semibold tracking-tight capitalize text-card-foreground">
                {product.title}
              </h1>

              <div className="flex items-baseline gap-3">
                <span className="text-2xl font-bold text-foreground">
                  {formatPriceBdt(displayUnitPrice)}
                </span>
                {product.sale_price &&
                Number(product.sale_price) < Number(product.base_price) ? (
                  <span className="text-sm text-muted-foreground line-through">
                    {formatPriceBdt(product.base_price)}
                  </span>
                ) : null}
              </div>

              {product.rating_count > 0 ? (
                <div className="inline-flex items-center gap-1.5 text-sm font-medium text-muted-foreground">
                  <Star
                    className="size-4 fill-current text-amber-500"
                    aria-hidden="true"
                  />
                  <span>
                    {product.rating_avg} ({product.rating_count} reviews)
                  </span>
                </div>
              ) : null}

              <p className="text-sm leading-relaxed text-muted-foreground">
                {product.description || "No description provided."}
              </p>

              {/* Variant Size & Color Selectors */}
              <div className="space-y-3 border-t border-border/60 pt-4">
                {productVariantsQuery.isLoading ? (
                  <p className="text-xs text-muted-foreground">
                    Checking live variants &amp; stock...
                  </p>
                ) : activeVariants.length === 0 ? (
                  <div className="rounded-xl border border-dashed border-border/80 bg-muted/35 px-3.5 py-2.5 text-xs text-muted-foreground">
                    No active variants have been added for this product yet. Add
                    at least one SKU variant in Admin to enable orders.
                  </div>
                ) : (
                  <>
                    {availableSizes.length > 0 ? (
                      <div className="space-y-1.5">
                        <p className="text-xs font-semibold tracking-wider text-muted-foreground uppercase">
                          Size
                        </p>
                        <div className="flex flex-wrap gap-2">
                          {availableSizes.map((sizeOption) => {
                            const isSizeSelected = activeSize === sizeOption;
                            const hasStockInSize = activeVariants.some(
                              (entry) =>
                                entry.size === sizeOption && entry.stock > 0
                            );
                            return (
                              <button
                                key={sizeOption}
                                type="button"
                                onClick={() => setSelectedSize(sizeOption)}
                                className={cn(
                                  "min-h-9 rounded-xl border px-3.5 text-xs font-semibold transition-colors",
                                  isSizeSelected
                                    ? "border-foreground bg-foreground text-background"
                                    : "border-border/60 bg-background text-foreground hover:bg-muted",
                                  !hasStockInSize ? "opacity-55" : undefined
                                )}
                              >
                                {sizeOption}
                              </button>
                            );
                          })}
                        </div>
                      </div>
                    ) : null}

                    {uniqueColors.length > 0 ? (
                      <div className="space-y-1.5">
                        <p className="text-xs font-semibold tracking-wider text-muted-foreground uppercase">
                          Color
                        </p>
                        <div className="flex flex-wrap gap-2">
                          {uniqueColors.map(({ color, colorHex }) => {
                            const isColorSelected = activeColor === color;
                            return (
                              <button
                                key={color}
                                type="button"
                                onClick={() => setSelectedColor(color)}
                                className={cn(
                                  "inline-flex min-h-9 items-center gap-2 rounded-xl border px-3.5 text-xs font-semibold transition-colors",
                                  isColorSelected
                                    ? "border-foreground bg-foreground text-background"
                                    : "border-border/60 bg-background text-foreground hover:bg-muted"
                                )}
                              >
                                {colorHex ? (
                                  <span
                                    className="size-3 rounded-full border border-border/70"
                                    style={{ backgroundColor: colorHex }}
                                  />
                                ) : null}
                                <span>{color}</span>
                              </button>
                            );
                          })}
                        </div>
                      </div>
                    ) : null}

                    {selectedVariant ? (
                      <div className="flex flex-wrap items-center justify-between gap-2 rounded-xl bg-muted/40 px-3 py-2 text-xs">
                        <span className="font-mono text-muted-foreground">
                          SKU: {selectedVariant.sku}
                        </span>
                        <span
                          className={cn(
                            "font-semibold",
                            availableStock > 0
                              ? "text-emerald-600 dark:text-emerald-400"
                              : "text-destructive"
                          )}
                        >
                          {availableStock > 0
                            ? `${availableStock} in stock`
                            : "Out of stock"}
                        </span>
                      </div>
                    ) : null}
                  </>
                )}
              </div>

              {/* Attributes selector */}
              {attributes.length > 0 ? (
                <div className="space-y-3 border-t border-border/60 pt-4">
                  {attributes.map((attributeRecord) => {
                    const optionList = attributeRecord.attribute_value
                      .split(",")
                      .map((optionPart) => optionPart.trim())
                      .filter((optionPart) => optionPart.length > 0);
                    const currentSelectedValue =
                      selectedAttributes[attributeRecord.attribute_name] ??
                      optionList[0] ??
                      attributeRecord.attribute_value;

                    return (
                      <div key={attributeRecord.id} className="space-y-1.5">
                        <p className="text-xs font-semibold tracking-wider text-muted-foreground uppercase">
                          {attributeRecord.attribute_name}
                        </p>
                        <div className="flex flex-wrap gap-2">
                          {optionList.map((optionValue) => {
                            const isSelected =
                              currentSelectedValue === optionValue;
                            return (
                              <button
                                key={optionValue}
                                type="button"
                                onClick={() =>
                                  setSelectedAttributes((previous) => ({
                                    ...previous,
                                    [attributeRecord.attribute_name]:
                                      optionValue,
                                  }))
                                }
                                className={cn(
                                  "min-h-9 rounded-xl border px-3.5 text-xs font-semibold transition-colors",
                                  isSelected
                                    ? "border-foreground bg-foreground text-background"
                                    : "border-border/60 bg-background text-foreground hover:bg-muted"
                                )}
                              >
                                {optionValue}
                              </button>
                            );
                          })}
                        </div>
                      </div>
                    );
                  })}
                </div>
              ) : null}
            </div>

            <div className="space-y-4">
              {/* Quantity + Add to Cart + Wishlist */}
              <div className="flex flex-wrap items-center gap-3">
                <div className="inline-flex h-12 items-center rounded-xl border border-border/60 bg-background p-1">
                  <button
                    type="button"
                    disabled={!canOrderProduct || clampedQuantity <= 1}
                    onClick={() =>
                      setQuantity((previousQty) => Math.max(1, previousQty - 1))
                    }
                    aria-label="Decrease quantity"
                    className="inline-flex size-9 items-center justify-center rounded-lg text-foreground transition-colors hover:bg-muted disabled:opacity-45"
                  >
                    <Minus className="size-4" aria-hidden="true" />
                  </button>
                  <span className="min-w-10 text-center text-sm font-semibold text-foreground">
                    {clampedQuantity}
                  </span>
                  <button
                    type="button"
                    disabled={
                      !canOrderProduct || clampedQuantity >= availableStock
                    }
                    onClick={() =>
                      setQuantity((previousQty) =>
                        availableStock > 0
                          ? Math.min(availableStock, previousQty + 1)
                          : previousQty + 1
                      )
                    }
                    aria-label="Increase quantity"
                    className="inline-flex size-9 items-center justify-center rounded-lg text-foreground transition-colors hover:bg-muted disabled:opacity-45"
                  >
                    <Plus className="size-4" aria-hidden="true" />
                  </button>
                </div>

                <Button
                  type="button"
                  variant="secondary"
                  onClick={() => void handleAddToCart(false)}
                  disabled={
                    !canOrderProduct || addServerCartItemMutation.isPending
                  }
                  className="min-h-12 flex-1 gap-2 rounded-xl px-5 text-sm font-semibold"
                >
                  <ShoppingBag className="size-4" aria-hidden="true" />
                  <span>
                    {addServerCartItemMutation.isPending
                      ? "Adding..."
                      : canOrderProduct
                        ? "Add to Cart"
                        : !product.is_active
                          ? "Unavailable"
                          : activeVariants.length === 0
                            ? "No Variants"
                            : "Out of Stock"}
                  </span>
                </Button>

                <Button
                  type="button"
                  onClick={() => void handleAddToCart(true)}
                  disabled={
                    !canOrderProduct || addServerCartItemMutation.isPending
                  }
                  className="min-h-12 flex-1 gap-2 rounded-xl bg-accent px-5 text-sm font-semibold text-accent-foreground hover:opacity-90"
                >
                  <span>Order Now</span>
                  <ArrowRight className="size-4" aria-hidden="true" />
                </Button>

                <Button
                  type="button"
                  variant="outline"
                  size="icon-lg"
                  disabled={isMutating}
                  onClick={handleWishlistClick}
                  aria-label={
                    isSaved ? "Remove from wishlist" : "Add to wishlist"
                  }
                  aria-pressed={isSaved}
                  className="size-12 rounded-xl bg-background"
                >
                  <Heart
                    className={cn(
                      "size-5 transition-colors",
                      isSaved
                        ? "fill-destructive text-destructive"
                        : "text-foreground"
                    )}
                    aria-hidden="true"
                  />
                </Button>
              </div>

              {cartFeedbackError ? (
                <p role="alert" className="text-xs font-medium text-destructive">
                  {cartFeedbackError}
                </p>
              ) : null}

              <div className="rounded-xl border border-border/60 bg-background p-4 text-xs text-muted-foreground">
                Estimated delivery: Inside Dhaka +2 business days · Outside
                Dhaka +4 business days.
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
