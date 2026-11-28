"use client";

import * as React from "react";
import Link from "next/link";
import { Menu, Store } from "lucide-react";
import UserSidebar from "@/components/Sidebar/UserSidebar";
import { ThemeToggle } from "@/components/shared/theme-toggle";
import { Button } from "@/components/ui/button";

export function UserShell({ children }: { children: React.ReactNode }) {
  const [isMobileSidebarOpen, setIsMobileSidebarOpen] = React.useState(false);
  const [isCollapsed, setIsCollapsed] = React.useState(false);

  return (
    <div className="flex h-screen overflow-hidden bg-background text-foreground">
      <UserSidebar
        isMobileOpen={isMobileSidebarOpen}
        isCollapsed={isCollapsed}
        onCloseMobile={() => setIsMobileSidebarOpen(false)}
        onToggleCollapse={() =>
          setIsCollapsed((previousCollapsed) => !previousCollapsed)
        }
      />
      <div className="flex min-w-0 flex-1 flex-col overflow-hidden">
        <header className="flex h-16 shrink-0 items-center justify-between border-b border-border bg-background/90 px-4 backdrop-blur-md sm:px-6">
          <div className="flex items-center gap-3">
            <Button
              type="button"
              variant="ghost"
              size="icon"
              onClick={() => setIsMobileSidebarOpen(true)}
              aria-label="Open account sidebar"
              className="min-h-10 min-w-10 md:hidden"
            >
              <Menu className="size-5" aria-hidden="true" />
            </Button>
            <span className="text-sm font-semibold text-foreground">
              My Account
            </span>
          </div>
          <div className="flex items-center gap-2.5">
            <Link
              href="/home"
              className="inline-flex min-h-10 items-center gap-1.5 rounded-xl border border-border bg-card px-3 text-xs font-semibold text-foreground transition-colors hover:bg-muted"
            >
              <Store className="size-3.5" aria-hidden="true" />
              <span className="hidden sm:inline">View Store</span>
            </Link>
            <ThemeToggle />
          </div>
        </header>
        <main className="flex-1 overflow-y-auto p-4 sm:p-6 lg:p-8">
          {children}
        </main>
      </div>
    </div>
  );
}
