"use client";

import * as React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  ChevronDown,
  ChevronRight,
  LayoutDashboard,
  LogOut,
  Package,
  PanelLeftClose,
  PanelLeftOpen,
  ShieldCheck,
  ShoppingBag,
  Store,
  UserCog,
  Users,
  X,
} from "lucide-react";
import { BrandLogo } from "@/components/shared/brand-logo";
import { Button } from "@/components/ui/button";
import { isSuperAdmin } from "@/lib/auth/permissions";
import { useLogout } from "@/lib/hooks/api/auth/logout";
import { useAuthStore } from "@/stores/auth-store";
import { cn } from "@/lib/utils";

interface SidebarSubItem {
  label: string;
  href: string;
}

interface SidebarNavItem {
  label: string;
  href: string;
  icon: React.ComponentType<{ className?: string }>;
  children?: SidebarSubItem[];
}

const ADMIN_NAV_GROUPS: { title: string; items: SidebarNavItem[] }[] = [
  {
    title: "Workspace",
    items: [
      { label: "Dashboard", href: "/admin", icon: LayoutDashboard },
      {
        label: "Products",
        href: "/admin/products",
        icon: Package,
        children: [
          { label: "Product List", href: "/admin/products" },
          { label: "Add Product", href: "/admin/products/new" },
        ],
      },
      { label: "Orders", href: "/admin/orders", icon: ShoppingBag },
      { label: "Users", href: "/admin/users", icon: Users },
    ],
  },
  {
    title: "Account",
    items: [{ label: "Profile", href: "/admin/profile", icon: UserCog }],
  },
];

interface AdminSidebarProps {
  isMobileOpen: boolean;
  isCollapsed: boolean;
  onCloseMobile: () => void;
  onToggleCollapse: () => void;
}

