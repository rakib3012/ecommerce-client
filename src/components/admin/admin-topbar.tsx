"use client";

import * as React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, Store } from "lucide-react";
import { ThemeToggle } from "@/components/shared/theme-toggle";
import { Button } from "@/components/ui/button";
import { useAuthStore } from "@/stores/auth-store";

interface AdminTopbarProps {
  onOpenMobileMenu: () => void;
}

function resolveBreadcrumbs(pathname: string): string[] {
  if (pathname === "/admin/products/new") {
    return ["Admin", "Products", "Add New Product"];
  }
  if (pathname.startsWith("/admin/products/") && pathname.endsWith("/edit")) {
    return ["Admin", "Products", "Edit Product"];
  }
  if (pathname === "/admin/products") {
    return ["Admin", "Products"];
  }
  if (pathname === "/admin/orders") {
    return ["Admin", "Orders"];
  }
  if (pathname === "/admin/users") {
    return ["Admin", "Users"];
  }
  if (pathname === "/admin/profile") {
    return ["Admin", "Profile"];
  }
  return ["Admin", "Overview"];
}

export function AdminTopbar({ onOpenMobileMenu }: AdminTopbarProps) {
  const pathname = usePathname();
  const currentUser = useAuthStore((state) => state.currentUser);
  const breadcrumbSegments = resolveBreadcrumbs(pathname);

  return (
    <header className="sticky top-0 z-30 flex h-16 items-center justify-between gap-4 border-b border-border bg-background/90 px-4 backdrop-blur-md sm:px-6">
      <div className="flex items-center gap-3">
        <Button
          type="button"
          variant="ghost"
          size="icon"
          onClick={onOpenMobileMenu}
          aria-label="Open admin sidebar"
          className="min-h-10 min-w-10 lg:hidden"
        >
          <Menu className="size-5" aria-hidden="true" />
        </Button>

        <nav
          aria-label="Breadcrumb"
          className="hidden items-center gap-2 text-xs text-muted-foreground sm:flex"
        >
          {breadcrumbSegments.map((segmentLabel, segmentIndex) => {
            const isLast = segmentIndex === breadcrumbSegments.length - 1;
            return (
              <React.Fragment key={segmentLabel}>
                {segmentIndex > 0 ? <span>/</span> : null}
                <span
                  className={
                    isLast ? "font-semibold text-foreground" : undefined
                  }
                >
                  {segmentLabel}
                </span>
              </React.Fragment>
            );
          })}
        </nav>
      </div>

      <div className="flex items-center gap-2.5">
        <Link
          href="/"
          className="inline-flex min-h-10 items-center gap-1.5 rounded-xl border border-border/60 bg-card px-3 text-xs font-semibold text-foreground transition-colors hover:bg-muted"
        >
          <Store className="size-3.5" aria-hidden="true" />
          <span className="hidden sm:inline">View Store</span>
        </Link>

        <ThemeToggle />

        <Link
          href="/admin/profile"
          aria-label="Open admin profile"
          className="hidden size-10 items-center justify-center rounded-full border border-border bg-secondary text-xs font-bold text-secondary-foreground transition-opacity hover:opacity-85 sm:flex"
        >
          {currentUser?.first_name?.[0]?.toUpperCase() ?? "A"}
        </Link>
      </div>
    </header>
  );
}
