"use client";

import * as React from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { LogOut, Menu, Search, User as UserIcon, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { BrandLogo } from "@/components/shared/brand-logo";
import { ThemeToggle } from "@/components/shared/theme-toggle";
import { getDefaultDashboardForRole } from "@/lib/auth/routes";
import { useLogout } from "@/lib/hooks/api/auth/logout";
import { useAuthStore } from "@/stores/auth-store";
import { cn } from "@/lib/utils";
import { Input } from "../ui/input";

interface NavLinkItem {
  href: string;
  label: string;
}

const PRIMARY_NAV_LINKS: NavLinkItem[] = [
  { href: "/home", label: "Home" },
  { href: "/shop", label: "Shop" },
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" },
];

export default function Navbar() {
  const pathname = usePathname();
  const router = useRouter();
  const currentUser = useAuthStore((state) => state.currentUser);
  const logoutMutation = useLogout();

  const [openForPathname, setOpenForPathname] = React.useState<string | null>(
    null,
  );
  const [searchQuery, setSearchQuery] = React.useState("");

  const isMobileMenuOpen = openForPathname === pathname;

  const handleToggleMobileMenu = () => {
    setOpenForPathname((previousPathname) =>
      previousPathname === pathname ? null : pathname,
    );
  };

  const handleSearchSubmit = (
    submitEvent: React.FormEvent<HTMLFormElement>,
  ) => {
    submitEvent.preventDefault();
    const trimmedQuery = searchQuery.trim();
    setOpenForPathname(null);

    if (trimmedQuery.length > 0) {
      router.push(`/products?search=${encodeURIComponent(trimmedQuery)}`);
      return;
    }

    router.push("/products");
  };

  const handleLogout = () => {
    logoutMutation.mutate();
  };

  const dashboardHref = currentUser
    ? getDefaultDashboardForRole(currentUser.role)
    : "/user/dashboard";

  return (
    <>
      <header className="sticky top-0 z-40 w-full border-b border-border bg-background/95 backdrop-blur supports-backdrop-filter:bg-background/80">
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-3 px-4 sm:px-6 lg:px-8">
          <div className="flex items-center gap-2 sm:gap-4">
            <Button
              type="button"
              variant="ghost"
              size="icon"
              onClick={handleToggleMobileMenu}
              aria-expanded={isMobileMenuOpen}
              aria-controls="mobile-navbar-menu"
              aria-label={
                isMobileMenuOpen
                  ? "Close navigation menu"
                  : "Open navigation menu"
              }
              className="min-h-11 min-w-11 md:hidden"
            >
              {isMobileMenuOpen ? (
                <X className="size-5" aria-hidden="true" />
              ) : (
                <Menu className="size-5" aria-hidden="true" />
              )}
            </Button>

            <Link
              href="/home"
              className="group inline-flex min-h-11 items-center rounded-lg px-1 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
            >
              <BrandLogo />
            </Link>
          </div>

          <nav
            aria-label="Primary navigation"
            className="hidden items-center gap-1 md:flex"
          >
            {PRIMARY_NAV_LINKS.map((navLink) => {
              const isActive =
                pathname === navLink.href ||
                pathname.startsWith(`${navLink.href}/`);

              return (
                <Link
                  key={navLink.href}
                  href={navLink.href}
                  className={cn(
                    "inline-flex min-h-11 items-center rounded-full px-4 text-sm font-medium transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring",
                    isActive
                      ? "bg-secondary text-secondary-foreground"
                      : "text-muted-foreground hover:bg-muted hover:text-foreground",
                  )}
                >
                  {navLink.label}
                </Link>
              );
            })}
          </nav>

          <div className="flex items-center gap-2">
            <form
              onSubmit={handleSearchSubmit}
              role="search"
              aria-label="Search products"
              className="relative hidden items-center lg:flex"
            >
              <Search
                className="pointer-events-none absolute left-3 size-4 text-muted-foreground"
                aria-hidden="true"
              />
              <Input
                type="search"
                value={searchQuery}
                onChange={(changeEvent) =>
                  setSearchQuery(changeEvent.target.value)
                }
                placeholder="Search apparel..."
                aria-label="Search apparel"
                className="h-10 w-56 rounded-full pl-9 pr-4 text-sm"
              />
            </form>

            <ThemeToggle />

            {currentUser ? (
              <div className="hidden items-center gap-2 sm:flex">
                <Link
                  href={dashboardHref}
                  className="inline-flex min-h-11 items-center gap-2 rounded-full border border-border bg-card px-3.5 text-sm font-medium text-card-foreground transition-colors hover:bg-muted"
                >
                  <UserIcon
                    className="size-4 text-muted-foreground"
                    aria-hidden="true"
                  />
                  <span>{currentUser.first_name}</span>
                </Link>
                <Button
                  type="button"
                  variant="outline"
                  onClick={handleLogout}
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
                  className="inline-flex min-h-11 items-center justify-center rounded-4xl border border-border bg-card px-4 text-sm font-medium text-card-foreground transition-colors hover:bg-muted focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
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
      </header>

      {isMobileMenuOpen ? (
        <div className="fixed inset-0 z-50 flex md:hidden">
          <div
            className="fixed inset-0 bg-black/50 backdrop-blur-xs"
            onClick={() => setOpenForPathname(null)}
            aria-hidden="true"
          />
          <aside
            id="mobile-navbar-menu"
            aria-label="Mobile navigation"
            className="relative z-10 flex h-full w-72 max-w-[85vw] flex-col justify-between border-r border-border bg-sidebar p-4 text-sidebar-foreground shadow-2xl"
          >
            <div className="space-y-5">
              <div className="flex items-center justify-between px-1">
                <Link
                  href="/home"
                  onClick={() => setOpenForPathname(null)}
                  className="group inline-flex items-center"
                >
                  <BrandLogo />
                </Link>
                <Button
                  type="button"
                  variant="ghost"
                  size="icon"
                  onClick={() => setOpenForPathname(null)}
                  aria-label="Close navigation menu"
                  className="min-h-10 min-w-10"
                >
                  <X className="size-4" aria-hidden="true" />
                </Button>
              </div>

              <form
                onSubmit={handleSearchSubmit}
                role="search"
                aria-label="Search products"
                className="relative flex items-center"
              >
                <Search
                  className="pointer-events-none absolute left-3.5 size-4 text-muted-foreground"
                  aria-hidden="true"
                />
                <Input
                  type="search"
                  value={searchQuery}
                  onChange={(changeEvent) =>
                    setSearchQuery(changeEvent.target.value)
                  }
                  placeholder="Search apparel..."
                  aria-label="Search apparel"
                  className="min-h-11 w-full rounded-xl bg-background pl-10 pr-4 text-base"
                />
              </form>

              <nav className="flex flex-col gap-1">
                {PRIMARY_NAV_LINKS.map((navLink) => {
                  const isActive =
                    pathname === navLink.href ||
                    pathname.startsWith(`${navLink.href}/`);

                  return (
                    <Link
                      key={navLink.href}
                      href={navLink.href}
                      onClick={() => setOpenForPathname(null)}
                      className={cn(
                        "flex min-h-11 items-center rounded-xl px-3.5 text-sm font-medium transition-colors",
                        isActive
                          ? "bg-card text-foreground shadow-xs ring-1 ring-border"
                          : "text-muted-foreground hover:bg-sidebar-accent hover:text-sidebar-accent-foreground",
                      )}
                    >
                      {navLink.label}
                    </Link>
                  );
                })}
                {currentUser ? (
                  <Link
                    href={dashboardHref}
                    onClick={() => setOpenForPathname(null)}
                    className={cn(
                      "flex min-h-11 items-center rounded-xl px-3.5 text-sm font-medium transition-colors",
                      pathname.startsWith("/admin") ||
                        pathname.startsWith("/user")
                        ? "bg-card text-foreground shadow-xs ring-1 ring-border"
                        : "text-muted-foreground hover:bg-sidebar-accent hover:text-sidebar-accent-foreground",
                    )}
                  >
                    Dashboard
                  </Link>
                ) : null}
              </nav>
            </div>

            <div className="flex flex-col gap-2.5 border-t border-border pt-4">
              {currentUser ? (
                <>
                  <Link
                    href={dashboardHref}
                    onClick={() => setOpenForPathname(null)}
                    className="flex items-center gap-3 rounded-2xl border border-border bg-card p-3 transition-colors hover:bg-muted"
                  >
                    <div className="flex size-9 shrink-0 items-center justify-center rounded-full bg-secondary text-xs font-bold text-secondary-foreground">
                      <UserIcon className="size-4" aria-hidden="true" />
                    </div>
                    <div className="min-w-0 flex-1">
                      <p className="truncate text-sm font-semibold text-card-foreground">
                        {currentUser.first_name} {currentUser.last_name}
                      </p>
                      <p className="truncate text-xs text-muted-foreground">
                        Open Dashboard
                      </p>
                    </div>
                  </Link>
                  <Button
                    type="button"
                    variant="outline"
                    onClick={handleLogout}
                    className="min-h-11 w-full justify-center gap-2 rounded-xl border-destructive/40 text-destructive hover:bg-destructive hover:text-destructive-foreground"
                  >
                    <LogOut className="size-4" aria-hidden="true" />
                    <span>Sign out</span>
                  </Button>
                </>
              ) : (
                <>
                  <Link
                    href="/login"
                    onClick={() => setOpenForPathname(null)}
                    className="flex min-h-11 w-full items-center justify-center rounded-xl border border-border bg-card px-4 text-sm font-semibold text-card-foreground transition-colors hover:bg-muted"
                  >
                    Sign in
                  </Link>
                  <Link
                    href="/register"
                    onClick={() => setOpenForPathname(null)}
                    className="flex min-h-11 w-full items-center justify-center rounded-xl bg-primary px-4 text-sm font-semibold text-primary-foreground transition-opacity hover:opacity-90"
                  >
                    Create account
                  </Link>
                </>
              )}
            </div>
          </aside>
        </div>
      ) : null}
    </>
  );
}
