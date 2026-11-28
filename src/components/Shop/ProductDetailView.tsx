"use client";

import Link from "next/link";
import { ArrowLeft, RefreshCw, Star } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useProductBySlug } from "@/lib/hooks/api/products/get-products";

function formatPriceBdt(rawPrice: string): string {
  const numericPrice = Number(rawPrice);
  if (Number.isNaN(numericPrice)) {
    return `৳${rawPrice}`;
  }
  return `৳${numericPrice.toLocaleString("en-BD", {
    minimumFractionDigits: 0,
    maximumFractionDigits: 2,
  })}`;
}

export default function ProductDetailView({ slug }: { slug: string }) {
  const {
    data: product,
    isLoading,
    isError,
    error,
    refetch,
  } = useProductBySlug(slug);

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
        <div className="mt-6 grid grid-cols-1 gap-8 rounded-2xl border border-border bg-card p-6 shadow-xs md:grid-cols-2 md:p-8">
          <div className="flex aspect-square items-center justify-center rounded-2xl bg-gradient-to-br from-secondary via-muted to-accent/60 p-6">
            <span className="text-sm font-semibold tracking-widest text-muted-foreground uppercase">
              {product.fabric || "Apparel"}
            </span>
          </div>

          <div className="flex flex-col justify-between space-y-6">
            <div className="space-y-4">
              {product.fabric ? (
                <span className="inline-flex rounded-full bg-secondary px-3 py-1 text-xs font-semibold text-secondary-foreground">
                  {product.fabric}
                </span>
              ) : null}

              <h1 className="text-3xl font-bold tracking-tight capitalize text-card-foreground">
                {product.title}
              </h1>

              <div className="flex items-baseline gap-3">
                <span className="text-2xl font-bold text-foreground">
                  {formatPriceBdt(product.sale_price || product.base_price)}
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
                  <Star className="size-4 fill-current text-amber-500" aria-hidden="true" />
                  <span>
                    {product.rating_avg} ({product.rating_count} reviews)
                  </span>
                </div>
              ) : null}

              <p className="text-sm leading-relaxed text-muted-foreground">
                {product.description || "No description provided."}
              </p>
            </div>

            <div className="rounded-xl border border-border bg-background p-4 text-xs text-muted-foreground">
              Estimated delivery: Inside Dhaka +2 business days · Outside Dhaka
              +4 business days.
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
