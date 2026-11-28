"use client";

import * as React from "react";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { ThemeProvider as NextThemesProvider } from "next-themes";
import { useAuthStore } from "@/stores/auth-store";
import type { AuthenticatedUser } from "@/lib/types/auth";

function AuthSessionHydrator() {
  const setUser = useAuthStore((state) => state.setUser);
  const clearSession = useAuthStore((state) => state.clearSession);

  React.useEffect(() => {
    let isCancelled = false;

    const syncSession = async () => {
      try {
        const response = await fetch("/api/auth/me", {
          method: "GET",
          credentials: "include",
          cache: "no-store",
        });

        if (!response.ok) {
          if (!isCancelled) {
            clearSession();
          }
          return;
        }

        const data = (await response.json()) as { user?: AuthenticatedUser };
        if (!isCancelled && data.user) {
          setUser(data.user);
        }
      } catch {
        if (!isCancelled) {
          clearSession();
        }
      }
    };

    void syncSession();

    return () => {
      isCancelled = true;
    };
  }, [setUser, clearSession]);

  return null;
}

export function AppProvider({ children }: { children: React.ReactNode }) {
  const [queryClient] = React.useState(
    () =>
      new QueryClient({
        defaultOptions: {
          queries: {
            staleTime: 60 * 1000,
            retry: 1,
          },
        },
      })
  );

  return (
    <QueryClientProvider client={queryClient}>
      <NextThemesProvider
        attribute="class"
        defaultTheme="system"
        enableSystem
        disableTransitionOnChange
      >
        <AuthSessionHydrator />
        {children}
      </NextThemesProvider>
    </QueryClientProvider>
  );
}
