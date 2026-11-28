"use client";

import * as React from "react";
import Link from "next/link";
import { Bell, Menu, Search, Store } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { ThemeToggle } from "@/components/shared/theme-toggle";
import { useAuthStore } from "@/stores/auth-store";

interface AdminTopbarProps {
  onOpenMobileMenu: () => void;
}

export function AdminTopbar({ onOpenMobileMenu }: AdminTopbarProps) {
  const currentUser = useAuthStore((state) => state.currentUser);
  const [searchValue, setSearchValue] = React.useState("");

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
          <span>Admin</span>
          <span>/</span>
          <span>Dashboard</span>
          <span>/</span>
          <span className="font-semibold text-foreground">Overview</span>
        </nav>
      </div>

      <div className="flex items-center gap-2.5">
        <div className="relative hidden items-center md:flex">
          <Search
            className="pointer-events-none absolute left-3 size-4 text-muted-foreground"
            aria-hidden="true"
          />
          <Input
            type="search"
            value={searchValue}
            onChange={(changeEvent) => setSearchValue(changeEvent.target.value)}
            placeholder="Search orders, SKUs..."
            aria-label="Search admin workspace"
            className="h-10 w-64 rounded-full bg-card pl-9 pr-12 text-sm"
          />
          <kbd className="pointer-events-none absolute right-3 rounded border border-border bg-muted px-1.5 py-0.5 text-[10px] font-medium text-muted-foreground">
            ⌘K
          </kbd>
        </div>

        <Link
          href="/home"
          className="inline-flex min-h-10 items-center gap-1.5 rounded-xl border border-border bg-card px-3 text-xs font-semibold text-foreground transition-colors hover:bg-muted"
        >
          <Store className="size-3.5" aria-hidden="true" />
          <span className="hidden sm:inline">View Store</span>
        </Link>

        <ThemeToggle />

        <Button
          type="button"
          variant="outline"
          size="icon"
          aria-label="Notifications"
          className="min-h-10 min-w-10 rounded-xl bg-card"
        >
          <Bell className="size-4" aria-hidden="true" />
        </Button>

        <div className="hidden size-10 items-center justify-center rounded-full border border-border bg-secondary text-xs font-bold text-secondary-foreground sm:flex">
          {currentUser?.first_name?.[0]?.toUpperCase() ?? "A"}
        </div>
      </div>
    </header>
  );
}
