"use client";

import * as React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  Heart,
  LayoutDashboard,
  LogOut,
  MapPin,
  PanelLeftClose,
  PanelLeftOpen,
  ShoppingBag,
  Store,
  User as UserIcon,
  X,
} from "lucide-react";
import { BrandLogo } from "@/components/shared/brand-logo";
import { Button } from "@/components/ui/button";
import { useLogout } from "@/lib/hooks/api/auth/logout";
import { useAuthStore } from "@/stores/auth-store";
import { cn } from "@/lib/utils";

const USER_NAV_ITEMS = [
  { label: "Overview", href: "/user/dashboard", icon: LayoutDashboard },
  { label: "My Orders", href: "/user/orders", icon: ShoppingBag },
  { label: "Addresses", href: "/user/addresses", icon: MapPin },
  { label: "Wishlist", href: "/user/wishlist", icon: Heart },
  { label: "Profile", href: "/user/profile", icon: UserIcon },
];

interface UserSidebarProps {
  isMobileOpen?: boolean;
  isCollapsed?: boolean;
  onCloseMobile?: () => void;
  onToggleCollapse?: () => void;
}

export default function UserSidebar({
  isMobileOpen = false,
  isCollapsed = false,
  onCloseMobile,
  onToggleCollapse,
}: UserSidebarProps) {
  const pathname = usePathname();
  const currentUser = useAuthStore((state) => state.currentUser);
  const logoutMutation = useLogout();

  const renderSidebarBody = (collapsed: boolean) => (
    <div className="flex h-full flex-col justify-between bg-sidebar p-3 text-sidebar-foreground">
      <div className="space-y-5">
        <div
          className={cn(
            "flex items-center px-1",
            collapsed ? "justify-center" : "justify-between"
          )}
        >
          {!collapsed ? (
            <Link href="/home" className="group inline-flex items-center">
              <BrandLogo />
            </Link>
          ) : null}

          {onToggleCollapse ? (
            <Button
              type="button"
              variant="ghost"
              size="icon"
              onClick={onToggleCollapse}
              aria-label={collapsed ? "Expand sidebar" : "Collapse sidebar"}
              title={collapsed ? "Expand sidebar" : "Collapse sidebar"}
              className="hidden min-h-10 min-w-10 md:inline-flex"
            >
              {collapsed ? (
                <PanelLeftOpen className="size-4" aria-hidden="true" />
              ) : (
                <PanelLeftClose className="size-4" aria-hidden="true" />
              )}
            </Button>
          ) : null}

          {onCloseMobile ? (
            <Button
              type="button"
              variant="ghost"
              size="icon"
              onClick={onCloseMobile}
              aria-label="Close sidebar"
              className="min-h-10 min-w-10 md:hidden"
            >
              <X className="size-4" aria-hidden="true" />
            </Button>
          ) : null}
        </div>

        <nav aria-label="Customer navigation" className="space-y-1">
          {!collapsed ? (
            <p className="px-3 pb-1 text-[11px] font-semibold tracking-wider text-muted-foreground uppercase">
              Account
            </p>
          ) : null}
          {USER_NAV_ITEMS.map((item) => {
            const IconComponent = item.icon;
            const isActive =
              pathname === item.href || pathname.startsWith(`${item.href}/`);

            return (
              <Link
                key={item.href}
                href={item.href}
                onClick={onCloseMobile}
                title={collapsed ? item.label : undefined}
                aria-label={collapsed ? item.label : undefined}
                className={cn(
                  "flex min-h-10 items-center rounded-xl text-sm font-medium transition-colors",
                  collapsed ? "justify-center px-2" : "gap-2.5 px-3",
                  isActive
                    ? "bg-card text-foreground shadow-xs ring-1 ring-border"
                    : "text-muted-foreground hover:bg-sidebar-accent hover:text-sidebar-accent-foreground"
                )}
              >
                <IconComponent className="size-4 shrink-0" aria-hidden="true" />
                {!collapsed ? <span>{item.label}</span> : null}
              </Link>
            );
          })}
        </nav>
      </div>

      <div className="space-y-2.5 pt-4">
        <Link
          href="/home"
          onClick={onCloseMobile}
          title={collapsed ? "Back to Store" : undefined}
          aria-label={collapsed ? "Back to Store" : undefined}
          className={cn(
            "flex min-h-10 items-center rounded-xl border border-border bg-primary text-xs font-semibold text-primary-foreground transition-opacity hover:opacity-90",
            collapsed ? "justify-center px-2" : "justify-center gap-2 px-3"
          )}
        >
          <Store className="size-4 shrink-0" aria-hidden="true" />
          {!collapsed ? <span>Back to Store</span> : null}
        </Link>

        {!collapsed ? (
          <div className="flex items-center gap-3 rounded-2xl border border-border bg-card p-3">
            <div className="flex size-9 shrink-0 items-center justify-center rounded-full bg-secondary text-xs font-bold text-secondary-foreground">
              {currentUser?.first_name?.[0]?.toUpperCase() ?? "U"}
            </div>
            <div className="min-w-0 flex-1">
              <p className="truncate text-sm font-semibold text-card-foreground">
                {currentUser
                  ? `${currentUser.first_name} ${currentUser.last_name}`
                  : "Customer Account"}
              </p>
              <p className="truncate text-xs text-muted-foreground">
                {currentUser?.email ?? "Signed in"}
              </p>
            </div>
          </div>
        ) : null}

        <Button
          type="button"
          variant="outline"
          disabled={logoutMutation.isPending}
          onClick={() => logoutMutation.mutate()}
          title={collapsed ? "Sign out" : undefined}
          aria-label={collapsed ? "Sign out" : undefined}
          className={cn(
            "min-h-10 w-full rounded-xl border-destructive/40 text-destructive hover:bg-destructive hover:text-destructive-foreground",
            collapsed ? "justify-center px-2" : "justify-center gap-2"
          )}
        >
          <LogOut className="size-4 shrink-0" aria-hidden="true" />
          {!collapsed ? <span>Sign out</span> : null}
        </Button>
      </div>
    </div>
  );

  return (
    <>
      <aside
        className={cn(
          "hidden h-full shrink-0 overflow-y-auto border-r border-sidebar-border transition-[width] duration-200 md:block",
          isCollapsed ? "w-[76px]" : "w-64"
        )}
      >
        {renderSidebarBody(isCollapsed)}
      </aside>

      {isMobileOpen ? (
        <div className="fixed inset-0 z-50 flex md:hidden">
          <div
            className="fixed inset-0 bg-black/50 backdrop-blur-xs"
            onClick={onCloseMobile}
            aria-hidden="true"
          />
          <aside className="relative z-10 w-72 max-w-[85vw] border-r border-sidebar-border bg-sidebar shadow-2xl">
            {renderSidebarBody(false)}
          </aside>
        </div>
      ) : null}
    </>
  );
}
