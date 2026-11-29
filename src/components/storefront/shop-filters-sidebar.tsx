"use client";

import * as React from "react";
import { Search, ChevronDown } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { cn } from "@/lib/utils";
import type { Category } from "@/lib/hooks/api/categories/get-categories";

interface PricePreset {
  label: string;
  min: string;
  max: string;
}

const PRICE_PRESETS: PricePreset[] = [
  { label: "All Prices", min: "", max: "" },
  { label: "Under ৳500", min: "0", max: "500" },
  { label: "৳500 – ৳1,000", min: "500", max: "1000" },
  { label: "৳1,000 – ৳2,000", min: "1000", max: "2000" },
  { label: "৳2,000+", min: "2000", max: "" },
];

interface FilterSectionProps {
  title: string;
  children: React.ReactNode;
  defaultOpen?: boolean;
}

function FilterSection({
  title,
  children,
  defaultOpen = true,
}: FilterSectionProps) {
  const [isOpen, setIsOpen] = React.useState(defaultOpen);
  return (
    <div className="border-b border-border/60 pb-5 last:border-b-0 last:pb-0">
      <button
        type="button"
        onClick={() => setIsOpen((prev) => !prev)}
        className="flex w-full items-center justify-between py-1 text-left"
      >
        <span className="text-sm font-semibold text-foreground">{title}</span>
        <ChevronDown
          className={cn(
            "size-4 text-muted-foreground transition-transform duration-200",
            isOpen && "rotate-180"
          )}
          aria-hidden="true"
        />
      </button>
      {isOpen ? <div className="mt-3">{children}</div> : null}
    </div>
  );
}

export interface ShopFiltersSidebarProps {
  categories: Category[];
  isCategoriesLoading: boolean;
  selectedCategoryId: number | null;
  searchText: string;
  minPrice: string;
  maxPrice: string;
  isActiveOnly: boolean;
  onSearchTextChange: (value: string) => void;
  onSearchSubmit: (submitEvent: React.FormEvent<HTMLFormElement>) => void;
  onSelectCategory: (categoryId: number | null) => void;
  onSelectPriceRange: (min: string, max: string) => void;
  onToggleActiveOnly: (nextValue: boolean) => void;
  onResetFilters: () => void;
}

export function ShopFiltersSidebar({
  categories,
  isCategoriesLoading,
  selectedCategoryId,
  searchText,
  minPrice,
  maxPrice,
  isActiveOnly,
  onSearchTextChange,
  onSearchSubmit,
  onSelectCategory,
  onSelectPriceRange,
  onToggleActiveOnly,
  onResetFilters,
}: ShopFiltersSidebarProps) {
  const hasActiveFilters =
    selectedCategoryId !== null ||
    searchText.trim().length > 0 ||
    minPrice.length > 0 ||
    maxPrice.length > 0 ||
    !isActiveOnly;

  return (
    <div className="space-y-5">
      {/* Header */}
      <div className="flex items-center justify-between">
        <h2 className="text-lg font-semibold tracking-tight text-foreground">
          Filters
        </h2>
        {hasActiveFilters ? (
          <button
            type="button"
            onClick={onResetFilters}
            className="text-xs font-semibold text-muted-foreground underline underline-offset-2 hover:text-foreground"
          >
            Clear all
          </button>
        ) : null}
      </div>

      {/* Search */}
      <FilterSection title="Search">
        <form onSubmit={onSearchSubmit} className="flex gap-2">
          <div className="relative flex-1">
            <Search
              className="pointer-events-none absolute top-1/2 left-3 size-3.5 -translate-y-1/2 text-muted-foreground"
              aria-hidden="true"
            />
            <Input
              type="search"
              value={searchText}
              onChange={(e) => onSearchTextChange(e.target.value)}
              placeholder="Search items..."
              aria-label="Search products"
              className="min-h-9 rounded-lg bg-background pl-9 text-sm"
            />
          </div>
          <Button type="submit" size="sm" className="min-h-9 rounded-lg px-3">
            Go
          </Button>
        </form>
      </FilterSection>

      {/* Collections */}
      <FilterSection title="Collections">
        {isCategoriesLoading ? (
          <div className="space-y-1.5">
            {[1, 2, 3].map((i) => (
              <div key={i} className="h-8 animate-pulse rounded-lg bg-muted" />
            ))}
          </div>
        ) : (
          <ul className="space-y-0.5">
            <li>
              <button
                type="button"
                onClick={() => onSelectCategory(null)}
                className={cn(
                  "flex min-h-8 w-full items-center rounded-lg px-2.5 text-left text-sm transition-colors",
                  selectedCategoryId === null
                    ? "bg-foreground font-semibold text-background"
                    : "text-muted-foreground hover:bg-muted hover:text-foreground"
                )}
              >
                All products
              </button>
            </li>
            {categories
              .filter((c) => c.is_active)
              .map((category) => {
                const isSelected = selectedCategoryId === category.id;
                return (
                  <li key={category.id}>
                    <button
                      type="button"
                      onClick={() => onSelectCategory(category.id)}
                      className={cn(
                        "flex min-h-8 w-full items-center rounded-lg px-2.5 text-left text-sm transition-colors",
                        isSelected
                          ? "bg-foreground font-semibold text-background"
                          : "text-muted-foreground hover:bg-muted hover:text-foreground"
                      )}
                    >
                      {category.name}
                    </button>
                  </li>
                );
              })}
          </ul>
        )}
      </FilterSection>

      {/* Price Range */}
      <FilterSection title="Prices">
        <ul className="space-y-0.5">
          {PRICE_PRESETS.map((preset) => {
            const isSelected = minPrice === preset.min && maxPrice === preset.max;
            return (
              <li key={preset.label}>
                <button
                  type="button"
                  onClick={() => onSelectPriceRange(preset.min, preset.max)}
                  className={cn(
                    "flex min-h-8 w-full items-center rounded-lg px-2.5 text-left text-sm transition-colors",
                    isSelected
                      ? "bg-foreground font-semibold text-background"
                      : "text-muted-foreground hover:bg-muted hover:text-foreground"
                  )}
                >
                  {preset.label}
                </button>
              </li>
            );
          })}
        </ul>
        <div className="mt-3 grid grid-cols-2 gap-2">
          <Input
            type="number"
            min={0}
            value={minPrice}
            onChange={(e) => onSelectPriceRange(e.target.value, maxPrice)}
            placeholder="Min ৳"
            aria-label="Minimum price"
            className="min-h-8 rounded-lg bg-background text-xs"
          />
          <Input
            type="number"
            min={0}
            value={maxPrice}
            onChange={(e) => onSelectPriceRange(minPrice, e.target.value)}
            placeholder="Max ৳"
            aria-label="Maximum price"
            className="min-h-8 rounded-lg bg-background text-xs"
          />
        </div>
      </FilterSection>

      {/* Availability */}
      <FilterSection title="Availability" defaultOpen={false}>
        <label className="flex min-h-8 cursor-pointer items-center gap-2.5 text-sm text-foreground">
          <input
            type="checkbox"
            checked={isActiveOnly}
            onChange={(e) => onToggleActiveOnly(e.target.checked)}
            className="size-4 rounded border-input accent-primary"
          />
          <span>Active items only</span>
        </label>
      </FilterSection>
    </div>
  );
}
