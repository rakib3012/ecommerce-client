"use client";

import type { ReactNode } from "react";
import { RefreshCw } from "lucide-react";
import { Button } from "@/components/ui/button";

const PAGE_SIZE_OPTIONS = [10, 20, 50, 100] as const;

interface StandardDataTableProps {
  recordLabel: string;
  currentCount: number;
  pageIndex: number;
  rowsPerPage: number;
  isLoading: boolean;
  isError: boolean;
  errorMessage?: string;
  hasNextPage: boolean;
  emptyTitle: string;
  emptyDescription: string;
  onRowsPerPageChange: (nextSize: number) => void;
  onPageChange: (nextPageIndex: number) => void;
  onRetry: () => void;
  children: ReactNode;
}

export function StandardDataTable({
  recordLabel,
  currentCount,
  pageIndex,
  rowsPerPage,
  isLoading,
  isError,
  errorMessage,
  hasNextPage,
  emptyTitle,
  emptyDescription,
  onRowsPerPageChange,
  onPageChange,
  onRetry,
  children,
}: StandardDataTableProps) {
  return (
    <section className="rounded-2xl border border-border/60 bg-card p-6 shadow-xs">
      {/* Top toolbar: count on left, rows per page on right */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <p className="text-sm font-medium text-muted-foreground">
          Showing{" "}
          <span className="font-semibold text-foreground">{currentCount}</span>{" "}
          {recordLabel}
        </p>

        <div className="flex items-center gap-2 text-sm text-muted-foreground">
          <label htmlFor={`rows-per-page-${recordLabel}`}>Rows per page:</label>
          <select
            id={`rows-per-page-${recordLabel}`}
            value={rowsPerPage}
            onChange={(changeEvent) =>
              onRowsPerPageChange(Number(changeEvent.target.value))
            }
            className="h-9 rounded-xl border border-input bg-background px-2.5 text-sm font-medium text-foreground outline-none focus-visible:border-ring focus-visible:ring-[3px] focus-visible:ring-ring/50"
          >
            {PAGE_SIZE_OPTIONS.map((pageSizeOption) => (
              <option key={pageSizeOption} value={pageSizeOption}>
                {pageSizeOption}
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* Table body area */}
      <div className="mt-4 overflow-hidden rounded-xl border border-border/60">
        {isLoading ? (
          <div className="space-y-3 p-4">
            {Array.from({ length: 5 }).map((_, rowNumber) => (
              <div
                key={rowNumber}
                className="h-11 animate-pulse rounded-xl bg-muted/70"
              />
            ))}
          </div>
        ) : isError ? (
          <div
            role="alert"
            className="flex flex-col items-center justify-center gap-3 px-6 py-12 text-center"
          >
            <p className="text-sm font-medium text-destructive">
              {errorMessage || `Unable to load ${recordLabel}.`}
            </p>
            <Button
              type="button"
              variant="outline"
              onClick={onRetry}
              className="min-h-10 gap-2 rounded-xl"
            >
              <RefreshCw className="size-4" aria-hidden="true" />
              <span>Retry</span>
            </Button>
          </div>
        ) : currentCount === 0 ? (
          <div className="px-6 py-12 text-center">
            <p className="text-base font-semibold text-foreground">
              {emptyTitle}
            </p>
            <p className="mt-1 text-sm text-muted-foreground">
              {emptyDescription}
            </p>
          </div>
        ) : (
          children
        )}
      </div>

      {/* Bottom pagination-only footer */}
      <div className="mt-4 flex items-center justify-between">
        <p className="text-xs text-muted-foreground">
          Page{" "}
          <span className="font-semibold text-foreground">{pageIndex + 1}</span>
        </p>
        <div className="flex items-center gap-2">
          <Button
            type="button"
            variant="outline"
            size="sm"
            disabled={isLoading || pageIndex === 0}
            onClick={() => onPageChange(Math.max(0, pageIndex - 1))}
            className="min-h-9 rounded-xl"
          >
            Previous
          </Button>
          <Button
            type="button"
            variant="outline"
            size="sm"
            disabled={isLoading || !hasNextPage}
            onClick={() => onPageChange(pageIndex + 1)}
            className="min-h-9 rounded-xl"
          >
            Next
          </Button>
        </div>
      </div>
    </section>
  );
}
