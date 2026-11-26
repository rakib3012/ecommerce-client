"use client";

import * as React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { LogOut, Menu, ShoppingBag, User as UserIcon, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { ThemeToggle } from "@/components/shared/theme-toggle";
import { useAuthStore } from "@/stores/auth-store";
import { cn } from "@/lib/utils";

interface NavItem {
  href: string;
  label: string;
}

const STOREFRONT_NAV_ITEMS: NavItem[] = [
  { href: "/", label: "Home" },
  { href: "/products", label: "Shop" },
  { href: "/categories", label: "Categories" },
];

export function Navbar() {
  const pathname = usePathname();
  const [openForPathname, setOpenForPathname] = React.useState<string | null>(
    null
  );
  const currentUser = useAuthStore((state) => state.currentUser);
  const clearSession = useAuthStore((state) => state.clearSession);

  const isMobileMenuOpen = openForPathname === pathname;

  return (
    <header className="sticky top-0 z-40 w-full border-b border-border bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/80">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-3 px-4 sm:px-6 lg:px-8">
        <div className="flex items-center gap-3">
          <Button
            type="button"
            variant="ghost"
            size="icon"
            className="min-h-11 min-w-11 md:hidden"
            aria-expanded={isMobileMenuOpen}
            aria-controls="mobile-storefront-nav"
            aria-label={isMobileMenuOpen ? "Close navigation menu" : "Open navigation menu"}
            onClick={() =>
              setOpenForPathname((previousPathname) =>
                previousPathname === pathname ? null : pathname
              )
            }
          >
            {isMobileMenuOpen ? (
              <X className="size-5" aria-hidden="true" />
            ) : (
              <Menu className="size-5" aria-hidden="true" />
            )}
          </Button>

          <Link
            href="/"
            className="inline-flex min-h-11 items-center gap-2 text-lg font-semibold tracking-tight text-foreground focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
          >
            <ShoppingBag className="size-5 text-primary" aria-hidden="true" />
            <span>Atelier Dhaka</span>
          </Link>
        </div>

        <nav
          aria-label="Primary navigation"
          className="hidden items-center gap-1 md:flex"
        >
          {STOREFRONT_NAV_ITEMS.map((navItem) => {
            const isActive =
              navItem.href === "/"
                ? pathname === "/"
                : pathname.startsWith(navItem.href);

            return (
              <Link
                key={navItem.href}
                href={navItem.href}
                className={cn(
                  "inline-flex min-h-11 items-center rounded-full px-4 text-sm font-medium transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring",
                  isActive
                    ? "bg-secondary text-secondary-foreground"
                    : "text-muted-foreground hover:bg-muted hover:text-foreground"
                )}
              >
                {navItem.label}
              </Link>
            );
          })}
        </nav>

        <div className="flex items-center gap-2">
          <ThemeToggle />

          {currentUser ? (
            <div className="hidden items-center gap-2 sm:flex">
              <span className="inline-flex min-h-11 items-center gap-2 rounded-full border border-border bg-card px-3.5 text-sm font-medium text-card-foreground">
                <UserIcon className="size-4 text-muted-foreground" aria-hidden="true" />
                <span>{currentUser.first_name}</span>
              </span>
              <Button
                type="button"
                variant="outline"
                onClick={clearSession}
                className="min-h-11 px-4"
              >
                <LogOut className="size-4" aria-hidden="true" />
                <span>Sign out</span>
              </Button>
            </div>
          ) : (
            <div className="hidden items-center gap-2 sm:flex">
              <Link
                href="/login"
                className="inline-flex min-h-11 items-center justify-center rounded-4xl border border-border bg-input/30 px-4 text-sm font-medium text-foreground transition-colors hover:bg-input/50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
              >
                Sign in
              </Link>
              <Link
                href="/register"
                className="inline-flex min-h-11 items-center justify-center rounded-4xl bg-primary px-4 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/85 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
              >
                Create account
              </Link>
            </div>
          )}
        </div>
      </div>

      {isMobileMenuOpen ? (
        <nav
          id="mobile-storefront-nav"
          aria-label="Mobile navigation"
          className="border-t border-border bg-background px-4 py-4 md:hidden"
        >
          <div className="flex flex-col gap-2">
            {STOREFRONT_NAV_ITEMS.map((navItem) => {
              const isActive =
                navItem.href === "/"
                  ? pathname === "/"
                  : pathname.startsWith(navItem.href);

              return (
                <Link
                  key={navItem.href}
                  href={navItem.href}
                  className={cn(
                    "flex min-h-11 items-center rounded-xl px-4 text-base font-medium transition-colors",
                    isActive
                      ? "bg-secondary text-secondary-foreground"
                      : "text-foreground hover:bg-muted"
                  )}
                >
                  {navItem.label}
                </Link>
              );
            })}

            <div className="mt-2 flex flex-col gap-2 border-t border-border pt-3">
              {currentUser ? (
                <>
                  <div className="flex min-h-11 items-center gap-2 px-4 text-base font-medium text-foreground">
                    <UserIcon className="size-4 text-muted-foreground" aria-hidden="true" />
                    <span>
                      {currentUser.first_name} {currentUser.last_name}
                    </span>
                  </div>
                  <Button
                    type="button"
                    variant="outline"
                    onClick={clearSession}
                    className="min-h-11 w-full justify-center"
                  >
                    <LogOut className="size-4" aria-hidden="true" />
                    <span>Sign out</span>
                  </Button>
                </>
              ) : (
                <>
                  <Link
                    href="/login"
                    className="flex min-h-11 w-full items-center justify-center rounded-4xl border border-border bg-input/30 px-4 text-base font-medium text-foreground transition-colors hover:bg-input/50"
                  >
                    Sign in
                  </Link>
                  <Link
                    href="/register"
                    className="flex min-h-11 w-full items-center justify-center rounded-4xl bg-primary px-4 text-base font-medium text-primary-foreground transition-colors hover:bg-primary/85"
                  >
                    Create account
                  </Link>
                </>
              )}
            </div>
          </div>
        </nav>
      ) : null}
    </header>
  );
}
