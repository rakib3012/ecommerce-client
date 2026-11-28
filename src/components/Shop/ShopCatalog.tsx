"use client";

import * as React from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import {
  ArrowRight,
  PackageOpen,
  RefreshCw,
  Search,
  Star,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { useProducts } from "@/lib/hooks/api/products/get-products";
import type { Product, ProductSortBy } from "@/lib/types/product";

const PAGE_LIMIT = 12;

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

function ProductCard({ product }: { product: Product }) {
  const baseValue = Number(product.base_price);
  const saleValue = product.sale_price ? Number(product.sale_price) : null;
  const hasDiscount =
    saleValue !== null &&
    !Number.isNaN(saleValue) &&
    !Number.isNaN(baseValue) &&
    saleValue < baseValue;

  const displayPrice =
    hasDiscount && product.sale_price ? product.sale_price : product.base_price;

  return (
    <Link
      href={`/products/${product.slug}`}
      className="group flex flex-col justify-between rounded-2xl border border-border bg-card p-5 shadow-xs transition-all duration-200 hover:-translate-y-0.5 hover:border-ring/50 hover:shadow-md"
    >
      <div>
        <div className="flex aspect-[4/3] items-center justify-center rounded-xl bg-gradient-to-br from-secondary via-muted to-accent/60 p-4">
          <span className="text-center text-xs font-semibold tracking-widest text-muted-foreground uppercase">
            {product.fabric || "Apparel"}
          </span>
        </div>

        <div className="mt-4 flex items-start justify-between gap-2">
          <h2 className="line-clamp-1 text-base font-semibold capitalize text-card-foreground">
            {product.title}
          </h2>
          {product.rating_count > 0 ? (
            <span className="inline-flex shrink-0 items-center gap-1 rounded-full bg-secondary px-2 py-0.5 text-xs font-medium text-secondary-foreground">
              <Star className="size-3 fill-current" aria-hidden="true" />
              <span>{product.rating_avg}</span>
            </span>
          ) : null}
        </div>

        {product.description ? (
          <p className="mt-1.5 line-clamp-2 text-sm text-muted-foreground">
            {product.description}
          </p>
        ) : null}
      </div>

      <div className="mt-5 flex items-center justify-between border-t border-border pt-4">
        <div className="flex items-baseline gap-2">
          <span className="text-lg font-bold text-foreground">
            {formatPriceBdt(displayPrice)}
          </span>
          {hasDiscount ? (
            <span className="text-xs text-muted-foreground line-through">
              {formatPriceBdt(product.base_price)}
            </span>
          ) : null}
        </div>
        <span className="inline-flex items-center gap-1 text-xs font-semibold text-primary transition-transform group-hover:translate-x-0.5">
          <span>View</span>
          <ArrowRight className="size-3.5" aria-hidden="true" />
        </span>
      </div>
    </Link>
  );
}

export default function ShopCatalog() {
  const urlSearchParams = useSearchParams();
  const initialSearch = urlSearchParams.get("search") ?? "";

  const [searchText, setSearchText] = React.useState(initialSearch);
  const [appliedSearch, setAppliedSearch] = React.useState(initialSearch);
  const [sortBy, setSortBy] = React.useState<ProductSortBy>("newest");
  const [minPrice, setMinPrice] = React.useState("");
  const [maxPrice, setMaxPrice] = React.useState("");
  const [pageIndex, setPageIndex] = React.useState(0);

  const {
    data: products = [],
    isLoading,
    isError,
    error,
    refetch,
  } = useProducts({
    skip: pageIndex * PAGE_LIMIT,
    limit: PAGE_LIMIT,
    search: appliedSearch,
    min_price: minPrice,
    max_price: maxPrice,
    active_only: true,
    sort_by: sortBy,
  });

  const handleSearchSubmit = (submitEvent: React.FormEvent<HTMLFormElement>) => {
    submitEvent.preventDefault();
    setPageIndex(0);
    setAppliedSearch(searchText.trim());
  };

  const handleResetFilters = () => {
    setSearchText("");
    setAppliedSearch("");
    setSortBy("newest");
    setMinPrice("");
    setMaxPrice("");
    setPageIndex(0);
  };

  return (
    <div className="mx-auto max-w-7xl space-y-8 px-4 py-10 sm:px-6 lg:px-8">
      <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="text-xs font-semibold tracking-widest text-primary uppercase">
            Collection
          </p>
          <h1 className="mt-1 text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
            Shop Apparel
          </h1>
          <p className="mt-1 text-sm text-muted-foreground">
            Browse live catalog items from Atelier Dhaka.
          </p>
        </div>
      </div>

      <section
        aria-label="Product filters"
        className="grid grid-cols-1 gap-3 rounded-2xl border border-border bg-card p-4 shadow-xs md:grid-cols-12"
      >
        <form
          onSubmit={handleSearchSubmit}
          className="relative flex items-center gap-2 md:col-span-5"
        >
          <div className="relative flex-1">
            <Search
              className="pointer-events-none absolute top-1/2 left-3 size-4 -translate-y-1/2 text-muted-foreground"
              aria-hidden="true"
            />
            <Input
              type="search"
              value={searchText}
              onChange={(changeEvent) =>
                setSearchText(changeEvent.target.value)
              }
              placeholder="Search t-shirts, linen, jackets..."
              aria-label="Search products"
              className="min-h-11 rounded-xl bg-background pl-9 text-base md:text-sm"
            />
          </div>
          <Button type="submit" className="min-h-11 rounded-xl px-4">
            Search
          </Button>
        </form>

        <div className="grid grid-cols-2 gap-2 md:col-span-4">
          <Input
            type="number"
            min={0}
            value={minPrice}
            onChange={(changeEvent) => {
              setPageIndex(0);
              setMinPrice(changeEvent.target.value);
            }}
            placeholder="Min ৳"
            aria-label="Minimum price"
            className="min-h-11 rounded-xl bg-background text-base md:text-sm"
          />
          <Input
            type="number"
            min={0}
            value={maxPrice}
            onChange={(changeEvent) => {
              setPageIndex(0);
              setMaxPrice(changeEvent.target.value);
            }}
            placeholder="Max ৳"
            aria-label="Maximum price"
            className="min-h-11 rounded-xl bg-background text-base md:text-sm"
          />
        </div>

        <div className="flex items-center gap-2 md:col-span-3">
          <select
            value={sortBy}
            onChange={(changeEvent) => {
              setPageIndex(0);
              setSortBy(changeEvent.target.value as ProductSortBy);
            }}
            aria-label="Sort products"
            className="h-11 flex-1 rounded-xl border border-input bg-background px-3 text-sm text-foreground outline-none focus-visible:border-ring focus-visible:ring-[3px] focus-visible:ring-ring/50"
          >
            <option value="newest">Newest</option>
            <option value="price_asc">Price: Low to High</option>
            <option value="price_desc">Price: High to Low</option>
            <option value="rating">Top Rated</option>
          </select>

          <Button
            type="button"
            variant="outline"
            onClick={handleResetFilters}
            className="min-h-11 rounded-xl px-3"
          >
            Reset
          </Button>
        </div>
      </section>

      {isLoading ? (
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {Array.from({ length: 8 }).map((_, skeletonIndex) => (
            <div
              key={skeletonIndex}
              className="h-72 animate-pulse rounded-2xl border border-border bg-card p-5"
            >
              <div className="aspect-[4/3] rounded-xl bg-muted" />
              <div className="mt-4 h-4 w-2/3 rounded bg-muted" />
              <div className="mt-2 h-3 w-full rounded bg-muted" />
            </div>
          ))}
        </div>
      ) : isError ? (
        <div
          role="alert"
          className="flex flex-col items-center justify-center gap-4 rounded-2xl border border-destructive/40 bg-destructive/5 px-6 py-12 text-center"
        >
          <p className="text-sm font-medium text-destructive">
            {error?.message || "Unable to load products right now."}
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
      ) : products.length === 0 ? (
        <div className="flex flex-col items-center justify-center gap-3 rounded-2xl border border-border bg-card px-6 py-14 text-center">
          <PackageOpen
            className="size-10 text-muted-foreground"
            aria-hidden="true"
          />
          <h2 className="text-lg font-semibold text-card-foreground">
            No products found
          </h2>
          <p className="max-w-md text-sm text-muted-foreground">
            Try adjusting your search query or price filters to see available
            items.
          </p>
          <Button
            type="button"
            variant="outline"
            onClick={handleResetFilters}
            className="mt-2 min-h-11 rounded-xl"
          >
            Clear filters
          </Button>
        </div>
      ) : (
        <>
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {products.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>

          <div className="flex items-center justify-between border-t border-border pt-6">
            <p className="text-sm text-muted-foreground">
              Page <span className="font-semibold text-foreground">{pageIndex + 1}</span>
            </p>
            <div className="flex items-center gap-2">
              <Button
                type="button"
                variant="outline"
                disabled={pageIndex === 0}
                onClick={() =>
                  setPageIndex((previousIndex) => Math.max(0, previousIndex - 1))
                }
                className="min-h-10 rounded-xl"
              >
                Previous
              </Button>
              <Button
                type="button"
                variant="outline"
                disabled={products.length < PAGE_LIMIT}
                onClick={() =>
                  setPageIndex((previousIndex) => previousIndex + 1)
                }
                className="min-h-10 rounded-xl"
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
