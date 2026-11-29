"use client";

import * as React from "react";
import Link from "next/link";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import {
  ArrowRight,
  Columns2,
  Columns3,
  Columns4,
  Heart,
  PackageOpen,
  RefreshCw,
  ShoppingBag,
  Star,
} from "lucide-react";
import { SafeProductImage } from "@/components/shared/safe-product-image";
import { Button } from "@/components/ui/button";
import { useAddServerCartItem } from "@/lib/hooks/api/cart/use-cart";
import { useAllPublicProductImages } from "@/lib/hooks/api/products/get-product-details";
import { useProducts } from "@/lib/hooks/api/products/get-products";
import { useAllPublicProductVariants } from "@/lib/hooks/api/products/product-variants";
import { useWishlistController } from "@/lib/hooks/api/wishlist/use-wishlist";
import type {
  Product,
  ProductSortBy,
  ProductVariant,
} from "@/lib/types/product";
import { cn } from "@/lib/utils";
import { useCartStore } from "@/stores/cart-store";

const PAGE_LIMIT = 12;
type GridColumns = 2 | 3 | 4;
const emptySubscribe = () => () => {};

const CARD_GRADIENTS = [
  "from-[#f2ebda] to-[#e8dfc8]",
  "from-[#dce8e0] to-[#c8ddd2]",
  "from-[#dce6f0] to-[#c5d8ed]",
  "from-[#f0e0da] to-[#e8ccc3]",
  "from-[#e8daf0] to-[#d8c5ed]",
  "from-[#f0f0da] to-[#e8e8c5]",
];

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

interface ProductCardProps {
  product: Product;
  index: number;
  imageUrl: string | null;
  defaultVariant: ProductVariant | null;
  isSavedInWishlist: boolean;
  onQuickAddToCart: (
    product: Product,
    imageUrl: string | null,
    variant: ProductVariant
  ) => void;
  onToggleWishlist: (product: Product, imageUrl: string | null) => void;
}

