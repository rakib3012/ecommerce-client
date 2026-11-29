"use client";

import * as React from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import {
  Heart,
  LogOut,
  Menu,
  Search,
  ShoppingCart,
  User as UserIcon,
  X,
} from "lucide-react";
import { BrandLogo } from "@/components/shared/brand-logo";
import { ThemeToggle } from "@/components/shared/theme-toggle";
import { CartDrawer } from "@/components/storefront/cart-drawer";
import { WishlistDrawer } from "@/components/storefront/wishlist-drawer";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { canAccessAdminConsole } from "@/lib/auth/permissions";
import { useLogout } from "@/lib/hooks/api/auth/logout";
import { useMyCart } from "@/lib/hooks/api/cart/use-cart";
import { useWishlistController } from "@/lib/hooks/api/wishlist/use-wishlist";
import { cn } from "@/lib/utils";
import { useAuthStore } from "@/stores/auth-store";
import { useCartStore } from "@/stores/cart-store";
import { useWishlistStore } from "@/stores/wishlist-store";

interface NavLinkItem {
  href: string;
  label: string;
}

const PRIMARY_NAV_LINKS: NavLinkItem[] = [
  { href: "/", label: "Home" },
  { href: "/shop", label: "Shop" },
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" },
];

const emptySubscribe = () => () => {};

