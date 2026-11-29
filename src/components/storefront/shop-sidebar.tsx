"use client";

import * as React from "react";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { SlidersHorizontal, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { ShopFiltersSidebar } from "@/components/storefront/shop-filters-sidebar";
import { useCategories } from "@/lib/hooks/api/categories/get-categories";

export default function ShopSidebar() {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();

  const urlSearch = searchParams.get("search") ?? "";
  const categoryQuery = searchParams.get("category_id");
  const selectedCategoryId =
    categoryQuery && !Number.isNaN(Number(categoryQuery))
      ? Number(categoryQuery)
      : null;
  const minPrice = searchParams.get("min_price") ?? "";
  const maxPrice = searchParams.get("max_price") ?? "";
  const isActiveOnly = searchParams.get("active_only") !== "false";

  const [searchInput, setSearchInput] = React.useState(urlSearch);
  const [isMobileFilterOpen, setIsMobileFilterOpen] = React.useState(false);

  const { data: categories = [], isLoading: isCategoriesLoading } =
    useCategories();

  const handleParamUpdates = (updates: Record<string, string | null>) => {
    const nextParams = new URLSearchParams(searchParams.toString());
    nextParams.delete("page");
    for (const [key, value] of Object.entries(updates)) {
      if (value === null || value === "") {
        nextParams.delete(key);
      } else {
        nextParams.set(key, value);
      }
    }
    const qs = nextParams.toString();
    router.replace(qs ? `${pathname}?${qs}` : pathname, { scroll: false });
  };

  const handleSearchSubmit = (
    submitEvent: React.FormEvent<HTMLFormElement>
  ) => {
    submitEvent.preventDefault();
    handleParamUpdates({ search: searchInput.trim() || null });
    setIsMobileFilterOpen(false);
  };

  const handleResetFilters = () => {
    setSearchInput("");
    router.replace(pathname, { scroll: false });
    setIsMobileFilterOpen(false);
  };

  const sidebarProps = {
    categories,
    isCategoriesLoading,
    selectedCategoryId,
    searchText: searchInput,
    minPrice,
    maxPrice,
    isActiveOnly,
    onSearchTextChange: setSearchInput,
    onSearchSubmit: handleSearchSubmit,
    onSelectCategory: (categoryId: number | null) => {
      handleParamUpdates({
        category_id: categoryId !== null ? String(categoryId) : null,
      });
      setIsMobileFilterOpen(false);
    },
    onSelectPriceRange: (min: string, max: string) => {
      handleParamUpdates({ min_price: min || null, max_price: max || null });
    },
    onToggleActiveOnly: (nextValue: boolean) => {
      handleParamUpdates({ active_only: nextValue ? null : "false" });
    },
    onResetFilters: handleResetFilters,
  };

  return (
    <>
      {/* Mobile / tablet filter trigger bar */}
      <div className="flex items-center justify-between gap-3 rounded-2xl border border-border/60 bg-card px-4 py-3 shadow-xs lg:hidden">
        <div>
          <p className="text-xs font-semibold tracking-wider text-muted-foreground uppercase">
            Collection
          </p>
          <h1 className="text-lg font-semibold tracking-tight text-foreground">
            Shop Apparel
          </h1>
        </div>
        <Button
          type="button"
          variant="outline"
          onClick={() => setIsMobileFilterOpen(true)}
          className="min-h-10 gap-2 rounded-xl"
        >
          <SlidersHorizontal className="size-4" aria-hidden="true" />
          <span>Filters</span>
        </Button>
      </div>

      {/* Desktop sticky filter sidebar */}
      <aside
        aria-label="Product filters"
        className="hidden lg:sticky lg:top-20 lg:block lg:max-h-[calc(100vh-6rem)] lg:overflow-y-auto"
      >
        <div className="rounded-2xl border border-border/60 bg-card p-5 shadow-xs">
          <ShopFiltersSidebar {...sidebarProps} />
        </div>
      </aside>

      {/* Mobile / tablet filter drawer */}
      {isMobileFilterOpen ? (
        <div className="fixed inset-0 z-50 flex lg:hidden">
          <div
            className="fixed inset-0 bg-black/50 backdrop-blur-xs"
            onClick={() => setIsMobileFilterOpen(false)}
            aria-hidden="true"
          />
          <aside
            aria-label="Mobile product filters"
            className="relative z-10 h-full w-80 max-w-[85vw] overflow-y-auto border-r border-border/60 bg-card p-5 shadow-2xl"
          >
            <div className="mb-5 flex justify-end">
              <Button
                type="button"
                variant="ghost"
                size="icon"
                onClick={() => setIsMobileFilterOpen(false)}
                aria-label="Close filters"
                className="min-h-9 min-w-9"
              >
                <X className="size-4" aria-hidden="true" />
              </Button>
            </div>
            <ShopFiltersSidebar {...sidebarProps} />
          </aside>
        </div>
      ) : null}
    </>
  );
}