function ProductCard({
  product,
  index,
  imageUrl,
  defaultVariant,
  isSavedInWishlist,
  onQuickAddToCart,
  onToggleWishlist,
}: ProductCardProps) {
  const baseValue = Number(product.base_price);
  const saleValue = product.sale_price ? Number(product.sale_price) : null;
  const hasDiscount =
    saleValue !== null &&
    !Number.isNaN(saleValue) &&
    !Number.isNaN(baseValue) &&
    saleValue < baseValue;

  const effectiveBaseOrSale =
    hasDiscount && product.sale_price ? product.sale_price : product.base_price;
  const displayPrice =
    defaultVariant?.price_override &&
    !Number.isNaN(Number(defaultVariant.price_override))
      ? defaultVariant.price_override
      : effectiveBaseOrSale;
  const hasInStockVariant = Boolean(
    product.is_active &&
      defaultVariant &&
      defaultVariant.is_active &&
      defaultVariant.stock > 0
  );
  const gradient = CARD_GRADIENTS[index % CARD_GRADIENTS.length];

  return (
    <article className="group flex flex-col overflow-hidden rounded-2xl border border-border/60 bg-card shadow-xs transition-all duration-200 hover:-translate-y-0.5 hover:shadow-md">
      {/* Product visual area */}
      <div
        className={cn(
          "relative flex aspect-[3/4] items-center justify-center overflow-hidden bg-gradient-to-br",
          gradient
        )}
      >
        <Link
          href={`/products/${product.slug}`}
          className="flex size-full items-center justify-center"
        >
          <SafeProductImage
            src={imageUrl}
            alt={product.title}
            fallbackText={product.fabric ?? "Atelier Apparel"}
            className="transition-transform duration-500 group-hover:scale-105"
            fallbackClassName="p-6 text-xs tracking-[0.18em] text-foreground/40 transition-transform duration-500 group-hover:scale-105"
          />
        </Link>

        {/* Sale badge */}
        {hasDiscount ? (
          <span className="absolute top-3 left-3 rounded-full bg-foreground px-2.5 py-0.5 text-[11px] font-semibold text-background">
            Sale
          </span>
        ) : null}

        {/* Wishlist toggle button */}
        <button
          type="button"
          onClick={() => onToggleWishlist(product, imageUrl)}
          aria-label={
            isSavedInWishlist
              ? `Remove ${product.title} from wishlist`
              : `Save ${product.title} to wishlist`
          }
          aria-pressed={isSavedInWishlist}
          className="absolute top-3 right-3 inline-flex size-8 items-center justify-center rounded-full bg-background/85 text-foreground shadow-xs backdrop-blur-xs transition-transform hover:scale-105"
        >
          <Heart
            className={cn(
              "size-4",
              isSavedInWishlist ? "fill-destructive text-destructive" : undefined
            )}
            aria-hidden="true"
          />
        </button>

        {/* Rating badge */}
        {product.rating_count > 0 ? (
          <span className="absolute bottom-3 left-3 inline-flex items-center gap-1 rounded-full bg-background/80 px-2 py-0.5 text-xs font-semibold text-foreground backdrop-blur-xs">
            <Star
              className="size-3 fill-current text-amber-500"
              aria-hidden="true"
            />
            <span>{Number(product.rating_avg).toFixed(1)}</span>
          </span>
        ) : null}
      </div>

      {/* Product info */}
      <div className="flex flex-1 flex-col justify-between p-4">
        <div>
          <Link href={`/products/${product.slug}`}>
            <h2 className="line-clamp-1 text-sm font-semibold capitalize text-card-foreground hover:underline sm:text-[0.9375rem]">
              {product.title}
            </h2>
          </Link>
          {product.description ? (
            <p className="mt-1 line-clamp-2 text-xs leading-relaxed text-muted-foreground">
              {product.description}
            </p>
          ) : null}
        </div>

        <div className="mt-3 space-y-3">
          <div className="flex items-center justify-between">
            <div className="flex items-baseline gap-2">
              <span className="text-base font-bold text-foreground">
                {formatPriceBdt(displayPrice)}
              </span>
              {hasDiscount ? (
                <span className="text-xs text-muted-foreground line-through">
                  {formatPriceBdt(product.base_price)}
                </span>
              ) : null}
            </div>
            <Link
              href={`/products/${product.slug}`}
              className="inline-flex items-center gap-1 text-xs font-semibold text-muted-foreground transition-all hover:text-foreground"
            >
              <span>View</span>
              <ArrowRight className="size-3.5" aria-hidden="true" />
            </Link>
          </div>

          <Button
            type="button"
            variant="secondary"
            disabled={!hasInStockVariant}
            onClick={() => {
              if (defaultVariant) {
                onQuickAddToCart(product, imageUrl, defaultVariant);
              }
            }}
            className="min-h-9 w-full gap-2 rounded-xl text-xs font-semibold"
          >
            <ShoppingBag className="size-3.5" aria-hidden="true" />
            <span>
              {!product.is_active
                ? "Unavailable"
                : hasInStockVariant
                  ? "Add to Cart"
                  : "Out of Stock"}
            </span>
          </Button>
        </div>
      </div>
    </article>
  );
}

function ProductCardSkeleton() {
  return (
    <div className="overflow-hidden rounded-2xl border border-border/60 bg-card">
      <div className="aspect-[3/4] animate-pulse bg-muted" />
      <div className="space-y-2.5 p-4">
        <div className="h-4 w-3/4 animate-pulse rounded bg-muted" />
        <div className="h-3 w-full animate-pulse rounded bg-muted" />
        <div className="h-3 w-1/2 animate-pulse rounded bg-muted" />
        <div className="mt-2 h-5 w-1/3 animate-pulse rounded bg-muted" />
      </div>
    </div>
  );
}

