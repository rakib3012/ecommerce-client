"use client";

import * as React from "react";
import { useTheme } from "next-themes";
import { Monitor, Moon, Sun } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { cn } from "@/lib/utils";

const emptySubscribe = () => () => {};

export function ThemeToggle() {
  const { setTheme, theme } = useTheme();
  const isMounted = React.useSyncExternalStore(
    emptySubscribe,
    () => true,
    () => false
  );

  if (!isMounted) {
    return (
      <Button
        type="button"
        variant="outline"
        size="icon"
        className="min-h-10 min-w-10 rounded-xl opacity-0"
        aria-hidden="true"
      >
        <span className="sr-only">Toggle theme</span>
      </Button>
    );
  }

  return (
    <DropdownMenu>
      <DropdownMenuTrigger
        render={
          <Button
            type="button"
            variant="outline"
            size="icon"
            title="Toggle color theme"
            aria-label="Toggle color theme"
            className="min-h-10 min-w-10 rounded-xl border-border bg-card text-foreground transition-colors hover:bg-muted"
          />
        }
      >
        {theme === "dark" ? (
          <Moon className="size-4" aria-hidden="true" />
        ) : theme === "light" ? (
          <Sun className="size-4" aria-hidden="true" />
        ) : (
          <Monitor className="size-4" aria-hidden="true" />
        )}
        <span className="sr-only">Toggle theme</span>
      </DropdownMenuTrigger>

      <DropdownMenuContent
        align="end"
        className="min-w-36 rounded-xl border border-border bg-popover p-1 text-popover-foreground shadow-lg"
      >
        <DropdownMenuItem
          onClick={() => setTheme("light")}
          className={cn(
            "flex cursor-pointer items-center gap-2 rounded-lg px-3 py-2 text-sm font-medium",
            theme === "light" && "bg-secondary text-secondary-foreground font-semibold"
          )}
        >
          <Sun className="size-4" aria-hidden="true" />
          <span>Light</span>
        </DropdownMenuItem>
        <DropdownMenuItem
          onClick={() => setTheme("dark")}
          className={cn(
            "flex cursor-pointer items-center gap-2 rounded-lg px-3 py-2 text-sm font-medium",
            theme === "dark" && "bg-secondary text-secondary-foreground font-semibold"
          )}
        >
          <Moon className="size-4" aria-hidden="true" />
          <span>Dark</span>
        </DropdownMenuItem>
        <DropdownMenuItem
          onClick={() => setTheme("system")}
          className={cn(
            "flex cursor-pointer items-center gap-2 rounded-lg px-3 py-2 text-sm font-medium",
            theme === "system" && "bg-secondary text-secondary-foreground font-semibold"
          )}
        >
          <Monitor className="size-4" aria-hidden="true" />
          <span>System</span>
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