export function AdminSidebar({
  isMobileOpen,
  isCollapsed,
  onCloseMobile,
  onToggleCollapse,
}: AdminSidebarProps) {
  const pathname = usePathname();
  const currentUser = useAuthStore((state) => state.currentUser);
  const logoutMutation = useLogout();
  const [isProductsDropdownOpen, setIsProductsDropdownOpen] = React.useState(
    () => pathname.startsWith("/admin/products")
  );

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
            <Link href="/" className="group inline-flex items-center">
              <BrandLogo />
            </Link>
          ) : null}

          <Button
            type="button"
            variant="ghost"
            size="icon"
            onClick={onToggleCollapse}
            aria-label={collapsed ? "Expand sidebar" : "Collapse sidebar"}
            title={collapsed ? "Expand sidebar" : "Collapse sidebar"}
            className="hidden min-h-10 min-w-10 lg:inline-flex"
          >
            {collapsed ? (
              <PanelLeftOpen className="size-4" aria-hidden="true" />
            ) : (
              <PanelLeftClose className="size-4" aria-hidden="true" />
            )}
          </Button>

          <Button
            type="button"
            variant="ghost"
            size="icon"
            onClick={onCloseMobile}
            aria-label="Close sidebar"
            className="min-h-10 min-w-10 lg:hidden"
          >
            <X className="size-4" aria-hidden="true" />
          </Button>
        </div>

        <nav aria-label="Admin navigation" className="space-y-4">
          {ADMIN_NAV_GROUPS.map((group) => (
            <div key={group.title} className="space-y-1">
              {!collapsed ? (
                <p className="px-3 text-[11px] font-semibold tracking-wider text-muted-foreground uppercase">
                  {group.title}
                </p>
              ) : null}
              <ul className="space-y-1">
                {group.items.map((item) => {
                  const IconComponent = item.icon;
                  const hasChildren = Boolean(
                    item.children && item.children.length > 0
                  );
                  const isSectionActive =
                    item.href === "/admin"
                      ? pathname === "/admin"
                      : pathname === item.href ||
                        pathname.startsWith(`${item.href}/`);

                  if (hasChildren && !collapsed) {
                    return (
                      <li key={item.href} className="space-y-1">
                        <button
                          type="button"
                          aria-expanded={isProductsDropdownOpen}
                          onClick={() =>
                            setIsProductsDropdownOpen(
                              (previousOpen) => !previousOpen
                            )
                          }
                          className={cn(
                            "flex min-h-10 w-full items-center justify-between rounded-xl px-3 text-sm font-medium transition-colors",
                            isSectionActive
                              ? "bg-card text-foreground shadow-xs ring-1 ring-border"
                              : "text-muted-foreground hover:bg-sidebar-accent hover:text-sidebar-accent-foreground"
                          )}
                        >
                          <span className="flex items-center gap-2.5">
                            <IconComponent
                              className="size-4 shrink-0"
                              aria-hidden="true"
                            />
                            <span>{item.label}</span>
                          </span>
                          <ChevronDown
                            className={cn(
                              "size-4 transition-transform duration-200",
                              isProductsDropdownOpen && "rotate-180"
                            )}
                            aria-hidden="true"
                          />
                        </button>

                        {isProductsDropdownOpen ? (
                          <ul className="ml-5 space-y-1 border-l border-border/60 pl-3">
                            {item.children?.map((subItem) => {
                              const isSubActive =
                                subItem.href === "/admin/products"
                                  ? pathname === "/admin/products" ||
                                    (pathname.startsWith("/admin/products/") &&
                                      pathname !== "/admin/products/new")
                                  : pathname === subItem.href;

                              return (
                                <li key={subItem.href}>
                                  <Link
                                    href={subItem.href}
                                    onClick={onCloseMobile}
                                    className={cn(
                                      "flex min-h-9 items-center rounded-lg px-3 text-sm transition-colors",
                                      isSubActive
                                        ? "bg-card font-semibold text-foreground shadow-xs ring-1 ring-border/60"
                                        : "text-muted-foreground hover:bg-sidebar-accent hover:text-sidebar-accent-foreground"
                                    )}
                                  >
                                    {subItem.label}
                                  </Link>
                                </li>
                              );
                            })}
                          </ul>
                        ) : null}
                      </li>
                    );
                  }

                  return (
                    <li key={item.href}>
                      <Link
                        href={item.href}
                        onClick={onCloseMobile}
                        title={collapsed ? item.label : undefined}
                        aria-label={collapsed ? item.label : undefined}
                        className={cn(
                          "flex min-h-10 items-center rounded-xl text-sm font-medium transition-colors",
                          collapsed
                            ? "justify-center px-2"
                            : "justify-between px-3",
                          isSectionActive
                            ? "bg-card text-foreground shadow-xs ring-1 ring-border"
                            : "text-muted-foreground hover:bg-sidebar-accent hover:text-sidebar-accent-foreground"
                        )}
                      >
                        <span className="flex items-center gap-2.5">
                          <IconComponent
                            className="size-4 shrink-0"
                            aria-hidden="true"
                          />
                          {!collapsed ? <span>{item.label}</span> : null}
                        </span>
                        {!collapsed ? (
                          <ChevronRight
                            className={cn(
                              "size-3.5 transition-opacity",
                              isSectionActive ? "opacity-70" : "opacity-0"
                            )}
                            aria-hidden="true"
                          />
                        ) : null}
                      </Link>
                    </li>
                  );
                })}
              </ul>
            </div>
          ))}
        </nav>
      </div>

      <div className="space-y-2.5 pt-4">
        <Link
          href="/"
          onClick={onCloseMobile}
          title={collapsed ? "Back to Store" : undefined}
          aria-label={collapsed ? "Back to Store" : undefined}
          className={cn(
            "flex min-h-10 items-center rounded-xl bg-accent text-xs font-semibold text-accent-foreground transition-opacity hover:opacity-90",
            collapsed ? "justify-center px-2" : "justify-center gap-2 px-3"
          )}
        >
          <Store className="size-4 shrink-0" aria-hidden="true" />
          {!collapsed ? <span>Back to Store</span> : null}
        </Link>

        {!collapsed ? (
          <div className="flex items-center gap-3 rounded-2xl border border-border bg-card p-3">
            <div className="flex size-9 shrink-0 items-center justify-center rounded-full bg-secondary text-xs font-bold text-secondary-foreground">
              {currentUser?.first_name?.[0]?.toUpperCase() ?? "A"}
            </div>
            <div className="min-w-0 flex-1">
              <div className="flex items-center gap-1.5">
                <p className="truncate text-sm font-semibold text-card-foreground">
                  {currentUser
                    ? `${currentUser.first_name} ${currentUser.last_name}`
                    : "Admin"}
                </p>
                {currentUser && isSuperAdmin(currentUser.role) ? (
                  <ShieldCheck
                    className="size-3.5 shrink-0 text-primary"
                    aria-label="Super Admin"
                  />
                ) : null}
              </div>
              <p className="truncate text-xs text-muted-foreground">
                {currentUser?.role === "SUPER_ADMIN" ? "Super Admin" : "Admin"}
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
          "hidden h-full shrink-0 overflow-y-auto border-r border-sidebar-border transition-[width] duration-200 lg:block",
          isCollapsed ? "w-[76px]" : "w-64"
        )}
      >
        {renderSidebarBody(isCollapsed)}
      </aside>

      {isMobileOpen ? (
        <div className="fixed inset-0 z-50 flex lg:hidden">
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