export function ShopCatalog() {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();

  const appliedSearch = searchParams.get("search") ?? "";
  const categoryQuery = searchParams.get("category_id");
  const selectedCategoryId =
    categoryQuery && !Number.isNaN(Number(categoryQuery))
      ? Number(categoryQuery)
      : null;
  const minPrice = searchParams.get("min_price") ?? "";
  const maxPrice = searchParams.get("max_price") ?? "";
  const isActiveOnly = searchParams.get("active_only") !== "false";
  const sortBy = (searchParams.get("sort_by") as ProductSortBy) || "newest";
  const pageIndex = Math.max(0, Number(searchParams.get("page") ?? "0") || 0);

  const [gridColumns, setGridColumns] = React.useState<GridColumns>(3);
  const addItemToCart = useCartStore((state) => state.addItem);
  const addServerCartItemMutation = useAddServerCartItem();
  const { isProductSaved, handleToggleWishlist } = useWishlistController();
  const isClientHydrated = React.useSyncExternalStore(
    emptySubscribe,
    () => true,
    () => false
  );

  const {
    data: products = [],
    isLoading,
    isError,
    error,
    refetch,
  } = useProducts({
    skip: pageIndex * PAGE_LIMIT,
    limit: PAGE_LIMIT,
    category_id: selectedCategoryId,
    search: appliedSearch,
    min_price: minPrice,
    max_price: maxPrice,
    active_only: isActiveOnly,
    sort_by: sortBy,
  });

  const { data: allImages = [] } = useAllPublicProductImages();
  const { data: allVariants = [] } = useAllPublicProductVariants();

  const primaryImageByProductId = new Map<number, string>();
  for (const imageRecord of allImages) {
    if (
      !primaryImageByProductId.has(imageRecord.product_id) ||
      imageRecord.is_primary
    ) {
      primaryImageByProductId.set(
        imageRecord.product_id,
        imageRecord.image_url
      );
    }
  }

  const defaultVariantByProductId = new Map<number, ProductVariant>();
  for (const variantRecord of allVariants) {
    if (!variantRecord.is_active) {
      continue;
    }
    const existing = defaultVariantByProductId.get(variantRecord.product_id);
    if (!existing || (existing.stock <= 0 && variantRecord.stock > 0)) {
      defaultVariantByProductId.set(variantRecord.product_id, variantRecord);
    }
  }

  const handleParamChange = (key: string, value: string | null) => {
    const nextParams = new URLSearchParams(searchParams.toString());
    if (value === null || value === "") {
      nextParams.delete(key);
    } else {
      nextParams.set(key, value);
    }
    const qs = nextParams.toString();
    router.replace(qs ? `${pathname}?${qs}` : pathname, { scroll: false });
  };

  const handleQuickAddToCart = async (
    product: Product,
    imageUrl: string | null,
    variant: ProductVariant
  ) => {
    const effectiveBaseOrSale =
      product.sale_price &&
      Number(product.sale_price) < Number(product.base_price)
        ? product.sale_price
        : product.base_price;
    const unitPrice =
      variant.price_override && !Number.isNaN(Number(variant.price_override))
        ? variant.price_override
        : effectiveBaseOrSale;

    try {
      await addServerCartItemMutation.mutateAsync({
        variant_id: variant.id,
        quantity: 1,
      });

      addItemToCart({
        productId: product.id,
        variantId: variant.id,
        slug: product.slug,
        title: product.title,
        unitPrice,
        basePrice: product.base_price,
        fabric: product.fabric,
        imageUrl,
        selectedAttributes: {
          Size: variant.size,
          Color: variant.color,
          SKU: variant.sku,
        },
        quantity: 1,
      });
    } catch {
      // Mutation error surfaces cleanly if server rejects
    }
  };

  const handleCardToggleWishlist = (
    product: Product,
    imageUrl: string | null
  ) => {
    const unitPrice =
      product.sale_price &&
      Number(product.sale_price) < Number(product.base_price)
        ? product.sale_price
        : product.base_price;

    void handleToggleWishlist({
      productId: product.id,
      slug: product.slug,
      title: product.title,
      unitPrice,
      basePrice: product.base_price,
      fabric: product.fabric,
      imageUrl,
    });
  };

  const gridClassName =
    gridColumns === 2
      ? "grid-cols-1 sm:grid-cols-2"
      : gridColumns === 4
        ? "grid-cols-1 sm:grid-cols-2 md:grid-cols-3 xl:grid-cols-4"
        : "grid-cols-1 sm:grid-cols-2 xl:grid-cols-3";

  return (
    <div className="space-y-5">
      {/* Toolbar */}
      <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-border/60 bg-card px-4 py-3 shadow-xs">
        <div className="flex items-center gap-3">
          <select
            value={sortBy}
            onChange={(changeEvent) => {
              const nextParams = new URLSearchParams(searchParams.toString());
              nextParams.set("sort_by", changeEvent.target.value);
              nextParams.delete("page");
              router.replace(`${pathname}?${nextParams.toString()}`, {
                scroll: false,
              });
            }}
            aria-label="Sort products"
            className="h-9 rounded-lg border border-input bg-background px-3 text-sm font-medium text-foreground outline-none focus-visible:border-ring focus-visible:ring-[3px] focus-visible:ring-ring/50"
          >
            <option value="newest">Newest</option>
            <option value="price_asc">Price: Low to High</option>
            <option value="price_desc">Price: High to Low</option>
            <option value="rating">Top Rated</option>
          </select>

          {!isLoading ? (
            <span className="text-xs text-muted-foreground">
              {products.length} {products.length === 1 ? "item" : "items"}
            </span>
          ) : null}
        </div>

        {/* Grid column picker */}
        <div
          role="group"
          aria-label="Grid columns"
          className="hidden items-center gap-1 rounded-xl border border-border/60 bg-background p-1 sm:inline-flex"
        >
          {(
            [
              { cols: 2, icon: Columns2, label: "2 columns" },
              { cols: 3, icon: Columns3, label: "3 columns" },
              { cols: 4, icon: Columns4, label: "4 columns" },
            ] as const
          ).map((option) => {
            const IconComponent = option.icon;
            const isSelected = gridColumns === option.cols;
            return (
              <button
                key={option.cols}
                type="button"
                onClick={() => setGridColumns(option.cols)}
                aria-label={option.label}
                aria-pressed={isSelected}
                className={cn(
                  "flex size-7 items-center justify-center rounded-lg transition-colors",
                  isSelected
                    ? "bg-foreground text-background"
                    : "text-muted-foreground hover:bg-muted hover:text-foreground"
                )}
              >
                <IconComponent className="size-4" aria-hidden="true" />
              </button>
            );
          })}
        </div>
      </div>

      {/* Grid */}
      {isLoading ? (
        <div className={cn("grid gap-5", gridClassName)}>
          {Array.from({ length: 6 }).map((_, skeletonIndex) => (
            <ProductCardSkeleton key={skeletonIndex} />
          ))}
        </div>
      ) : isError ? (
        <div
          role="alert"
          className="flex flex-col items-center justify-center gap-4 rounded-2xl border border-destructive/40 bg-destructive/5 px-6 py-14 text-center"
        >
          <p className="text-sm font-medium text-destructive">
            {error?.message ?? "Unable to load products right now."}
          </p>
          <Button
            type="button"
            variant="outline"
            onClick={() => void refetch()}
            className="min-h-10 gap-2 rounded-xl"
          >
            <RefreshCw className="size-4" aria-hidden="true" />
            <span>Retry</span>
          </Button>
        </div>
      ) : products.length === 0 ? (
        <div className="flex flex-col items-center justify-center gap-3 rounded-2xl border border-border/60 bg-card px-6 py-14 text-center">
          <PackageOpen
            className="size-10 text-muted-foreground"
            aria-hidden="true"
          />
          <h2 className="text-lg font-semibold text-card-foreground">
            No products found
          </h2>
          <p className="max-w-md text-sm text-muted-foreground">
            Try adjusting your filters or search query to see available items.
          </p>
          <Button
            type="button"
            variant="outline"
            onClick={() => router.replace(pathname, { scroll: false })}
            className="mt-2 min-h-10 rounded-xl"
          >
            Clear filters
          </Button>
        </div>
      ) : (
        <>
          <div className={cn("grid gap-5", gridClassName)}>
            {products.map((product, productIndex) => (
              <ProductCard
                key={product.id}
                product={product}
                index={productIndex}
                imageUrl={primaryImageByProductId.get(product.id) ?? null}
                defaultVariant={
                  defaultVariantByProductId.get(product.id) ?? null
                }
                isSavedInWishlist={
                  isClientHydrated ? isProductSaved(product.id) : false
                }
                onQuickAddToCart={(targetProduct, imageUrl, variant) =>
                  void handleQuickAddToCart(targetProduct, imageUrl, variant)
                }
                onToggleWishlist={handleCardToggleWishlist}
              />
            ))}
          </div>

          {/* Pagination */}
          <div className="flex items-center justify-between border-t border-border/60 pt-5">
            <p className="text-sm text-muted-foreground">
              Page{" "}
              <span className="font-semibold text-foreground">
                {pageIndex + 1}
              </span>
            </p>
            <div className="flex items-center gap-2">
              <Button
                type="button"
                variant="outline"
                size="sm"
                disabled={pageIndex === 0}
                onClick={() =>
                  handleParamChange(
                    "page",
                    pageIndex > 1 ? String(pageIndex - 1) : null
                  )
                }
                className="min-h-9 rounded-xl"
              >
                Previous
              </Button>
              <Button
                type="button"
                variant="outline"
                size="sm"
                disabled={products.length < PAGE_LIMIT}
                onClick={() =>
                  handleParamChange("page", String(pageIndex + 1))
                }
                className="min-h-9 rounded-xl"
              >
                Next
              </Button>
            </div>
          </div>
        </>
      )}
    </div>
  );
}