export function Navbar() {
  const pathname = usePathname();
  const router = useRouter();
  const currentUser = useAuthStore((state) => state.currentUser);
  const logoutMutation = useLogout();
  const isClientHydrated = React.useSyncExternalStore(
    emptySubscribe,
    () => true,
    () => false
  );

  const cartItems = useCartStore((state) => state.items);
  const openCartDrawer = useCartStore((state) => state.openCartDrawer);
  const openWishlistDrawer = useWishlistStore(
    (state) => state.openWishlistDrawer
  );
  const serverCartQuery = useMyCart(isClientHydrated);
  const { totalCount: wishlistCount } = useWishlistController();

  const [openForPathname, setOpenForPathname] = React.useState<string | null>(
    null
  );
  const [searchQuery, setSearchQuery] = React.useState("");

  const isMobileMenuOpen = openForPathname === pathname;

  const serverCartItems = serverCartQuery.data?.items ?? [];
  const localOnlyCartItems = cartItems.filter(
    (localEntry) =>
      !localEntry.variantId ||
      !serverCartItems.some(
        (serverEntry) => serverEntry.variant_id === localEntry.variantId
      )
  );

  const cartCount = isClientHydrated
    ? localOnlyCartItems.reduce(
        (runningTotal, cartEntry) => runningTotal + cartEntry.quantity,
        0
      ) +
      serverCartItems.reduce(
        (runningTotal, serverEntry) => runningTotal + serverEntry.quantity,
        0
      )
    : 0;
  const displayWishlistCount = isClientHydrated ? wishlistCount : 0;

  const handleToggleMobileMenu = () => {
    setOpenForPathname((previousPathname) =>
      previousPathname === pathname ? null : pathname
    );
  };

  const handleSearchSubmit = (submitEvent: React.FormEvent<HTMLFormElement>) => {
    submitEvent.preventDefault();
    const trimmedQuery = searchQuery.trim();
    setOpenForPathname(null);

    if (trimmedQuery.length > 0) {
      router.push(`/shop?search=${encodeURIComponent(trimmedQuery)}`);
      return;
    }

    router.push("/shop");
  };

  const handleLogout = () => {
    setOpenForPathname(null);
    logoutMutation.mutate();
  };

  const hasAdminConsole = Boolean(
    currentUser && canAccessAdminConsole(currentUser.role)
  );
  const profileHref = hasAdminConsole ? "/admin" : "/orders";

  return (
    <>
      <header className="sticky top-0 z-40 w-full border-b border-border/60 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/80">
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
              href="/"
              className="group inline-flex min-h-11 items-center rounded-xl px-1 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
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
                navLink.href === "/"
                  ? pathname === "/"
                  : pathname === navLink.href ||
                    pathname.startsWith(`${navLink.href}/`);

              return (
                <Link
                  key={navLink.href}
                  href={navLink.href}
                  className={cn(
                    "inline-flex min-h-10 items-center rounded-full px-4 text-sm font-medium transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring",
                    isActive
                      ? "bg-secondary font-semibold text-secondary-foreground"
                      : "text-muted-foreground hover:bg-muted hover:text-foreground"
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
                className="h-10 w-52 rounded-full bg-card pl-9 pr-4 text-sm"
              />
            </form>

            {/* Wishlist Icon Button */}
            <Button
              type="button"
              variant="ghost"
              size="icon"
              onClick={openWishlistDrawer}
              aria-label={`Open wishlist (${displayWishlistCount} items)`}
              className="relative min-h-10 min-w-10 rounded-full hover:bg-muted"
            >
              <Heart className="size-5" aria-hidden="true" />
              {displayWishlistCount > 0 ? (
                <span className="absolute -top-0.5 -right-0.5 flex min-w-4.5 items-center justify-center rounded-full bg-primary px-1 text-[10px] leading-4 font-bold text-primary-foreground">
                  {displayWishlistCount}
                </span>
              ) : null}
            </Button>

            {/* Cart Icon Button */}
            <Button
              type="button"
              variant="ghost"
              size="icon"
              onClick={openCartDrawer}
              aria-label={`Open shopping bag (${cartCount} items)`}
              className="relative min-h-10 min-w-10 rounded-full hover:bg-muted"
            >
              <ShoppingCart className="size-5" aria-hidden="true" />
              <span className="absolute -top-0.5 -right-0.5 flex min-w-4.5 items-center justify-center rounded-full bg-accent px-1 text-[10px] leading-4 font-bold text-accent-foreground">
                {cartCount}
              </span>
            </Button>

            <ThemeToggle />

            {currentUser ? (
              <div className="hidden items-center gap-2 sm:flex">
                <Link
                  href={profileHref}
                  className="inline-flex min-h-10 items-center gap-2 rounded-full border border-border/60 bg-card px-3.5 text-sm font-medium text-card-foreground transition-colors hover:bg-muted"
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
                  className="min-h-10 rounded-xl px-4"
                >
                  <LogOut className="size-4" aria-hidden="true" />
                  <span>Sign out</span>
                </Button>
              </div>
            ) : (
              <div className="hidden items-center gap-2 sm:flex">
                <Link
                  href="/login"
                  className="inline-flex min-h-10 items-center justify-center rounded-xl border border-border/60 bg-card px-4 text-sm font-medium text-card-foreground transition-colors hover:bg-muted"
                >
                  Sign in
                </Link>
                <Link
                  href="/register"
                  className="inline-flex min-h-10 items-center justify-center rounded-xl bg-accent px-4 text-sm font-semibold text-accent-foreground transition-opacity hover:opacity-90"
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
            className="relative z-10 flex h-full w-72 max-w-[85vw] flex-col justify-between border-r border-border/60 bg-sidebar p-4 text-sidebar-foreground shadow-2xl"
          >
            <div className="space-y-5">
              <div className="flex items-center justify-between px-1">
                <Link
                  href="/"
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
                  className="min-h-11 w-full rounded-xl bg-card pl-10 pr-4 text-base"
                />
              </form>

              <nav className="flex flex-col gap-1">
                {PRIMARY_NAV_LINKS.map((navLink) => {
                  const isActive =
                    navLink.href === "/"
                      ? pathname === "/"
                      : pathname === navLink.href ||
                        pathname.startsWith(`${navLink.href}/`);

                  return (
                    <Link
                      key={navLink.href}
                      href={navLink.href}
                      onClick={() => setOpenForPathname(null)}
                      className={cn(
                        "flex min-h-11 items-center rounded-xl px-3.5 text-sm font-medium transition-colors",
                        isActive
                          ? "bg-card text-foreground shadow-xs ring-1 ring-border/60"
                          : "text-muted-foreground hover:bg-sidebar-accent hover:text-sidebar-accent-foreground"
                      )}
                    >
                      {navLink.label}
                    </Link>
                  );
                })}
                {hasAdminConsole ? (
                  <Link
                    href="/admin"
                    onClick={() => setOpenForPathname(null)}
                    className={cn(
                      "flex min-h-11 items-center rounded-xl px-3.5 text-sm font-medium transition-colors",
                      pathname.startsWith("/admin")
                        ? "bg-card text-foreground shadow-xs ring-1 ring-border/60"
                        : "text-muted-foreground hover:bg-sidebar-accent hover:text-sidebar-accent-foreground"
                    )}
                  >
                    Dashboard
                  </Link>
                ) : null}
              </nav>
            </div>

            <div className="flex flex-col gap-2.5 border-t border-border/60 pt-4">
              {currentUser ? (
                <>
                  <Link
                    href={profileHref}
                    onClick={() => setOpenForPathname(null)}
                    className="flex items-center gap-3 rounded-2xl border border-border/60 bg-card p-3 transition-colors hover:bg-muted"
                  >
                    <div className="flex size-9 shrink-0 items-center justify-center rounded-full bg-secondary text-xs font-bold text-secondary-foreground">
                      <UserIcon className="size-4" aria-hidden="true" />
                    </div>
                    <div className="min-w-0 flex-1">
                      <p className="truncate text-sm font-semibold text-card-foreground">
                        {currentUser.first_name} {currentUser.last_name}
                      </p>
                      <p className="truncate text-xs text-muted-foreground">
                        {hasAdminConsole ? "Open Dashboard" : "My Orders"}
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
                    className="flex min-h-11 w-full items-center justify-center rounded-xl border border-border/60 bg-card px-4 text-sm font-semibold text-card-foreground transition-colors hover:bg-muted"
                  >
                    Sign in
                  </Link>
                  <Link
                    href="/register"
                    onClick={() => setOpenForPathname(null)}
                    className="flex min-h-11 w-full items-center justify-center rounded-xl bg-accent px-4 text-sm font-semibold text-accent-foreground transition-opacity hover:opacity-90"
                  >
                    Create account
                  </Link>
                </>
              )}
            </div>
          </aside>
        </div>
      ) : null}

      <CartDrawer />
      <WishlistDrawer />
    </>
  );
}
