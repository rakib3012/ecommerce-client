"use client";

import * as React from "react";
import Link from "next/link";
import { Pencil, Plus, Search, Trash2 } from "lucide-react";
import { DeleteProductDialog } from "@/components/admin/products/delete-product-dialog";
import { StandardDataTable } from "@/components/shared/standard-data-table";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { useCategories } from "@/lib/hooks/api/categories/get-categories";
import { useProducts } from "@/lib/hooks/api/products/get-products";
import type { Product } from "@/lib/types/product";

function formatPriceBdt(priceInput: string): string {
  const numericValue = Number(priceInput);
  if (Number.isNaN(numericValue)) {
    return `৳${priceInput}`;
  }
  return `৳${numericValue.toLocaleString("en-BD", {
    minimumFractionDigits: 0,
    maximumFractionDigits: 2,
  })}`;
}

export function AdminProductsView() {
  const [searchInput, setSearchInput] = React.useState("");
  const [appliedSearch, setAppliedSearch] = React.useState("");
  const [selectedCategoryId, setSelectedCategoryId] = React.useState<
    number | null
  >(null);
  const [isActiveOnly, setIsActiveOnly] = React.useState(false);
  const [pageIndex, setPageIndex] = React.useState(0);
  const [rowsPerPage, setRowsPerPage] = React.useState(10);

  const [productToDelete, setProductToDelete] = React.useState<Product | null>(
    null
  );

  const { data: categories = [] } = useCategories();
  const {
    data: products = [],
    isLoading,
    isError,
    error,
    refetch,
  } = useProducts({
    skip: pageIndex * rowsPerPage,
    limit: rowsPerPage,
    category_id: selectedCategoryId,
    search: appliedSearch,
    active_only: isActiveOnly,
    sort_by: "newest",
  });

  const categoryNameById = new Map(
    categories.map((category) => [category.id, category.name])
  );

  const handleSearchSubmit = (submitEvent: React.FormEvent<HTMLFormElement>) => {
    submitEvent.preventDefault();
    setPageIndex(0);
    setAppliedSearch(searchInput.trim());
  };

  return (
    <div className="mx-auto max-w-7xl space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold tracking-tight text-foreground">
            Products
          </h1>
          <p className="mt-1 text-sm text-muted-foreground">
            Manage your catalog items, pricing, images, and availability.
          </p>
        </div>

        <Link
          href="/admin/products/new"
          className="inline-flex min-h-10 items-center justify-center gap-2 rounded-xl bg-accent px-4 text-sm font-semibold text-accent-foreground transition-opacity hover:opacity-90"
        >
          <Plus className="size-4" aria-hidden="true" />
          <span>Add Product</span>
        </Link>
      </div>

      {/* Filters toolbar */}
      <div className="flex flex-wrap items-center gap-3 rounded-2xl border border-border/60 bg-card p-4 shadow-xs">
        <form
          onSubmit={handleSearchSubmit}
          className="flex min-w-[220px] flex-1 items-center gap-2"
        >
          <div className="relative flex-1">
            <Search
              className="pointer-events-none absolute top-1/2 left-3 size-4 -translate-y-1/2 text-muted-foreground"
              aria-hidden="true"
            />
            <Input
              type="search"
              value={searchInput}
              onChange={(changeEvent) =>
                setSearchInput(changeEvent.target.value)
              }
              placeholder="Search products by title..."
              aria-label="Search products"
              className="h-10 rounded-xl bg-background pl-9"
            />
          </div>
          <Button type="submit" variant="outline" className="h-10 rounded-xl">
            Search
          </Button>
        </form>

        <select
          value={selectedCategoryId !== null ? String(selectedCategoryId) : ""}
          onChange={(changeEvent) => {
            const rawValue = changeEvent.target.value;
            setPageIndex(0);
            setSelectedCategoryId(rawValue ? Number(rawValue) : null);
          }}
          aria-label="Filter by category"
          className="h-10 rounded-xl border border-input bg-background px-3 text-sm text-foreground outline-none focus-visible:border-ring focus-visible:ring-[3px] focus-visible:ring-ring/50"
        >
          <option value="">All Categories</option>
          {categories.map((category) => (
            <option key={category.id} value={String(category.id)}>
              {category.name}
            </option>
          ))}
        </select>

        <select
          value={isActiveOnly ? "active" : "all"}
          onChange={(changeEvent) => {
            setPageIndex(0);
            setIsActiveOnly(changeEvent.target.value === "active");
          }}
          aria-label="Filter by active status"
          className="h-10 rounded-xl border border-input bg-background px-3 text-sm text-foreground outline-none focus-visible:border-ring focus-visible:ring-[3px] focus-visible:ring-ring/50"
        >
          <option value="all">All Statuses</option>
          <option value="active">Active Only</option>
        </select>
      </div>

      <StandardDataTable
        recordLabel="products"
        currentCount={products.length}
        pageIndex={pageIndex}
        rowsPerPage={rowsPerPage}
        isLoading={isLoading}
        isError={isError}
        errorMessage={error?.message}
        hasNextPage={products.length >= rowsPerPage}
        emptyTitle="No products found"
        emptyDescription="Add a product or clear your search filters to view catalog items."
        onRowsPerPageChange={(nextSize) => {
          setPageIndex(0);
          setRowsPerPage(nextSize);
        }}
        onPageChange={setPageIndex}
        onRetry={() => void refetch()}
      >
        <Table>
          <TableHeader className="bg-muted/50">
            <TableRow>
              <TableHead>Product</TableHead>
              <TableHead>Category</TableHead>
              <TableHead>Fabric</TableHead>
              <TableHead>Base Price</TableHead>
              <TableHead>Sale Price</TableHead>
              <TableHead>Status</TableHead>
              <TableHead className="text-right">Actions</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {products.map((product) => (
              <TableRow key={product.id}>
                <TableCell>
                  <div className="min-w-0">
                    <p className="font-semibold capitalize text-foreground">
                      {product.title}
                    </p>
                    <p className="text-xs text-muted-foreground">
                      /{product.slug}
                    </p>
                  </div>
                </TableCell>
                <TableCell className="text-sm text-muted-foreground">
                  {categoryNameById.get(product.category_id) ??
                    `#${product.category_id}`}
                </TableCell>
                <TableCell className="text-sm text-muted-foreground">
                  {product.fabric ?? "—"}
                </TableCell>
                <TableCell className="font-medium text-foreground">
                  {formatPriceBdt(product.base_price)}
                </TableCell>
                <TableCell className="text-muted-foreground">
                  {product.sale_price
                    ? formatPriceBdt(product.sale_price)
                    : "—"}
                </TableCell>
                <TableCell>
                  <Badge variant={product.is_active ? "success" : "outline"}>
                    {product.is_active ? "Active" : "Inactive"}
                  </Badge>
                </TableCell>
                <TableCell className="text-right">
                  <div className="inline-flex items-center justify-end gap-1.5">
                    <Link
                      href={`/admin/products/${product.id}/edit`}
                      aria-label={`Edit ${product.title}`}
                      className="inline-flex size-8 items-center justify-center rounded-lg text-foreground transition-colors hover:bg-muted"
                    >
                      <Pencil className="size-4" aria-hidden="true" />
                    </Link>
                    <Button
                      type="button"
                      variant="ghost"
                      size="icon-sm"
                      onClick={() => setProductToDelete(product)}
                      aria-label={`Delete ${product.title}`}
                      className="rounded-lg text-destructive hover:bg-destructive/10 hover:text-destructive"
                    >
                      <Trash2 className="size-4" aria-hidden="true" />
                    </Button>
                  </div>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </StandardDataTable>

      <DeleteProductDialog
        productToDelete={productToDelete}
        onClose={() => setProductToDelete(null)}
      />
    </div>
  );
}
